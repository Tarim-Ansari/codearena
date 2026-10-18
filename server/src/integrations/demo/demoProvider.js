import { testCaseRepository } from '../../repositories/testCaseRepository.js';

export const DEMO_VERDICTS = {
  ACCEPTED: 'ACCEPTED',
  WRONG_ANSWER: 'WRONG_ANSWER',
  COMPILATION_ERROR: 'COMPILATION_ERROR',
  RUNTIME_ERROR: 'RUNTIME_ERROR',
  TIME_LIMIT: 'TIME_LIMIT',
};

/**
 * Deterministically analyzes code without unsafe execution (eval/new Function).
 * Returns simulation diagnosis.
 */
function inspectCode(questionId, language, code) {
  const clean = code.trim();

  // 1. Check for intentional syntax error markers or unbalanced brackets
  if (clean.includes('syntax_error') || clean.includes('SYNTAX_ERROR') || clean.includes('syntax error')) {
    return { verdict: DEMO_VERDICTS.COMPILATION_ERROR, message: 'SyntaxError: Unexpected token or statement.' };
  }

  // Count braces / brackets
  const openBraces = (clean.match(/{/g) || []).length;
  const closeBraces = (clean.match(/}/g) || []).length;
  if (openBraces !== closeBraces && (language === 'javascript' || language === 'cpp')) {
    return {
      verdict: DEMO_VERDICTS.COMPILATION_ERROR,
      message: `SyntaxError: Unexpected end of input. Unmatched braces (${openBraces} open vs ${closeBraces} closed).`,
    };
  }

  // 2. Check for explicit runtime error trigger
  if (clean.includes('RUNTIME_ERROR') || clean.includes('null.pointer') || clean.includes('throw new Error')) {
    return { verdict: DEMO_VERDICTS.RUNTIME_ERROR, message: 'TypeError: Cannot read properties of null (reading "value")' };
  }

  // 3. Check for infinite loop / TLE simulation
  if (clean.includes('while(true)') || clean.includes('while (true)') || clean.includes('TIME_LIMIT')) {
    return { verdict: DEMO_VERDICTS.TIME_LIMIT, message: 'Time Limit Exceeded: Execution took longer than 2000ms.' };
  }

  // 4. Algorithmic heuristic: check if code contains substantial solution logic
  const hasLogic =
    clean.includes('for') ||
    clean.includes('while') ||
    clean.includes('map') ||
    clean.includes('Map') ||
    clean.includes('dict') ||
    clean.includes('seen') ||
    clean.includes('reverse') ||
    clean.includes('stack') ||
    clean.includes('indexOf') ||
    clean.includes('slice') ||
    clean.includes('length') ||
    clean.includes('len(');

  // 5. Check for empty starter templates (no algorithmic logic, just placeholder return)
  const isStarterOnly = !hasLogic && (
    clean.includes('return [];') ||
    clean.includes('return []') ||
    clean.includes('pass') ||
    /return\s*;\s*$/.test(clean) ||
    /return\s*null\s*;/.test(clean)
  );

  if (isStarterOnly) {
    return {
      verdict: DEMO_VERDICTS.WRONG_ANSWER,
      message: 'Output does not match expected result. Function returned placeholder result without solution logic.',
    };
  }

  const hasReturn = /return\s+[^\s;]+/.test(clean);
  if (!hasReturn && language !== 'python') {
    return {
      verdict: DEMO_VERDICTS.WRONG_ANSWER,
      message: 'Solution does not return a value.',
    };
  }

  if (!hasLogic) {
    return {
      verdict: DEMO_VERDICTS.WRONG_ANSWER,
      message: 'Wrong answer on testcase 1. Expected output did not match.',
    };
  }

  // Solved!
  return { verdict: DEMO_VERDICTS.ACCEPTED };
}

export const demoProvider = {
  name: 'demo',

  /**
   * Executes RUN mode against sample test cases deterministically.
   */
  async executeRun({ question, language, sourceCode }) {
    const sampleCases = testCaseRepository.getSampleTestCases(question.id);
    const diagnosis = inspectCode(question.id, language, sourceCode);

    if (diagnosis.verdict === DEMO_VERDICTS.COMPILATION_ERROR) {
      return {
        mode: 'RUN',
        provider: 'demo',
        isSimulated: true,
        verdict: DEMO_VERDICTS.COMPILATION_ERROR,
        status: DEMO_VERDICTS.COMPILATION_ERROR,
        passed: false,
        passedCount: 0,
        totalCount: sampleCases.length,
        runtime: 0,
        message: diagnosis.message,
        testCases: [],
      };
    }

    if (diagnosis.verdict === DEMO_VERDICTS.TIME_LIMIT) {
      return {
        mode: 'RUN',
        provider: 'demo',
        isSimulated: true,
        verdict: DEMO_VERDICTS.TIME_LIMIT,
        status: DEMO_VERDICTS.TIME_LIMIT,
        passed: false,
        passedCount: 0,
        totalCount: sampleCases.length,
        runtime: 2000,
        message: diagnosis.message,
        testCases: sampleCases.map((tc, idx) => ({
          id: idx + 1,
          input: tc.input,
          expectedOutput: tc.expectedOutput,
          actualOutput: 'Time Limit Exceeded (2000ms)',
          passed: false,
        })),
      };
    }

    if (diagnosis.verdict === DEMO_VERDICTS.RUNTIME_ERROR) {
      return {
        mode: 'RUN',
        provider: 'demo',
        isSimulated: true,
        verdict: DEMO_VERDICTS.RUNTIME_ERROR,
        status: DEMO_VERDICTS.RUNTIME_ERROR,
        passed: false,
        passedCount: 0,
        totalCount: sampleCases.length,
        runtime: 12,
        message: diagnosis.message,
        testCases: sampleCases.map((tc, idx) => ({
          id: idx + 1,
          input: tc.input,
          expectedOutput: tc.expectedOutput,
          actualOutput: idx === 0 ? diagnosis.message : '',
          passed: false,
        })),
      };
    }

    if (diagnosis.verdict === DEMO_VERDICTS.WRONG_ANSWER) {
      return {
        mode: 'RUN',
        provider: 'demo',
        isSimulated: true,
        verdict: DEMO_VERDICTS.WRONG_ANSWER,
        status: DEMO_VERDICTS.WRONG_ANSWER,
        passed: false,
        passedCount: 0,
        totalCount: sampleCases.length,
        runtime: 28,
        testCases: sampleCases.map((tc, idx) => ({
          id: idx + 1,
          input: tc.input,
          expectedOutput: tc.expectedOutput,
          actualOutput: '[]',
          passed: false,
        })),
      };
    }

    // ACCEPTED
    const testCases = sampleCases.map((tc, idx) => ({
      id: idx + 1,
      input: tc.input,
      expectedOutput: tc.expectedOutput,
      actualOutput: tc.expectedOutput,
      passed: true,
      runtime: 15 + Math.floor(Math.random() * 15),
    }));

    return {
      mode: 'RUN',
      provider: 'demo',
      isSimulated: true,
      verdict: DEMO_VERDICTS.ACCEPTED,
      status: DEMO_VERDICTS.ACCEPTED,
      passed: true,
      passedCount: sampleCases.length,
      totalCount: sampleCases.length,
      runtime: testCases.reduce((sum, t) => sum + t.runtime, 0),
      testCases,
    };
  },

  /**
   * Executes SUBMIT mode against sample and hidden test cases.
   * Strict security: Never leaks hidden test cases to clients.
   */
  async executeSubmit({ question, language, sourceCode }) {
    const allCases = testCaseRepository.getAllJudgingTestCases(question.id);
    const sampleCases = testCaseRepository.getSampleTestCases(question.id);
    const diagnosis = inspectCode(question.id, language, sourceCode);

    if (diagnosis.verdict === DEMO_VERDICTS.COMPILATION_ERROR) {
      return {
        mode: 'SUBMIT',
        provider: 'demo',
        isSimulated: true,
        verdict: DEMO_VERDICTS.COMPILATION_ERROR,
        status: DEMO_VERDICTS.COMPILATION_ERROR,
        passed: false,
        runtime: 0,
        details: {
          passedCount: 0,
          totalCount: allCases.length,
          message: diagnosis.message,
          sampleTestCases: [],
        },
      };
    }

    if (diagnosis.verdict === DEMO_VERDICTS.WRONG_ANSWER) {
      return {
        mode: 'SUBMIT',
        provider: 'demo',
        isSimulated: true,
        verdict: DEMO_VERDICTS.WRONG_ANSWER,
        status: DEMO_VERDICTS.WRONG_ANSWER,
        passed: false,
        runtime: 35,
        details: {
          passedCount: 0,
          totalCount: allCases.length,
          failureMessage: diagnosis.message,
          sampleTestCases: sampleCases.map((tc, idx) => ({
            id: idx + 1,
            input: tc.input,
            expectedOutput: tc.expectedOutput,
            actualOutput: '[]',
            passed: false,
          })),
        },
      };
    }

    // ACCEPTED
    const sampleResults = sampleCases.map((tc, idx) => ({
      id: idx + 1,
      input: tc.input,
      expectedOutput: tc.expectedOutput,
      actualOutput: tc.expectedOutput,
      passed: true,
      runtime: 18 + Math.floor(Math.random() * 12),
    }));

    return {
      mode: 'SUBMIT',
      provider: 'demo',
      isSimulated: true,
      verdict: DEMO_VERDICTS.ACCEPTED,
      status: DEMO_VERDICTS.ACCEPTED,
      passed: true,
      runtime: 42,
      details: {
        passedCount: allCases.length,
        totalCount: allCases.length,
        sampleTestCases: sampleResults,
        failureMessage: null,
      },
    };
  },
};
