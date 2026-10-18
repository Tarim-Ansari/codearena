/**
 * Normalized CodeArena verdict types.
 */
export const VERDICTS = {
  ACCEPTED: 'ACCEPTED',
  WRONG_ANSWER: 'WRONG_ANSWER',
  TIME_LIMIT: 'TIME_LIMIT',
  COMPILATION_ERROR: 'COMPILATION_ERROR',
  RUNTIME_ERROR: 'RUNTIME_ERROR',
  EXECUTION_ERROR: 'EXECUTION_ERROR',
};

/**
 * Normalizes Judge0 terminal status into a standard CodeArena verdict.
 *
 * @param {number} statusId - Judge0 status_id (1-14)
 * @returns {string} One of VERDICTS
 */
export function normalizeJudge0Status(statusId) {
  switch (statusId) {
    case 3:
      return VERDICTS.ACCEPTED;
    case 4:
      return VERDICTS.WRONG_ANSWER;
    case 5:
      return VERDICTS.TIME_LIMIT;
    case 6:
      return VERDICTS.COMPILATION_ERROR;
    case 7:
    case 8:
    case 9:
    case 10:
    case 11:
    case 12:
      return VERDICTS.RUNTIME_ERROR;
    default:
      return VERDICTS.EXECUTION_ERROR;
  }
}

/**
 * Checks if a Judge0 status indicates the submission is still running/queued.
 *
 * @param {number} statusId
 * @returns {boolean} True if non-terminal (In Queue or Processing)
 */
export function isNonTerminalStatus(statusId) {
  return statusId === 1 || statusId === 2; // 1: In Queue, 2: Processing
}

/**
 * Normalizes program stdout and expected output for deterministic comparison.
 * - Trims leading and trailing whitespace
 * - Standardizes CRLF to LF
 * - Handles JSON strings (e.g. `"[0, 1]"` vs `"[0,1]"` or `"true"` vs `true`)
 *
 * @param {string|null} actual
 * @param {string|null} expected
 * @returns {boolean} True if outputs match
 */
export function compareOutputs(actual, expected) {
  if (actual === null || actual === undefined) return false;
  if (expected === null || expected === undefined) return false;

  const cleanActual = String(actual).replace(/\r\n/g, '\n').trim();
  const cleanExpected = String(expected).replace(/\r\n/g, '\n').trim();

  // Direct string equality
  if (cleanActual === cleanExpected) return true;

  // Whitespace-agnostic JSON comparison
  try {
    const parsedActual = JSON.parse(cleanActual);
    const parsedExpected = JSON.parse(cleanExpected);
    return JSON.stringify(parsedActual) === JSON.stringify(parsedExpected);
  } catch {
    // If not JSON, compare normalized line by line
    return cleanActual === cleanExpected;
  }
}

