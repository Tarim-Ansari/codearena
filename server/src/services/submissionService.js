import { questionRepository } from '../repositories/questionRepository.js';
import { testCaseRepository } from '../repositories/testCaseRepository.js';
import { wrapSourceCodeWithHarness } from '../integrations/judge0/harness.js';
import { executeInJudge0 } from '../integrations/judge0/judge0Client.js';
import { compareOutputs, VERDICTS } from '../integrations/judge0/verdictNormalizer.js';
import { SUPPORTED_LANGUAGES, judge0Config } from '../integrations/judge0/judge0Config.js';
import { getActiveProviderName, demoProvider } from '../integrations/executionProvider.js';
import { submissionRepository } from '../repositories/submissionRepository.js';

export class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = 'ValidationError';
    this.status = 400;
  }
}

export class NotFoundError extends Error {
  constructor(message) {
    super(message);
    this.name = 'NotFoundError';
    this.status = 404;
  }
}

/**
 * Validates untrusted input for submission execution.
 */
export function validateSubmissionPayload({ questionId, language, sourceCode, mode = 'RUN' }) {
  if (!questionId || typeof questionId !== 'string') {
    throw new ValidationError('Question ID is required');
  }

  const question = questionRepository.getQuestionById(questionId);
  if (!question) {
    throw new NotFoundError(`Question "${questionId}" not found`);
  }

  if (!language || typeof language !== 'string') {
    throw new ValidationError('Programming language is required');
  }

  const normalizedLanguage = language.toLowerCase();
  if (!SUPPORTED_LANGUAGES.includes(normalizedLanguage)) {
    throw new ValidationError(
      `Language "${language}" is not currently supported for Judge0 execution. Supported: ${SUPPORTED_LANGUAGES.join(', ')}`
    );
  }

  if (!sourceCode || typeof sourceCode !== 'string' || sourceCode.trim().length === 0) {
    throw new ValidationError('Source code cannot be empty');
  }

  if (Buffer.byteLength(sourceCode, 'utf8') > judge0Config.maxSourceCodeBytes) {
    throw new ValidationError(
      `Source code exceeds maximum permitted size of ${judge0Config.maxSourceCodeBytes / 1024} KB`
    );
  }

  const normalizedMode = mode.toUpperCase();
  if (normalizedMode !== 'RUN' && normalizedMode !== 'SUBMIT') {
    throw new ValidationError('Mode must be either RUN or SUBMIT');
  }

  return {
    question,
    normalizedLanguage,
    normalizedMode,
    cleanSourceCode: sourceCode.trim(),
  };
}

/**
 * Executes student submission using Judge0 and produces CodeArena verdicts.
 */
export async function processSubmission({ questionId, language, sourceCode, mode = 'RUN', studentId = 'STU-2026-042' }) {
  const {
    question,
    normalizedLanguage,
    normalizedMode,
    cleanSourceCode,
  } = validateSubmissionPayload({ questionId, language, sourceCode, mode });

  const activeProvider = getActiveProviderName();
  let result;

  if (activeProvider === 'demo') {
    if (normalizedMode === 'RUN') {
      result = await demoProvider.executeRun({
        question,
        language: normalizedLanguage,
        sourceCode: cleanSourceCode,
      });
    } else {
      result = await demoProvider.executeSubmit({
        question,
        language: normalizedLanguage,
        sourceCode: cleanSourceCode,
      });
    }
  } else {
    // Judge0 execution
    const wrappedCode = wrapSourceCodeWithHarness(
      questionId,
      normalizedLanguage,
      cleanSourceCode
    );
    const cpuTimeLimit = Math.ceil((question.timeLimitMs || 2000) / 1000);

    if (normalizedMode === 'RUN') {
      result = await executeRunMode({
        question,
        language: normalizedLanguage,
        wrappedCode,
        cpuTimeLimit,
      });
    } else {
      result = await executeSubmitMode({
        question,
        language: normalizedLanguage,
        wrappedCode,
        cpuTimeLimit,
      });
    }
  }

  // Persist submission record in SQLite on SUBMIT mode
  if (normalizedMode === 'SUBMIT') {
    const passedCount = result.details?.passedCount ?? (result.passed ? result.totalCount : 0);
    const totalCount = result.details?.totalCount ?? result.totalCount ?? 0;
    const isSimulated = activeProvider === 'demo' ? 1 : 0;

    const saved = submissionRepository.createSubmission({
      studentId: studentId || 'STU-2026-042',
      questionId: question.id,
      language: normalizedLanguage,
      sourceCode: cleanSourceCode,
      mode: 'SUBMIT',
      provider: activeProvider,
      verdict: result.verdict,
      passed: result.passed,
      passedCount,
      totalCount,
      runtimeMs: result.runtime || 0,
      isSimulated,
    });

    result.id = saved.id;
    result.xpAwarded = saved.xpAwarded;
    result.isFirstSolve = saved.isFirstSolve;
    result.createdAt = saved.createdAt;
  }

  return result;
}

/**
 * RUN mode: Executes against visible sample test cases only.
 */
async function executeRunMode({ question, language, wrappedCode, cpuTimeLimit }) {
  const sampleCases = testCaseRepository.getSampleTestCases(question.id);
  const results = [];
  let overallVerdict = VERDICTS.ACCEPTED;
  let totalRuntime = 0;

  for (let i = 0; i < sampleCases.length; i++) {
    const tc = sampleCases[i];
    const execResult = await executeInJudge0({
      sourceCode: wrappedCode,
      language,
      stdin: tc.input,
      cpuTimeLimit,
    });

    totalRuntime += execResult.timeMs || 0;

    // Fast-fail on compilation or execution error
    if (execResult.verdict === VERDICTS.COMPILATION_ERROR) {
      return {
        mode: 'RUN',
        verdict: VERDICTS.COMPILATION_ERROR,
        status: VERDICTS.COMPILATION_ERROR,
        passed: false,
        passedCount: 0,
        totalCount: sampleCases.length,
        runtime: totalRuntime,
        message: execResult.compileOutput || execResult.stderr || 'Compilation failed',
        testCases: [],
      };
    }

    if (execResult.verdict === VERDICTS.TIME_LIMIT) {
      overallVerdict = VERDICTS.TIME_LIMIT;
      results.push({
        id: i + 1,
        input: tc.input,
        expectedOutput: tc.expectedOutput,
        actualOutput: 'Time Limit Exceeded',
        passed: false,
        runtime: execResult.timeMs,
        stderr: execResult.stderr,
      });
      break;
    }

    if (execResult.verdict === VERDICTS.RUNTIME_ERROR) {
      overallVerdict = VERDICTS.RUNTIME_ERROR;
      results.push({
        id: i + 1,
        input: tc.input,
        expectedOutput: tc.expectedOutput,
        actualOutput: execResult.stderr || 'Runtime Error',
        passed: false,
        runtime: execResult.timeMs,
        stderr: execResult.stderr,
      });
      break;
    }

    const actual = execResult.stdout ? execResult.stdout.trim() : '';
    const passed = compareOutputs(actual, tc.expectedOutput);

    if (!passed && overallVerdict === VERDICTS.ACCEPTED) {
      overallVerdict = VERDICTS.WRONG_ANSWER;
    }

    results.push({
      id: i + 1,
      input: tc.input,
      expectedOutput: tc.expectedOutput,
      actualOutput: actual,
      passed,
      runtime: execResult.timeMs,
      stdout: execResult.stdout,
      stderr: execResult.stderr,
    });
  }

  const passedCount = results.filter((r) => r.passed).length;

  return {
    mode: 'RUN',
    verdict: overallVerdict,
    status: overallVerdict,
    passed: overallVerdict === VERDICTS.ACCEPTED && passedCount === sampleCases.length,
    passedCount,
    totalCount: sampleCases.length,
    runtime: totalRuntime,
    testCases: results,
  };
}

/**
 * SUBMIT mode: Executes against both sample and hidden test cases.
 * STRICT SECURITY: Never leaks hidden test inputs or expected outputs to clients.
 */
async function executeSubmitMode({ question, language, wrappedCode, cpuTimeLimit }) {
  const allCases = testCaseRepository.getAllJudgingTestCases(question.id);
  const sampleResults = [];
  let passedCount = 0;
  let overallVerdict = VERDICTS.ACCEPTED;
  let totalRuntime = 0;
  let firstFailureMessage = null;

  for (let i = 0; i < allCases.length; i++) {
    const tc = allCases[i];
    const execResult = await executeInJudge0({
      sourceCode: wrappedCode,
      language,
      stdin: tc.input,
      cpuTimeLimit,
    });

    totalRuntime += execResult.timeMs || 0;

    // Stop early on compilation error
    if (execResult.verdict === VERDICTS.COMPILATION_ERROR) {
      return {
        mode: 'SUBMIT',
        id: `sub_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        verdict: VERDICTS.COMPILATION_ERROR,
        status: VERDICTS.COMPILATION_ERROR,
        passed: false,
        runtime: totalRuntime,
        createdAt: new Date().toISOString(),
        details: {
          passedCount: 0,
          totalCount: allCases.length,
          message: execResult.compileOutput || execResult.stderr || 'Compilation Error',
          sampleTestCases: [],
        },
      };
    }

    if (execResult.verdict === VERDICTS.TIME_LIMIT) {
      overallVerdict = VERDICTS.TIME_LIMIT;
      firstFailureMessage = 'Time limit exceeded on test case';
      break;
    }

    if (execResult.verdict === VERDICTS.RUNTIME_ERROR) {
      overallVerdict = VERDICTS.RUNTIME_ERROR;
      firstFailureMessage = execResult.stderr || 'Runtime error encountered during evaluation';
      break;
    }

    const actual = execResult.stdout ? execResult.stdout.trim() : '';
    const passed = compareOutputs(actual, tc.expectedOutput);

    if (passed) {
      passedCount++;
    } else {
      if (overallVerdict === VERDICTS.ACCEPTED) {
        overallVerdict = VERDICTS.WRONG_ANSWER;
        firstFailureMessage = tc.isHidden
          ? 'Failed on a hidden test case'
          : `Wrong answer on sample test case ${i + 1}`;
      }
    }

    // Only populate visible outputs for non-hidden sample test cases
    if (!tc.isHidden) {
      sampleResults.push({
        id: i + 1,
        input: tc.input,
        expectedOutput: tc.expectedOutput,
        actualOutput: actual,
        passed,
        runtime: execResult.timeMs,
      });
    }
  }

  const isAccepted = overallVerdict === VERDICTS.ACCEPTED && passedCount === allCases.length;

  return {
    mode: 'SUBMIT',
    id: `sub_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    verdict: isAccepted ? VERDICTS.ACCEPTED : overallVerdict,
    status: isAccepted ? VERDICTS.ACCEPTED : overallVerdict,
    passed: isAccepted,
    runtime: totalRuntime,
    createdAt: new Date().toISOString(),
    details: {
      passedCount,
      totalCount: allCases.length,
      sampleTestCases: sampleResults,
      failureMessage: isAccepted ? null : firstFailureMessage,
    },
  };
}

