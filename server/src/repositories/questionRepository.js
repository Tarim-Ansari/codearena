import { getDatabase } from '../db/connection.js';

/**
 * Repository layer for Question entity data access.
 * Enforces separation between route controllers and SQL queries.
 */
export const questionRepository = {
  /**
   * Retrieves all questions, optionally filtered by difficulty.
   * Parameterized query avoids SQL injection.
   *
   * @param {{ difficulty?: string }} [filters]
   * @param {import('better-sqlite3').Database} [db]
   * @returns {Array<object>} Array of question summaries
   */
  getAllQuestions(filters = {}, db = getDatabase()) {
    const { difficulty } = filters;

    let query = `
      SELECT id, title, difficulty, topic, xp, time_limit_ms
      FROM questions
    `;
    const params = [];

    if (difficulty) {
      query += ` WHERE difficulty = ? COLLATE NOCASE`;
      params.push(difficulty.toUpperCase());
    }

    query += ` ORDER BY rowid ASC`;

    const rows = db.prepare(query).all(...params);

    return rows.map((row) => ({
      id: row.id,
      title: row.title,
      difficulty: row.difficulty,
      topic: row.topic,
      xp: row.xp,
      timeLimitMs: row.time_limit_ms,
    }));
  },

  /**
   * Retrieves a question by ID along with its sample test cases.
   * STRICT SECURITY: Never returns hidden test cases or internal judging data.
   *
   * @param {string} id
   * @param {import('better-sqlite3').Database} [db]
   * @returns {object|null} Full question object or null if not found
   */
  getQuestionById(id, db = getDatabase()) {
    if (!id || typeof id !== 'string') return null;

    const row = db
      .prepare(`
        SELECT id, title, difficulty, topic, xp, time_limit_ms, description,
               examples_json, constraints_json, starter_code_json, created_at, updated_at
        FROM questions
        WHERE id = ?
      `)
      .get(id);

    if (!row) return null;

    // Fetch ONLY visible sample test cases (is_hidden = 0)
    const sampleCases = db
      .prepare(`
        SELECT id, input, expected_output, explanation
        FROM test_cases
        WHERE question_id = ? AND is_hidden = 0
        ORDER BY order_index ASC
      `)
      .all(id)
      .map((tc, index) => ({
        id: index + 1,
        input: tc.input,
        expectedOutput: tc.expected_output,
        explanation: tc.explanation || undefined,
      }));

    let examples;
    let constraints;
    let starterCode;

    try {
      examples = JSON.parse(row.examples_json || '[]');
    } catch {
      examples = [];
    }

    try {
      constraints = JSON.parse(row.constraints_json || '[]');
    } catch {
      constraints = [];
    }

    try {
      starterCode = JSON.parse(row.starter_code_json || '{}');
    } catch {
      starterCode = {};
    }

    return {
      id: row.id,
      title: row.title,
      difficulty: row.difficulty,
      topic: row.topic,
      xp: row.xp,
      timeLimitMs: row.time_limit_ms,
      description: row.description,
      examples,
      constraints,
      starterCode,
      sampleTestCases: sampleCases,
    };
  },
};
