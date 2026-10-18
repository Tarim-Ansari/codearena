import {
  judge0Config,
  getJudge0Headers,
  LANGUAGE_IDS,
} from './judge0Config.js';
import {
  normalizeJudge0Status,
  isNonTerminalStatus,
  VERDICTS,
} from './verdictNormalizer.js';

let customFetch = null;

/**
 * Allows overriding global fetch for mock testing.
 * @param {typeof fetch|null} fn
 */
export function setJudge0Fetch(fn) {
  customFetch = fn;
}

export function isJudge0Mocked() {
  return customFetch !== null;
}

function getFetch() {
  return customFetch || globalThis.fetch;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Submits source code to Judge0 and polls asynchronously until terminal verdict or timeout.
 *
 * @param {object} params
 * @param {string} params.sourceCode - Executable source code
 * @param {string} params.language - 'javascript' | 'python'
 * @param {string} [params.stdin] - Standard input for testcase
 * @param {number} [params.cpuTimeLimit] - Max CPU time in seconds
 * @returns {Promise<object>} Execution result
 */
export async function executeInJudge0({
  sourceCode,
  language,
  stdin = '',
  cpuTimeLimit = 2,
}) {
  const languageId = LANGUAGE_IDS[language];
  if (!languageId) {
    throw new Error(`Unsupported Judge0 language "${language}"`);
  }

  const activeFetch = getFetch();
  const headers = getJudge0Headers();
  const submitUrl = `${judge0Config.baseUrl.replace(/\/+$/, '')}/submissions?base64_encoded=false&wait=false`;

  const payload = {
    source_code: sourceCode,
    language_id: languageId,
    stdin: stdin || '',
    cpu_time_limit: Math.min(10, Math.max(1, cpuTimeLimit)),
  };

  let token;

  // 1. Submit code to Judge0
  try {
    const submitRes = await activeFetch(submitUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
    });

    if (submitRes.status === 429) {
      throw new Error('Judge0 rate limit exceeded. Please wait a moment before retrying.');
    }

    if (!submitRes.ok) {
      const errorText = await submitRes.text().catch(() => '');
      throw new Error(
        `Judge0 submission failed with HTTP ${submitRes.status}: ${errorText || submitRes.statusText}`
      );
    }

    const data = await submitRes.json();
    token = data?.token;

    if (!token) {
      throw new Error('Judge0 returned a malformed response: missing token');
    }
  } catch (err) {
    if (err.name === 'TypeError' || err.code === 'ECONNREFUSED' || err.code === 'ENOTFOUND') {
      throw new Error(`Judge0 service unavailable at ${judge0Config.baseUrl}. Is the service running?`, {
        cause: err,
      });
    }
    throw err;
  }

  // 2. Poll until terminal verdict or timeout
  const pollUrl = `${judge0Config.baseUrl.replace(/\/+$/, '')}/submissions/${token}?base64_encoded=false`;
  const startTime = Date.now();

  while (Date.now() - startTime < judge0Config.pollTimeoutMs) {
    await sleep(judge0Config.pollIntervalMs);

    let pollRes;
    try {
      pollRes = await activeFetch(pollUrl, {
        method: 'GET',
        headers,
      });
    } catch (pollErr) {
      throw new Error(`Failed to poll Judge0 token "${token}": ${pollErr.message}`, {
        cause: pollErr,
      });
    }

    if (pollRes.status === 429) {
      throw new Error('Judge0 rate limit reached while polling status.');
    }

    if (!pollRes.ok) {
      throw new Error(`Judge0 poll returned HTTP ${pollRes.status}`);
    }

    const submission = await pollRes.json();
    const status = submission?.status;

    if (!status || typeof status.id !== 'number') {
      throw new Error('Malformed Judge0 status payload received');
    }

    // Still in queue or processing -> continue polling
    if (isNonTerminalStatus(status.id)) {
      continue;
    }

    // Terminal status reached!
    const verdict = normalizeJudge0Status(status.id);
    const timeMs = Math.round(parseFloat(submission.time || '0') * 1000);
    const memoryKb = submission.memory || 0;

    return {
      verdict,
      judge0StatusId: status.id,
      judge0Description: status.description || verdict,
      stdout: submission.stdout || '',
      stderr: submission.stderr || '',
      compileOutput: submission.compile_output || '',
      message: submission.message || '',
      timeMs,
      memoryKb,
    };
  }

  // Polling exceeded deadline
  return {
    verdict: VERDICTS.TIME_LIMIT,
    judge0StatusId: 5,
    judge0Description: 'Polling Deadline Exceeded',
    stdout: '',
    stderr: `Judge0 execution timed out after ${judge0Config.pollTimeoutMs}ms`,
    compileOutput: '',
    message: 'Execution timeout',
    timeMs: judge0Config.pollTimeoutMs,
    memoryKb: 0,
  };
}
