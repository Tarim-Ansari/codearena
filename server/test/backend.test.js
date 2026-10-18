import { describe, it, before, after, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { fileURLToPath } from 'node:url';

import { createDatabaseConnection, closeDatabase } from '../src/db/connection.js';
import { runMigrations } from '../src/db/migrator.js';
import { createApp } from '../src/app.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const testDataDir = path.join(__dirname, '..', 'test-data');
const testDbPath = path.join(testDataDir, 'test.db');

function cleanupTestDb() {
  if (fs.existsSync(testDataDir)) {
    try {
      fs.rmSync(testDataDir, { recursive: true, force: true });
    } catch {
      // Ignore cleanup locks if busy
    }
  }
}

describe('CodeArena Backend Foundation Tests', () => {
  let db;

  before(() => {
    cleanupTestDb();
    fs.mkdirSync(testDataDir, { recursive: true });
  });

  after(() => {
    if (db && db.open) {
      db.close();
    }
    closeDatabase();
    cleanupTestDb();
  });

  describe('Database Initialization & Pragmas', () => {
    it('creates database connection and enables foreign_keys pragma', () => {
      db = createDatabaseConnection(testDbPath);
      assert.ok(db.open, 'Database should be open');

      const fk = db.pragma('foreign_keys', { simple: true });
      assert.equal(fk, 1, 'Foreign keys pragma must be active (=1)');

      const journal = db.pragma('journal_mode', { simple: true });
      assert.equal(String(journal).toLowerCase(), 'wal', 'Journal mode should be WAL');
    });
  });

  describe('Schema Migrations', () => {
    it('applies initial schema migrations and creates tracking table', () => {
      const results = runMigrations(db);
      assert.ok(Array.isArray(results), 'Migrations should return an array');

      const applied = results.filter((r) => r.status === 'applied');
      assert.ok(applied.length >= 1, 'At least one migration should be applied on first run');

      // Verify schema_migrations table exists
      const tableCheck = db
        .prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='schema_migrations'")
        .get();
      assert.ok(tableCheck, 'schema_migrations table must exist');

      // Verify foundation tables exist
      const studentsTable = db
        .prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='students'")
        .get();
      assert.ok(studentsTable, 'students table must exist');

      const questionsTable = db
        .prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='questions'")
        .get();
      assert.ok(questionsTable, 'questions table must exist');

      const testCasesTable = db
        .prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='test_cases'")
        .get();
      assert.ok(testCasesTable, 'test_cases table must exist');
    });

    it('is idempotent on repeat startup (skips already applied migrations)', () => {
      const secondRun = runMigrations(db);
      const newlyApplied = secondRun.filter((r) => r.status === 'applied');
      assert.equal(newlyApplied.length, 0, 'No migrations should be re-applied on repeat run');

      const skipped = secondRun.filter((r) => r.status === 'skipped');
      assert.ok(skipped.length >= 1, 'Existing migrations should be marked as skipped');
    });
  });

  describe('Foreign-Key Enforcement', () => {
    beforeEach(() => {
      // Clear data before each test
      db.prepare('DELETE FROM test_cases').run();
      db.prepare('DELETE FROM questions').run();
      db.prepare('DELETE FROM students').run();
    });

    it('allows inserting records that satisfy foreign-key constraints', () => {
      // Insert question
      db.prepare(`
        INSERT INTO questions (id, title, difficulty, topic, xp, description)
        VALUES (?, ?, ?, ?, ?, ?)
      `).run('two-sum', 'Two Sum', 'EASY', 'Arrays', 100, 'Solve Two Sum');

      // Insert associated testcase
      const insertTc = db.prepare(`
        INSERT INTO test_cases (id, question_id, input, expected_output, is_hidden)
        VALUES (?, ?, ?, ?, ?)
      `);

      const result = insertTc.run('tc-1', 'two-sum', '[2,7,11,15]\n9', '[0,1]', 0);
      assert.equal(result.changes, 1, 'Should insert testcase referencing existing question');
    });

    it('rejects inserting records with invalid foreign keys', () => {
      const insertTc = db.prepare(`
        INSERT INTO test_cases (id, question_id, input, expected_output, is_hidden)
        VALUES (?, ?, ?, ?, ?)
      `);

      assert.throws(
        () => {
          // 'non-existent-question' violates foreign key constraint
          insertTc.run('tc-invalid', 'non-existent-question', '1', '2', 0);
        },
        /FOREIGN KEY constraint failed/i,
        'Database must reject insertion violating foreign-key constraint'
      );
    });
  });

  describe('HTTP API Endpoints & Error Handling', () => {
    let server;
    let baseUrl;

    before(async () => {
      const testApp = createApp();
      server = http.createServer(testApp);

      await new Promise((resolve) => {
        // Listen on random available port
        server.listen(0, '127.0.0.1', () => {
          const addr = server.address();
          baseUrl = `http://127.0.0.1:${addr.port}`;
          resolve();
        });
      });
    });

    after(async () => {
      if (server) {
        await new Promise((resolve) => server.close(resolve));
      }
    });

    it('GET /api/health returns 200 with database status ok', async () => {
      const res = await fetch(`${baseUrl}/api/health`);
      assert.equal(res.status, 200, 'Health endpoint should return HTTP 200');

      const body = await res.json();
      assert.equal(body.status, 'ok', 'Status should be ok');
      assert.equal(body.service, 'codearena-backend');
      assert.equal(body.database?.connected, true, 'Database connected should be true');
      assert.equal(body.database?.foreignKeys, true, 'Foreign keys enforcement should be true');
      assert.ok(typeof body.timestamp === 'string', 'Should return ISO timestamp');
    });

    it('GET /api/unknown-route returns 404 with structured JSON error', async () => {
      const res = await fetch(`${baseUrl}/api/unknown-endpoint`);
      assert.equal(res.status, 404, 'Unknown endpoint should return HTTP 404');

      const body = await res.json();
      assert.equal(body.error, 'Not Found');
      assert.equal(body.status, 404);
      assert.match(body.message, /Cannot GET \/api\/unknown-endpoint/);
    });
  });
});
