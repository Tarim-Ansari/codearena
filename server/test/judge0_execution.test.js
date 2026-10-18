import { describe, it, before, after, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { fileURLToPath } from 'node:url';

import { createDatabaseConnection, closeDatabase } from '../src/db/connection.js';
import { runMigrations } from '../src/db/migrator.js';
import { seedDatabase } from '../src/db/seed.js';
import { createApp } from '../src/app.js';
import { setJudge0Fetch } from '../src/integrations/judge0/judge0Client.js';
import { wrapSourceCodeWithHarness } from '../src/integrations/judge0/harness.js';
import { compareOutputs, normalizeJudge0Status } from '../src/integrations/judge0/verdictNormalizer.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const testDataDir = path.join(__dirname, '..', 'test-data-judge0');
const testDbPath = path.join(testDataDir, 'test_judge0.db');

function cleanup() {
  if (fs.existsSync(testDataDir)) {
    try {
      fs.rmSync(testDataDir, { recursive: true, force: true });
    } catch {
      // Ignore cleanup locks
    }
  }
}

describe('Judge0 Integration & Submissions API Tests', () => {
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
    setJudge0Fetch(null); // Reset mock
    if (server) {
      await new Promise((resolve) => server.close(resolve));
    }
    if (db && db.open) {
      db.close();
    }
    closeDatabase();
    cleanup();
  });

  describe('Verdict Normalization & Output Comparison', () => {
    it('normalizes Judge0 status IDs correctly into CodeArena verdicts', () => {
      assert.equal(normalizeJudge0Status(3), 'ACCEPTED');
      assert.equal(normalizeJudge0Status(4), 'WRONG_ANSWER');
      assert.equal(normalizeJudge0Status(5), 'TIME_LIMIT');
      assert.equal(normalizeJudge0Status(6), 'COMPILATION_ERROR');
      assert.equal(normalizeJudge0Status(7), 'RUNTIME_ERROR');
      assert.equal(normalizeJudge0Status(11), 'RUNTIME_ERROR');
      assert.equal(normalizeJudge0Status(13), 'EXECUTION_ERROR');
    });

    it('compares outputs correctly ignoring whitespace differences and standardizing JSON', () => {
      assert.equal(compareOutputs('[0, 1]\n', '[0,1]'), true);
      assert.equal(compareOutputs('true\r\n', 'true'), true);
      assert.equal(compareOutputs('  3  ', '3'), true);
      assert.equal(compareOutputs('[0, 2]', '[0, 1]'), false);
    });
  });

  describe('Execution Harness Wrapping', () => {
    it('wraps JavaScript solution with standard stdin driver', () => {
      const code = 'function twoSum(nums, target) { return [0, 1]; }';
      const wrapped = wrapSourceCodeWithHarness('two-sum', 'javascript', code);
      assert.match(wrapped, /function twoSum/);
      assert.match(wrapped, /readFileSync\(0/);
      assert.match(wrapped, /twoSum\(/);
    });

    it('wraps Python solution with standard stdin driver', () => {
      const code = 'def two_sum(nums, target):\n    return [0, 1]';
      const wrapped = wrapSourceCodeWithHarness('two-sum', 'python', code);
      assert.match(wrapped, /def two_sum/);
      assert.match(wrapped, /sys\.stdin\.read/);
    });
  });

  describe('POST /api/submissions Validation', () => {
    it('rejects missing questionId with 400 Bad Request', async () => {
      const res = await fetch(`${baseUrl}/api/submissions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ language: 'javascript', sourceCode: 'function x(){}' }),
      });
      assert.equal(res.status, 400);
      const data = await res.json();
      assert.equal(data.error, 'Bad Request');
      assert.match(data.message, /Question ID is required/);
    });

    it('rejects unknown questionId with 404 Not Found', async () => {
      const res = await fetch(`${baseUrl}/api/submissions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questionId: 'unknown-question-slug',
          language: 'javascript',
          sourceCode: 'function x(){}',
        }),
      });
      assert.equal(res.status, 404);
      const data = await res.json();
      assert.equal(data.error, 'Not Found');
    });

    it('rejects empty or whitespace-only sourceCode with 400 Bad Request', async () => {
      const res = await fetch(`${baseUrl}/api/submissions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questionId: 'two-sum',
          language: 'javascript',
          sourceCode: '   \n  \t  ',
        }),
      });
      assert.equal(res.status, 400);
      const data = await res.json();
      assert.match(data.message, /Source code cannot be empty/);
    });

    it('rejects oversized sourceCode (> 64 KB) with 400 Bad Request', async () => {
      const hugeCode = 'a'.repeat(65 * 1024);
      const res = await fetch(`${baseUrl}/api/submissions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questionId: 'two-sum',
          language: 'javascript',
          sourceCode: hugeCode,
        }),
      });
      assert.equal(res.status, 400);
      const data = await res.json();
      assert.match(data.message, /exceeds maximum permitted size/);
    });

    it('rejects unsupported language with 400 Bad Request', async () => {
      const res = await fetch(`${baseUrl}/api/submissions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questionId: 'two-sum',
          language: 'cobol',
          sourceCode: 'IDENTIFICATION DIVISION.',
        }),
      });
      assert.equal(res.status, 400);
      const data = await res.json();
      assert.match(data.message, /not currently supported/);
    });
  });

  describe('Mocked Judge0 Execution: RUN & SUBMIT Modes', () => {
    beforeEach(() => {
      // Default mock implementation: returns token, then returns Accepted on poll
      setJudge0Fetch(async (url, opts) => {
        if (url.includes('/submissions?') && opts?.method === 'POST') {
          return {
            ok: true,
            status: 201,
            json: async () => ({ token: 'mock_token_pass' }),
          };
        }

        if (url.includes('/submissions/mock_token_pass')) {
          return {
            ok: true,
            status: 200,
            json: async () => ({
              status: { id: 3, description: 'Accepted' },
              stdout: '[0, 1]\n',
              stderr: null,
              compile_output: null,
              time: '0.042',
              memory: 14200,
            }),
          };
        }

        return {
          ok: false,
          status: 404,
          statusText: 'Not Found',
          text: async () => 'Not Found',
        };
      });
    });

    it('executes RUN mode against sample test cases and returns comparison details', async () => {
      const res = await fetch(`${baseUrl}/api/submissions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questionId: 'two-sum',
          language: 'javascript',
          sourceCode: 'function twoSum(nums, target) { return [0, 1]; }',
          mode: 'RUN',
        }),
      });

      assert.equal(res.status, 200);
      const data = await res.json();
      assert.equal(data.mode, 'RUN');
      assert.ok(Array.isArray(data.testCases), 'Must return testCases array');
      assert.equal(data.totalCount, 2, 'Two sum has 2 sample test cases');

      // Check first test case comparison
      const tc1 = data.testCases[0];
      assert.equal(tc1.passed, true);
      assert.equal(tc1.expectedOutput, '[0,1]');
      assert.equal(tc1.actualOutput, '[0, 1]');
    });

    it('executes SUBMIT mode against all test cases and keeps hidden tests completely opaque', async () => {
      const res = await fetch(`${baseUrl}/api/submissions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questionId: 'two-sum',
          language: 'javascript',
          sourceCode: 'function twoSum(nums, target) { return [0, 1]; }',
          mode: 'SUBMIT',
        }),
      });

      assert.equal(res.status, 200);
      const data = await res.json();
      assert.equal(data.mode, 'SUBMIT');
      assert.ok(data.id, 'Must return submission ID');
      assert.equal(typeof data.details.passedCount, 'number');
      assert.equal(typeof data.details.totalCount, 'number');

      // CRITICAL SECURITY ASSERTION: No hidden test case inputs or outputs in the response!
      const payloadString = JSON.stringify(data);
      assert.equal(payloadString.includes('[-3,4,3,90]'), false, 'Must not leak hidden testcase input');
      assert.equal(payloadString.includes('[0,2]'), false, 'Must not leak hidden testcase expectedOutput');
    });

    it('handles compilation errors properly with COMPILATION_ERROR verdict', async () => {
      setJudge0Fetch(async (url, opts) => {
        if (opts?.method === 'POST') {
          return {
            ok: true,
            status: 201,
            json: async () => ({ token: 'mock_token_compile_err' }),
          };
        }

        return {
          ok: true,
          status: 200,
          json: async () => ({
            status: { id: 6, description: 'Compilation Error' },
            stdout: null,
            stderr: null,
            compile_output: 'SyntaxError: Unexpected token',
            time: '0.00',
            memory: 0,
          }),
        };
      });

      const res = await fetch(`${baseUrl}/api/submissions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questionId: 'two-sum',
          language: 'javascript',
          sourceCode: 'function broken() {',
          mode: 'RUN',
        }),
      });

      assert.equal(res.status, 200);
      const data = await res.json();
      assert.equal(data.verdict, 'COMPILATION_ERROR');
      assert.equal(data.passed, false);
      assert.match(data.message, /SyntaxError/);
    });

    it('handles Judge0 rate limit (HTTP 429) returning HTTP 503 to client', async () => {
      setJudge0Fetch(async () => ({
        ok: false,
        status: 429,
        statusText: 'Too Many Requests',
        text: async () => 'Rate limit exceeded',
      }));

      const res = await fetch(`${baseUrl}/api/submissions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questionId: 'two-sum',
          language: 'javascript',
          sourceCode: 'function twoSum(){}',
          mode: 'RUN',
        }),
      });

      assert.equal(res.status, 503);
      const data = await res.json();
      assert.equal(data.error, 'Service Unavailable');
      assert.match(data.message, /rate limit/i);
    });

    it('handles Judge0 connection failures (network error) returning HTTP 503 to client', async () => {
      setJudge0Fetch(async () => {
        const error = new Error('fetch failed');
        error.code = 'ECONNREFUSED';
        throw error;
      });

      const res = await fetch(`${baseUrl}/api/submissions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questionId: 'two-sum',
          language: 'javascript',
          sourceCode: 'function twoSum(){}',
          mode: 'RUN',
        }),
      });

      assert.equal(res.status, 503);
      const data = await res.json();
      assert.equal(data.error, 'Service Unavailable');
      assert.match(data.message, /Judge0 service unavailable/i);
    });
  });
});
