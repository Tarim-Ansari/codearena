import { getDatabase } from '../db/connection.js';

/**
 * Repository layer for Student entity data access.
 */
export const studentRepository = {
  /**
   * Retrieves a student by ID.
   * Exposes only public/safe profile attributes.
   *
   * @param {string} id
   * @param {import('better-sqlite3').Database} [db]
   * @returns {{ id: string, name: string, rollNumber: string } | null}
   */
  getStudentById(id, db = getDatabase()) {
    if (!id || typeof id !== 'string') return null;

    const row = db
      .prepare(`
        SELECT id, name, roll_number
        FROM students
        WHERE id = ?
      `)
      .get(id);

    if (!row) return null;

    return {
      id: row.id,
      name: row.name,
      rollNumber: row.roll_number,
    };
  },
};

