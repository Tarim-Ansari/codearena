/**
 * Supported language keys and their default Judge0 language IDs.
 * Can be overridden via environment variables for different Judge0 versions.
 */
export const LANGUAGE_IDS = {
  javascript: parseInt(process.env.JUDGE0_LANG_JS || '63', 10), // Node.js
  python: parseInt(process.env.JUDGE0_LANG_PYTHON || '71', 10),  // Python 3
};

export const SUPPORTED_LANGUAGES = Object.keys(LANGUAGE_IDS);

export const judge0Config = {
  baseUrl: process.env.JUDGE0_URL || 'http://localhost:2358',
  apiKey: process.env.JUDGE0_API_KEY || '',
  apiHost: process.env.JUDGE0_HOST || '',
  pollIntervalMs: parseInt(process.env.JUDGE0_POLL_INTERVAL_MS || '500', 10),
  pollTimeoutMs: parseInt(process.env.JUDGE0_POLL_TIMEOUT_MS || '10000', 10),
  maxSourceCodeBytes: 64 * 1024, // 64 KB limit
};

/**
 * Returns request headers for communicating with Judge0.
 * Automatically detects whether RapidAPI headers or standard Bearer headers are needed.
 */
export function getJudge0Headers() {
  const headers = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  };

  if (judge0Config.apiKey) {
    if (judge0Config.apiHost) {
      headers['X-RapidAPI-Key'] = judge0Config.apiKey;
      headers['X-RapidAPI-Host'] = judge0Config.apiHost;
    } else {
      headers['X-Auth-Token'] = judge0Config.apiKey;
    }
  }

  return headers;
}
