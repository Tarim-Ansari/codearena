import { getDatabase } from '../db/connection.js';

export const testCaseRepository = {
  /**
   * Retrieves visible sample test cases for a question.
   *
   * @param {string} questionId
   * @param {import('better-sqlite3').Database} [db]
   * @returns {Array<{ id: string, input: string, expectedOutput: string, explanation: string|null }>}
   */
  getSampleTestCases(questionId, db = getDatabase()) {
    const rows = db
      .prepare(`
        SELECT id, input, expected_output, explanation
        FROM test_cases
        WHERE question_id = ? AND is_hidden = 0
        ORDER BY order_index ASC
      `)
      .all(questionId);

    return rows.map((r) => ({
      id: r.id,
      input: r.input,
      expectedOutput: r.expected_output,
      explanation: r.explanation,
    }));
  },

  /**
   * Retrieves all test cases for judging (both sample and hidden).
   * STRICT SECURITY: Only the judging engine may invoke this method.
   *
   * @param {string} questionId
   * @param {import('better-sqlite3').Database} [db]
   * @returns {Array<{ id: string, input: string, expectedOutput: string, isHidden: boolean, explanation: string|null }>}
   */
  getAllJudgingTestCases(questionId, db = getDatabase()) {
    const rows = db
      .prepare(`
        SELECT id, input, expected_output, is_hidden, explanation
        FROM test_cases
        WHERE question_id = ?
        ORDER BY is_hidden ASC, order_index ASC
      `)
      .all(questionId);

    return rows.map((r) => ({
      id: r.id,
      input: r.input,
      expectedOutput: r.expected_output,
      isHidden: r.is_hidden === 1,
      explanation: r.explanation,
    }));
  },
};

