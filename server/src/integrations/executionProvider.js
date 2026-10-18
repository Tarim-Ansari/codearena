import { demoProvider } from './demo/demoProvider.js';
import { isJudge0Mocked } from './judge0/judge0Client.js';

/**
 * Determines which code execution provider is active.
 *
 * Rules:
 * 1. If process.env.EXECUTION_MODE === 'judge0', use Judge0.
 * 2. If judge0Client has a mocked fetch installed (unit tests), use Judge0.
 * 3. Otherwise, use demoProvider (100% local, safe deterministic execution, no Docker needed).
 */
export function getActiveProviderName() {
  const configured = (process.env.EXECUTION_MODE || '').toLowerCase();
  if (configured === 'judge0') {
    return 'judge0';
  }
  if (isJudge0Mocked()) {
    return 'judge0';
  }
  return 'demo';
}

export function isDemoMode() {
  return getActiveProviderName() === 'demo';
}

export { demoProvider };

