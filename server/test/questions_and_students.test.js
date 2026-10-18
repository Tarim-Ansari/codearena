import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { fileURLToPath } from 'node:url';

import { createDatabaseConnection, closeDatabase } from '../src/db/connection.js';
import { runMigrations } from '../src/db/migrator.js';
import { seedDatabase } from '../src/db/seed.js';
import { createApp } from '../src/app.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const testDataDir = path.join(__dirname, '..', 'test-data-task2');
const testDbPath = path.join(testDataDir, 'test_task2.db');

function cleanup() {
  if (fs.existsSync(testDataDir)) {
    try {
      fs.rmSync(testDataDir, { recursive: true, force: true });
    } catch {
      // Ignore cleanup locks
    }
  }
}

describe('Questions and Students API Tests', () => {
  let db;
  let server;
  let baseUrl;

  before(async () => {
    cleanup();
    fs.mkdirSync(testDataDir, { recursive: true });

    // Initialize test database
    db = createDatabaseConnection(testDbPath);
    runMigrations(db);
    seedDatabase(db);

    // Start ephemeral Express test server
    const app = createApp();
    server = http.createServer(app);

    await new Promise((resolve) => {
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
    if (db && db.open) {
      db.close();
    }
    closeDatabase();
    cleanup();
  });

  describe('GET /api/questions', () => {
    it('returns array of all 5 seeded questions with summary fields', async () => {
      const res = await fetch(`${baseUrl}/api/questions`);
      assert.equal(res.status, 200);

      const questions = await res.json();
      assert.ok(Array.isArray(questions), 'Expected response to be an array');
      assert.equal(questions.length, 5, 'Expected exactly 5 questions');

      const twoSum = questions.find((q) => q.id === 'two-sum');
      assert.ok(twoSum, 'Should include two-sum');
      assert.equal(twoSum.title, 'Two Sum');
      assert.equal(twoSum.difficulty, 'EASY');
      assert.equal(twoSum.topic, 'Arrays & Hashing');
      assert.equal(twoSum.xp, 100);
      assert.equal(typeof twoSum.timeLimitMs, 'number');

      // Ensure list response does NOT leak hidden test cases
      assert.equal(twoSum.hiddenTestCases, undefined);
    });

    it('filters questions by difficulty=EASY', async () => {
      const res = await fetch(`${baseUrl}/api/questions?difficulty=EASY`);
      assert.equal(res.status, 200);

      const questions = await res.json();
      assert.ok(questions.length >= 3);
      for (const q of questions) {
        assert.equal(q.difficulty, 'EASY');
      }
    });

    it('filters questions by case-insensitive difficulty=medium', async () => {
      const res = await fetch(`${baseUrl}/api/questions?difficulty=medium`);
      assert.equal(res.status, 200);

      const questions = await res.json();
      assert.equal(questions.length, 1);
      assert.equal(questions[0].id, 'longest-substring-without-repeating-characters');
      assert.equal(questions[0].difficulty, 'MEDIUM');
    });

    it('returns 400 Bad Request for invalid difficulty parameter', async () => {
      const res = await fetch(`${baseUrl}/api/questions?difficulty=NIGHTMARE`);
      assert.equal(res.status, 400);

      const body = await res.json();
      assert.equal(body.error, 'Bad Request');
      assert.match(body.message, /Invalid difficulty parameter/);
    });
  });

  describe('GET /api/questions/:id', () => {
    it('returns full question detail with examples, constraints, starterCode and sample testcases', async () => {
      const res = await fetch(`${baseUrl}/api/questions/two-sum`);
      assert.equal(res.status, 200);

      const q = await res.json();
      assert.equal(q.id, 'two-sum');
      assert.equal(q.title, 'Two Sum');
      assert.ok(Array.isArray(q.examples), 'Examples must be an array');
      assert.ok(q.examples.length >= 2, 'Should have at least 2 examples');
      assert.ok(Array.isArray(q.constraints), 'Constraints must be an array');
      assert.ok(q.constraints.length >= 1, 'Should have constraints');
      assert.ok(typeof q.starterCode === 'object', 'starterCode must be an object');
      assert.ok(q.starterCode.javascript, 'Must include JS starter template');
      assert.ok(q.starterCode.python, 'Must include Python starter template');
      assert.ok(q.starterCode.cpp, 'Must include C++ starter template');

      // Sample test cases verification
      assert.ok(Array.isArray(q.sampleTestCases), 'sampleTestCases must be an array');
      assert.equal(q.sampleTestCases.length, 2, 'Two Sum has 2 sample test cases');
      for (const tc of q.sampleTestCases) {
        assert.ok(tc.input, 'Testcase must have input');
        assert.ok(tc.expectedOutput, 'Testcase must have expectedOutput');
      }

      // CRITICAL SECURITY CHECK: Hidden test cases must NEVER be exposed
      assert.equal(q.hiddenTestCases, undefined, 'Hidden testcases must not be present');
      const isHiddenPresent = JSON.stringify(q).includes('[-3,4,3,90]'); // A known hidden testcase input
      assert.equal(isHiddenPresent, false, 'Internal judging testcases must not leak into response');
    });

    it('returns 404 Not Found for unknown question ID', async () => {
      const res = await fetch(`${baseUrl}/api/questions/non-existent-question-slug`);
      assert.equal(res.status, 404);

      const body = await res.json();
      assert.equal(body.error, 'Not Found');
      assert.match(body.message, /Question with id "non-existent-question-slug" not found/);
    });
  });

  describe('GET /api/students/:id', () => {
    it('returns safe student details for existing demo student', async () => {
      const res = await fetch(`${baseUrl}/api/students/STU-2026-042`);
      assert.equal(res.status, 200);

      const student = await res.json();
      assert.equal(student.id, 'STU-2026-042');
      assert.equal(student.name, 'Demo Student (Kiosk)');
      assert.equal(student.rollNumber, '2026-CS-042');

      // Verify sensitive/internal fields are NOT exposed
      assert.equal(student.created_at, undefined);
      assert.equal(student.updated_at, undefined);
    });

    it('returns 404 Not Found for unknown student ID', async () => {
      const res = await fetch(`${baseUrl}/api/students/STU-UNKNOWN-999`);
      assert.equal(res.status, 404);

      const body = await res.json();
      assert.equal(body.error, 'Not Found');
      assert.match(body.message, /Student with id "STU-UNKNOWN-999" not found/);
    });
  });

  describe('Repeatable Seeding Integrity', () => {
    it('executes repeat seed without duplicating records or resetting custom student data', () => {
      // 1. Mutate student name to simulate user data modification
      db.prepare("UPDATE students SET name = 'Modified Student Name' WHERE id = 'STU-2026-042'").run();

      // 2. Re-run seeder
      const seedResult = seedDatabase(db);
      assert.equal(seedResult.questionsCount, 5, 'Should process 5 questions');
      assert.equal(seedResult.studentCreated, false, 'Should preserve existing student record');

      // 3. Verify question count is still exactly 5 (no duplicates)
      const countRow = db.prepare('SELECT COUNT(*) AS count FROM questions').get();
      assert.equal(countRow.count, 5, 'Total questions must remain 5');

      // 4. Verify modified student name was preserved (not overwritten)
      const studentRow = db.prepare('SELECT name FROM students WHERE id = ?').get('STU-2026-042');
      assert.equal(studentRow.name, 'Modified Student Name', 'User data must not be reset by repeat seed');
    });
  });
});

