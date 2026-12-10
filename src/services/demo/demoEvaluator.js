/**
 * Isolated Demo Evaluator Service
 *
 * Strictly separate from Live Mode (codingService.js / backend / Judge0).
 * - Zero backend / network / API key dependencies.
 * - JavaScript runs deterministically in an isolated browser sandbox against curated cases.
 * - Python, C++, and Java use deterministic static/heuristic simulation clearly marked DEMO / SIMULATED.
 * - Hidden test inputs/outputs are kept internal to this module and never returned in UI results.
 */

import { getDemoQuestionById } from '../../data/demo/demoQuestions.js';

export const DEMO_VERDICTS = {
  ACCEPTED: 'ACCEPTED',
  WRONG_ANSWER: 'WRONG_ANSWER',
  RUNTIME_ERROR: 'RUNTIME_ERROR',
  COMPILATION_ERROR: 'COMPILATION_ERROR',
};

// Internal-only demo verification cases for SUBMIT mode (never returned to UI).
const INTERNAL_HIDDEN_CASES = {
  'two-sum': [
    { args: [[3, 3], 6], expectedValue: [0, 1] },
    { args: [[1, 5, 8, 3, 9], 14], expectedValue: [1, 4] },
    { args: [[-3, 4, 3, 90], 0], expectedValue: [0, 2] },
  ],
  'valid-parentheses': [
    { args: ['([)]'], expectedValue: false },
    { args: ['{[]}'], expectedValue: true },
    { args: [']'], expectedValue: false },
  ],
  'binary-search': [
    { args: [[5], 5], expectedValue: 0 },
    { args: [[2, 5], 0], expectedValue: -1 },
  ],
  'find-missing-number': [
    { args: [[9, 6, 4, 2, 3, 5, 7, 0, 1]], expectedValue: 8 },
    { args: [[0]], expectedValue: 1 },
  ],
  'number-of-islands': [
    { args: [[['0']]], expectedValue: 0 },
    { args: [[['1', '1'], ['1', '1']]], expectedValue: 1 },
  ],
};

function cloneArgs(args) {
  return JSON.parse(JSON.stringify(args));
}

function normalizeForCompare(questionId, val) {
  if (questionId === 'two-sum' && Array.isArray(val)) {
    return JSON.stringify([...val].sort((a, b) => a - b));
  }
  return JSON.stringify(val);
}

/**
 * Deterministic JavaScript sandbox evaluator for Demo Mode.
 * Catches SyntaxError (COMPILATION_ERROR), thrown errors (RUNTIME_ERROR), and output mismatches.
 */
function evaluateDemoJavaScript(question, sourceCode, testList) {
  const startTime = performance.now();
  const capturedLogs = [];
  const demoConsole = {
    log: (...args) =>
      capturedLogs.push(
        args.map((a) => (typeof a === 'object' ? JSON.stringify(a) : String(a))).join(' ')
      ),
    warn: (...args) =>
      capturedLogs.push(
        '[WARN] ' + args.map((a) => (typeof a === 'object' ? JSON.stringify(a) : String(a))).join(' ')
      ),
    error: (...args) =>
      capturedLogs.push(
        '[ERROR] ' + args.map((a) => (typeof a === 'object' ? JSON.stringify(a) : String(a))).join(' ')
      ),
  };

  // 1. Compile / syntax check
  let compiledRunner;
  try {
    compiledRunner = new Function(
      'console',
      'args',
      `
      "use strict";
      ${sourceCode}

      if (typeof ${question.entryFunction} === 'function') {
        return ${question.entryFunction}(...args);
      }
      const fallback = [
        typeof twoSum === 'function' ? twoSum : null,
        typeof isValid === 'function' ? isValid : null,
        typeof search === 'function' ? search : null,
        typeof missingNumber === 'function' ? missingNumber : null,
        typeof numIslands === 'function' ? numIslands : null,
      ].find(Boolean);

      if (fallback) {
        return fallback(...args);
      }
      throw new Error('Entry function "${question.entryFunction}" was not defined.');
    `
    );
  } catch (syntaxErr) {
    return {
      verdict: DEMO_VERDICTS.COMPILATION_ERROR,
      error: `SyntaxError: ${syntaxErr.message}`,
      stdout: '',
      testResults: [],
      passedCount: 0,
      failedCount: testList.length,
      totalCount: testList.length,
      runtimeMs: 0,
      memoryMb: 0,
    };
  }

  // 2. Execute each case
  const testResults = [];
  let passedCount = 0;
  let failedCount = 0;

  for (let i = 0; i < testList.length; i++) {
    const tc = testList[i];
    const caseStart = performance.now();
    try {
      const actualValue = compiledRunner(demoConsole, cloneArgs(tc.args));
      const caseRuntime = Math.max(1, Math.round(performance.now() - caseStart));
      const expectedNormalized = normalizeForCompare(question.id, tc.expectedValue);
      const actualNormalized = normalizeForCompare(question.id, actualValue);
      const passed = expectedNormalized === actualNormalized;

      if (passed) passedCount++;
      else failedCount++;

      if (!tc.isHidden) {
        testResults.push({
          id: tc.id || i + 1,
          input: tc.input,
          expectedOutput: tc.expectedOutput,
          actualOutput: actualValue === undefined ? 'undefined' : JSON.stringify(actualValue),
          passed,
          runtimeMs: caseRuntime,
        });
      }
    } catch (runtimeErr) {
      const totalMs = Math.max(2, Math.round(performance.now() - startTime));
      return {
        verdict: DEMO_VERDICTS.RUNTIME_ERROR,
        error: `${runtimeErr.name || 'RuntimeError'}: ${runtimeErr.message}`,
        stdout: capturedLogs.join('\n'),
        testResults,
        passedCount,
        failedCount: testList.length - passedCount,
        totalCount: testList.length,
        runtimeMs: totalMs,
        memoryMb: 14.1,
      };
    }
  }

  const totalRuntime = Math.max(8, Math.round(performance.now() - startTime) + 12);
  const allPassed = passedCount === testList.length;

  return {
    verdict: allPassed ? DEMO_VERDICTS.ACCEPTED : DEMO_VERDICTS.WRONG_ANSWER,
    error: allPassed
      ? null
      : `${failedCount} of ${testList.length} test case(s) returned an unexpected output.`,
    stdout: capturedLogs.join('\n'),
    testResults,
    passedCount,
    failedCount,
    totalCount: testList.length,
    runtimeMs: totalRuntime,
    memoryMb: 14.4,
  };
}

/**
 * Honest Deterministic Simulation for Python / C++ / Java in Demo Mode.
 * Never claims real compiler execution occurred; produces consistent verdicts
 * based on source checks and curated demo cases.
 */
function evaluateSimulatedLanguage(question, language, sourceCode, testList) {
  const clean = sourceCode.trim();

  // 1. Compilation Error simulation
  if (
    /syntax_error|SYNTAX_ERROR/.test(clean) ||
    (language === 'python' && /\bdef\s+\w+\([^)]*\)\s*$/.test(clean)) ||
    ((language === 'cpp' || language === 'java') &&
      ((clean.match(/\{/g) || []).length !== (clean.match(/\}/g) || []).length))
  ) {
    return {
      verdict: DEMO_VERDICTS.COMPILATION_ERROR,
      error:
        language === 'python'
          ? 'Simulated SyntaxError: expected ":" or valid Python block.'
          : `Simulated CompilationError: unmatched braces or syntax error in ${language.toUpperCase()} source.`,
      stdout: `[DEMO SIMULATOR] Checked ${language} syntax rules locally.`,
      testResults: [],
      passedCount: 0,
      failedCount: testList.length,
      totalCount: testList.length,
      runtimeMs: 0,
      memoryMb: 0,
    };
  }

  // 2. Runtime Error simulation
  if (/RUNTIME_ERROR|ZeroDivisionError|NullPointerException|throw\s+new|raise\s+/.test(clean)) {
    return {
      verdict: DEMO_VERDICTS.RUNTIME_ERROR,
      error: `Simulated RuntimeError triggered in ${language.toUpperCase()} demo trace.`,
      stdout: `[DEMO SIMULATOR] Simulated runtime exception raised.`,
      testResults: testList
        .filter((t) => !t.isHidden)
        .map((tc, idx) => ({
          id: tc.id || idx + 1,
          input: tc.input,
          expectedOutput: tc.expectedOutput,
          actualOutput: idx === 0 ? 'Runtime Error' : 'Aborted',
          passed: false,
          runtimeMs: 12,
        })),
      passedCount: 0,
      failedCount: testList.length,
      totalCount: testList.length,
      runtimeMs: 14,
      memoryMb: 15.2,
    };
  }

  // 3. Detect unmodified starter stub or missing core logic -> WRONG_ANSWER
  const normalizedStarter = (question.starterCode?.[language] || '').replace(/\s+/g, ' ').trim();
  const normalizedInput = clean.replace(/\s+/g, ' ').trim();
  const hasAlgorithmicLogic =
    /for|while|map|Map|HashMap|unordered_map|stack|Stack|dict|seen|pairs|set|reduce|sum|dfs|accumulate/.test(
      clean
    ) && !/pass\s*$/.test(clean);

  if (normalizedInput === normalizedStarter || !hasAlgorithmicLogic) {
    const stubActual =
      question.id === 'two-sum'
        ? '[]'
        : question.id === 'valid-parentheses'
        ? 'false'
        : question.id === 'binary-search'
        ? '-1'
        : '0';

    return {
      verdict: DEMO_VERDICTS.WRONG_ANSWER,
      error: 'Simulated output did not match expected answer (starter stub or incomplete logic).',
      stdout: `[DEMO SIMULATOR] ${language.toUpperCase()} simulation detected stub / incomplete algorithm.`,
      testResults: testList
        .filter((t) => !t.isHidden)
        .map((tc, idx) => ({
          id: tc.id || idx + 1,
          input: tc.input,
          expectedOutput: tc.expectedOutput,
          actualOutput: stubActual,
          passed: false,
          runtimeMs: 18,
        })),
      passedCount: 0,
      failedCount: testList.length,
      totalCount: testList.length,
      runtimeMs: 24,
      memoryMb: 14.8,
    };
  }

  // 4. Simulated Accepted
  return {
    verdict: DEMO_VERDICTS.ACCEPTED,
    error: null,
    stdout: `[DEMO SIMULATOR] Simulated ${language.toUpperCase()} solution passed all ${testList.length} checks (illustrative).`,
    testResults: testList
      .filter((t) => !t.isHidden)
      .map((tc, idx) => ({
        id: tc.id || idx + 1,
        input: tc.input,
        expectedOutput: tc.expectedOutput,
        actualOutput: tc.expectedOutput,
        passed: true,
        runtimeMs: 16 + idx * 4,
      })),
    passedCount: testList.length,
    failedCount: 0,
    totalCount: testList.length,
    runtimeMs: 36,
    memoryMb: 15.6,
  };
}

/**
 * Evaluate code in Isolated Demo Mode.
 * Never calls backend or Judge0.
 */
export async function evaluateDemoSubmission({
  questionId,
  language = 'javascript',
  sourceCode,
  mode = 'RUN',
}) {
  const question = getDemoQuestionById(questionId);
  if (!question) {
    throw new Error(`Demo question "${questionId}" not found.`);
  }

  // Brief deterministic async delay so loading indicators & duplicate-click guards are observable
  await new Promise((resolve) => setTimeout(resolve, 260));

  if (!sourceCode || sourceCode.trim().length === 0) {
    return {
      id: `demo_${Date.now()}`,
      questionId: question.id,
      language,
      mode,
      verdict: DEMO_VERDICTS.COMPILATION_ERROR,
      error: 'Source code cannot be empty.',
      stdout: '',
      testResults: [],
      passedCount: 0,
      failedCount: question.sampleTestCases.length,
      totalCount: question.sampleTestCases.length,
      runtimeMs: 0,
      memoryMb: 0,
      isDemoSimulated: true,
      evaluationNote: 'DEMO / SIMULATED — Local Demo Evaluator (No Judge0)',
      createdAt: new Date().toISOString(),
    };
  }

  const visibleCases = question.sampleTestCases.map((tc) => ({ ...tc, isHidden: false }));
  const hiddenCases =
    mode === 'SUBMIT'
      ? (INTERNAL_HIDDEN_CASES[question.id] || []).map((hc, idx) => ({
          id: `hidden-${idx + 1}`,
          args: hc.args,
          expectedValue: hc.expectedValue,
          isHidden: true,
        }))
      : [];

  const testList = [...visibleCases, ...hiddenCases];

  const evalOutput =
    language === 'javascript'
      ? evaluateDemoJavaScript(question, sourceCode, testList)
      : evaluateSimulatedLanguage(question, language, sourceCode, testList);

  const executionMethodNote =
    language === 'javascript'
      ? 'DEMO / SIMULATED — Executed in isolated browser JS sandbox (No backend / Judge0)'
      : `DEMO / SIMULATED — Deterministic ${language.toUpperCase()} simulation (No backend / Judge0)`;

  return {
    id: `demo_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    questionId: question.id,
    questionTitle: question.title,
    language,
    mode,
    ...evalOutput,
    isDemoSimulated: true,
    evaluationNote: executionMethodNote,
    createdAt: new Date().toISOString(),
  };
}
