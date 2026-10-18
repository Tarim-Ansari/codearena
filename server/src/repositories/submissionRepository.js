import { getDatabase } from '../db/connection.js';

export const submissionRepository = {
  /**
   * Persists a submission, computes anti-farming XP, and updates student progress.
   * Runs in a SQLite transaction for strict data integrity.
   */
  createSubmission({
    studentId = 'STU-2026-042',
    questionId,
    language,
    sourceCode,
    mode = 'RUN',
    provider = 'demo',
    verdict,
    passed = false,
    passedCount = 0,
    totalCount = 0,
    runtimeMs = 0,
    memoryKb = 0,
    isSimulated = 1,
  }, db = getDatabase()) {
    const submissionId = `sub_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    const passedInt = passed ? 1 : 0;
    const isSimulatedInt = isSimulated ? 1 : 0;

    let xpAwarded = 0;
    let isFirstSolve = false;

    const executeTx = db.transaction(() => {
      // 1. Check question XP
      const question = db
        .prepare('SELECT id, xp FROM questions WHERE id = ?')
        .get(questionId);
      const questionXp = question ? question.xp : 50;

      // 2. Check student progress
      const progress = db
        .prepare('SELECT is_solved, attempts_count FROM student_progress WHERE student_id = ? AND question_id = ?')
        .get(studentId, questionId);

      const isAccepted = verdict === 'ACCEPTED' || (mode === 'SUBMIT' && passed);

      if (mode === 'SUBMIT') {
        if (isAccepted) {
          if (!progress || progress.is_solved !== 1) {
            // First time solving this question!
            xpAwarded = questionXp;
            isFirstSolve = true;

            db.prepare(`
              INSERT INTO student_progress (student_id, question_id, is_solved, solved_at, attempts_count, best_runtime_ms)
              VALUES (?, ?, 1, datetime('now'), 1, ?)
              ON CONFLICT(student_id, question_id) DO UPDATE SET
                is_solved = 1,
                solved_at = datetime('now'),
                attempts_count = attempts_count + 1,
                best_runtime_ms = min(coalesce(best_runtime_ms, ?), ?)
            `).run(studentId, questionId, runtimeMs, runtimeMs, runtimeMs);

            // Increment student XP and recalculate problems solved
            db.prepare(`
              UPDATE students
              SET total_xp = total_xp + ?,
                  problems_solved = (
                    SELECT count(*) FROM student_progress WHERE student_id = ? AND is_solved = 1
                  ),
                  updated_at = datetime('now')
              WHERE id = ?
            `).run(xpAwarded, studentId, studentId);
          } else {
            // Already solved previously: Anti-farming policy awards 0 additional XP
            xpAwarded = 0;
            db.prepare(`
              UPDATE student_progress
              SET attempts_count = attempts_count + 1,
                  best_runtime_ms = min(coalesce(best_runtime_ms, ?), ?)
              WHERE student_id = ? AND question_id = ?
            `).run(runtimeMs, runtimeMs, studentId, questionId);
          }
        } else {
          // Failed SUBMIT attempt
          db.prepare(`
            INSERT INTO student_progress (student_id, question_id, is_solved, attempts_count)
            VALUES (?, ?, 0, 1)
            ON CONFLICT(student_id, question_id) DO UPDATE SET
              attempts_count = attempts_count + 1
          `).run(studentId, questionId);
        }
      }

      // 3. Record submission row
      db.prepare(`
        INSERT INTO submissions (
          id, student_id, question_id, language, source_code, mode, provider,
          verdict, passed, passed_count, total_count, runtime_ms, memory_kb,
          xp_awarded, is_simulated, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))
      `).run(
        submissionId,
        studentId,
        questionId,
        language,
        sourceCode,
        mode,
        provider,
        verdict,
        passedInt,
        passedCount,
        totalCount,
        runtimeMs,
        memoryKb,
        xpAwarded,
        isSimulatedInt
      );
    });

    executeTx();

    return {
      id: submissionId,
      studentId,
      questionId,
      mode,
      verdict,
      passed,
      passedCount,
      totalCount,
      runtimeMs,
      xpAwarded,
      isFirstSolve,
      createdAt: new Date().toISOString(),
    };
  },

  /**
   * Retrieves student submissions with question metadata.
   */
  getStudentSubmissions(studentId, limit = 20, db = getDatabase()) {
    const rows = db
      .prepare(`
        SELECT
          s.id, s.student_id, s.question_id, s.language, s.mode, s.provider,
          s.verdict, s.passed, s.passed_count, s.total_count, s.runtime_ms,
          s.xp_awarded, s.is_simulated, s.created_at,
          q.title as question_title, q.difficulty as question_difficulty
        FROM submissions s
        JOIN questions q ON q.id = s.question_id
        WHERE s.student_id = ?
        ORDER BY s.created_at DESC
        LIMIT ?
      `)
      .all(studentId, limit);

    return rows.map((r) => ({
      id: r.id,
      studentId: r.student_id,
      questionId: r.question_id,
      questionTitle: r.question_title,
      questionDifficulty: r.question_difficulty,
      language: r.language,
      mode: r.mode,
      provider: r.provider,
      verdict: r.verdict,
      passed: Boolean(r.passed),
      passedCount: r.passed_count,
      totalCount: r.total_count,
      runtimeMs: r.runtime_ms,
      xpAwarded: r.xp_awarded,
      isSimulated: Boolean(r.is_simulated),
      createdAt: r.created_at,
    }));
  },

  /**
   * Retrieves submissions for a specific question and student.
   */
  getQuestionSubmissions(studentId, questionId, limit = 10, db = getDatabase()) {
    const rows = db
      .prepare(`
        SELECT
          id, student_id, question_id, language, mode, provider,
          verdict, passed, passed_count, total_count, runtime_ms,
          xp_awarded, is_simulated, created_at
        FROM submissions
        WHERE student_id = ? AND question_id = ?
        ORDER BY created_at DESC
        LIMIT ?
      `)
      .all(studentId, questionId, limit);

    return rows.map((r) => ({
      id: r.id,
      studentId: r.student_id,
      questionId: r.question_id,
      language: r.language,
      mode: r.mode,
      provider: r.provider,
      verdict: r.verdict,
      passed: Boolean(r.passed),
      passedCount: r.passed_count,
      totalCount: r.total_count,
      runtimeMs: r.runtime_ms,
      xpAwarded: r.xp_awarded,
      isSimulated: Boolean(r.is_simulated),
      createdAt: r.created_at,
    }));
  },
};

