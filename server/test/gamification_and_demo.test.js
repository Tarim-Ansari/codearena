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
const testDataDir = path.join(__dirname, '..', 'test-data-gamification');
const testDbPath = path.join(testDataDir, 'test_gamification.db');

function cleanup() {
  if (fs.existsSync(testDataDir)) {
    try {
      fs.rmSync(testDataDir, { recursive: true, force: true });
    } catch {
      // Ignore locks
    }
  }
}

describe('Gamification, Demo Provider & Leaderboard Tests', () => {
  let db;
  let server;
  let baseUrl;

  before(async () => {
    cleanup();
    fs.mkdirSync(testDataDir, { recursive: true });

    db = createDatabaseConnection(testDbPath);
    runMigrations(db);
    seedDatabase(db);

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
    closeDatabase();
    cleanup();
  });

  describe('Demo Execution Provider', () => {
    it('executes RUN mode deterministically with simulated flag', async () => {
      const res = await fetch(`${baseUrl}/api/submissions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questionId: 'two-sum',
          language: 'javascript',
          sourceCode: 'function twoSum(nums, target) { const map = new Map(); for (let i = 0; i < nums.length; i++) { const diff = target - nums[i]; if (map.has(diff)) return [map.get(diff), i]; map.set(nums[i], i); } return []; }',
          mode: 'RUN',
        }),
      });

      assert.equal(res.status, 200);
      const data = await res.json();
      assert.equal(data.mode, 'RUN');
      assert.equal(data.verdict, 'ACCEPTED');
      assert.equal(data.isSimulated, true);
      assert.ok(data.testCases.length >= 2);
      assert.equal(data.testCases[0].passed, true);
    });

    it('rejects syntax error in demo mode with COMPILATION_ERROR', async () => {
      const res = await fetch(`${baseUrl}/api/submissions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questionId: 'two-sum',
          language: 'javascript',
          sourceCode: 'function twoSum( { return syntax_error; }',
          mode: 'RUN',
        }),
      });

      assert.equal(res.status, 200);
      const data = await res.json();
      assert.equal(data.verdict, 'COMPILATION_ERROR');
      assert.equal(data.passed, false);
    });
  });

  describe('Anti-Farming XP Award Policy & Persistence', () => {
    it('awards XP on first accepted submission and persists in SQLite', async () => {
      // Check initial XP
      const studentBefore = await (await fetch(`${baseUrl}/api/students/STU-2026-042/stats`)).json();
      const initialXp = studentBefore.totalXp;

      // Submit valid solution for binary-search (which was not solved in seed)
      const submitRes = await fetch(`${baseUrl}/api/submissions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentId: 'STU-2026-042',
          questionId: 'binary-search',
          language: 'javascript',
          sourceCode: 'function search(nums, target) { let left = 0, right = nums.length - 1; while (left <= right) { const mid = Math.floor((left + right) / 2); if (nums[mid] === target) return mid; if (nums[mid] < target) left = mid + 1; else right = mid - 1; } return -1; }',
          mode: 'SUBMIT',
        }),
      });

      assert.equal(submitRes.status, 200);
      const submitData = await submitRes.json();
      assert.equal(submitData.verdict, 'ACCEPTED');
      assert.equal(submitData.xpAwarded, 80); // binary-search is 80 XP
      assert.equal(submitData.isFirstSolve, true);

      // Verify student totalXp increased in SQLite
      const studentAfter = await (await fetch(`${baseUrl}/api/students/STU-2026-042/stats`)).json();
      assert.equal(studentAfter.totalXp, initialXp + 80);
    });

    it('awards 0 XP on repeat submission of already solved question (anti-farming)', async () => {
      const studentBefore = await (await fetch(`${baseUrl}/api/students/STU-2026-042/stats`)).json();
      const currentXp = studentBefore.totalXp;

      // Repeat submission for binary-search
      const repeatRes = await fetch(`${baseUrl}/api/submissions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentId: 'STU-2026-042',
          questionId: 'binary-search',
          language: 'javascript',
          sourceCode: 'function search(nums, target) { let left = 0, right = nums.length - 1; while (left <= right) { const mid = Math.floor((left + right) / 2); if (nums[mid] === target) return mid; if (nums[mid] < target) left = mid + 1; else right = mid - 1; } return -1; }',
          mode: 'SUBMIT',
        }),
      });

      assert.equal(repeatRes.status, 200);
      const repeatData = await repeatRes.json();
      assert.equal(repeatData.verdict, 'ACCEPTED');
      assert.equal(repeatData.xpAwarded, 0, 'Must award 0 XP for duplicate solve');
      assert.equal(repeatData.isFirstSolve, false);

      // Verify student totalXp remained unchanged
      const studentAfter = await (await fetch(`${baseUrl}/api/students/STU-2026-042/stats`)).json();
      assert.equal(studentAfter.totalXp, currentXp);
    });
  });

  describe('Leaderboard & Admin Endpoints', () => {
    it('GET /api/leaderboard returns ranked list with active student DevNinja', async () => {
      const res = await fetch(`${baseUrl}/api/leaderboard?period=ALL_TIME`);
      assert.equal(res.status, 200);
      const list = await res.json();

      assert.ok(Array.isArray(list));
      assert.ok(list.length >= 4);
      assert.equal(list[0].handle, 'CodeMaster_09');

      const devNinja = list.find((s) => s.id === 'STU-2026-042');
      assert.ok(devNinja, 'DevNinja must be present in leaderboard');
      assert.equal(devNinja.isCurrentPlayer, true);
    });

    it('GET /api/admin/metrics returns system health and stats', async () => {
      const res = await fetch(`${baseUrl}/api/admin/metrics`);
      assert.equal(res.status, 200);
      const data = await res.json();

      assert.ok(data.summary.totalUsers > 1200);
      assert.equal(data.summary.activeToday, 342);
      assert.ok(Array.isArray(data.activityChart));
      assert.ok(Array.isArray(data.topProblems));
      assert.equal(data.systemStatus.operational, true);
    });

    it('GET /api/submissions returns student submission history', async () => {
      const res = await fetch(`${baseUrl}/api/submissions?studentId=STU-2026-042`);
      assert.equal(res.status, 200);
      const history = await res.json();

      assert.ok(Array.isArray(history));
      assert.ok(history.length >= 2);
      assert.equal(history[0].studentId, 'STU-2026-042');
    });
  });
});
