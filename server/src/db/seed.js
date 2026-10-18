import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getDatabase } from './connection.js';
import { runMigrations } from './migrator.js';
import { QUESTIONS } from '../../../src/data/coding/questions.js';

const __filename = fileURLToPath(import.meta.url);

/**
 * Validates question object fields before insertion.
 */
function validateQuestion(q) {
  if (!q.id || typeof q.id !== 'string') throw new Error(`Invalid question id: ${q.id}`);
  if (!q.title || typeof q.title !== 'string') throw new Error(`Missing title for question ${q.id}`);
  if (!['EASY', 'MEDIUM', 'HARD'].includes(q.difficulty)) {
    throw new Error(`Invalid difficulty "${q.difficulty}" for question ${q.id}`);
  }
  if (!q.topic || typeof q.topic !== 'string') throw new Error(`Missing topic for question ${q.id}`);
  if (typeof q.xp !== 'number' || q.xp < 0) throw new Error(`Invalid XP for question ${q.id}`);
  if (!q.description || typeof q.description !== 'string') {
    throw new Error(`Missing description for question ${q.id}`);
  }
}

/**
 * Repeatable database seeder.
 * Populates questions, sample & hidden testcases, and a demo student.
 * Safe to execute multiple times without duplicating records or resetting user data.
 *
 * @param {import('better-sqlite3').Database} [db]
 * @returns {{ questionsCount: number, testCasesCount: number, studentCreated: boolean }}
 */
export function seedDatabase(db = getDatabase()) {
  // Ensure schema migrations are up to date
  runMigrations(db);

  const upsertQuestionStmt = db.prepare(`
    INSERT INTO questions (
      id, title, difficulty, topic, xp, time_limit_ms, description,
      examples_json, constraints_json, starter_code_json
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(id) DO UPDATE SET
      title = excluded.title,
      difficulty = excluded.difficulty,
      topic = excluded.topic,
      xp = excluded.xp,
      time_limit_ms = excluded.time_limit_ms,
      description = excluded.description,
      examples_json = excluded.examples_json,
      constraints_json = excluded.constraints_json,
      starter_code_json = excluded.starter_code_json,
      updated_at = datetime('now')
  `);

  const upsertTestCaseStmt = db.prepare(`
    INSERT INTO test_cases (
      id, question_id, input, expected_output, is_hidden, order_index, explanation
    ) VALUES (?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(id) DO UPDATE SET
      input = excluded.input,
      expected_output = excluded.expected_output,
      is_hidden = excluded.is_hidden,
      order_index = excluded.order_index,
      explanation = excluded.explanation
  `);

  const insertStudentStmt = db.prepare(`
    INSERT INTO students (
      id, name, roll_number, email, handle, level, total_xp, gems,
      hearts, streak, accuracy, global_rank, problems_solved, avatar
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(id) DO NOTHING
  `);

  const upsertAchievementStmt = db.prepare(`
    INSERT INTO achievements (id, code, title, description, icon_type)
    VALUES (?, ?, ?, ?, ?)
    ON CONFLICT(id) DO UPDATE SET
      code = excluded.code,
      title = excluded.title,
      description = excluded.description,
      icon_type = excluded.icon_type
  `);

  const unlockAchievementStmt = db.prepare(`
    INSERT INTO student_achievements (student_id, achievement_id, unlocked_at)
    VALUES (?, ?, datetime('now'))
    ON CONFLICT(student_id, achievement_id) DO NOTHING
  `);

  const upsertProgressStmt = db.prepare(`
    INSERT INTO student_progress (student_id, question_id, is_solved, solved_at, attempts_count, best_runtime_ms)
    VALUES (?, ?, ?, ?, ?, ?)
    ON CONFLICT(student_id, question_id) DO UPDATE SET
      is_solved = excluded.is_solved,
      solved_at = excluded.solved_at,
      attempts_count = excluded.attempts_count,
      best_runtime_ms = excluded.best_runtime_ms
  `);

  const insertSubmissionStmt = db.prepare(`
    INSERT INTO submissions (
      id, student_id, question_id, language, source_code, mode, provider,
      verdict, passed, passed_count, total_count, runtime_ms, xp_awarded, is_simulated, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(id) DO NOTHING
  `);

  let questionsCount = 0;
  let testCasesCount = 0;
  let studentCreated = false;

  // Run all seed insertions inside a single transaction
  const seedTransaction = db.transaction(() => {
    // 1. Seed Questions & Testcases
    for (const q of QUESTIONS) {
      validateQuestion(q);

      upsertQuestionStmt.run(
        q.id,
        q.title,
        q.difficulty,
        q.topic,
        q.xp,
        q.timeLimitMs || 2000,
        q.description,
        JSON.stringify(q.examples || []),
        JSON.stringify(q.constraints || []),
        JSON.stringify(q.starterCode || {})
      );
      questionsCount++;

      // Seed sample test cases (is_hidden = 0)
      if (Array.isArray(q.sampleTestCases)) {
        q.sampleTestCases.forEach((tc, idx) => {
          const tcId = `${q.id}_sample_${tc.id || idx + 1}`;
          upsertTestCaseStmt.run(
            tcId,
            q.id,
            tc.input,
            tc.expectedOutput,
            0,
            idx,
            tc.explanation || null
          );
          testCasesCount++;
        });
      }

      // Seed hidden test cases (is_hidden = 1)
      if (Array.isArray(q.hiddenTestCases)) {
        q.hiddenTestCases.forEach((tc, idx) => {
          const tcId = `${q.id}_hidden_${tc.id || idx + 1}`;
          upsertTestCaseStmt.run(
            tcId,
            q.id,
            tc.input,
            tc.expectedOutput,
            1,
            idx + 100,
            null
          );
          testCasesCount++;
        });
      }
    }

    // 2. Seed Explicit Demo Students (Matches Kiosk, Dashboard, and Leaderboard UI reference)
    const demoStudents = [
      {
        id: 'STU-2026-042',
        name: 'Demo Student (Kiosk)',
        rollNumber: '2026-CS-042',
        email: 'devninja@codearena.local',
        handle: 'DevNinja',
        level: 12,
        totalXp: 2450,
        gems: 128,
        hearts: 5,
        streak: 12,
        accuracy: 92,
        globalRank: 24,
        problemsSolved: 87,
        avatar: 'hero',
      },
      {
        id: 'STU-LEAD-001',
        name: 'CodeMaster 09',
        rollNumber: '2024-CS-001',
        email: 'codemaster@codearena.local',
        handle: 'CodeMaster_09',
        level: 25,
        totalXp: 9820,
        gems: 550,
        hearts: 5,
        streak: 45,
        accuracy: 96,
        globalRank: 1,
        problemsSolved: 132,
        avatar: 'wizard',
      },
      {
        id: 'STU-LEAD-002',
        name: 'Syntax Samurai',
        rollNumber: '2024-CS-012',
        email: 'samurai@codearena.local',
        handle: 'syntax_samurai',
        level: 22,
        totalXp: 8750,
        gems: 420,
        hearts: 5,
        streak: 30,
        accuracy: 94,
        globalRank: 2,
        problemsSolved: 118,
        avatar: 'samurai',
      },
      {
        id: 'STU-LEAD-003',
        name: 'Bug Hunter',
        rollNumber: '2024-CS-033',
        email: 'bughunter@codearena.local',
        handle: 'bug_hunter',
        level: 19,
        totalXp: 7650,
        gems: 310,
        hearts: 5,
        streak: 21,
        accuracy: 91,
        globalRank: 3,
        problemsSolved: 101,
        avatar: 'hunter',
      },
      {
        id: 'STU-LEAD-025',
        name: 'Loop Wizard',
        rollNumber: '2025-CS-088',
        email: 'loopwizard@codearena.local',
        handle: 'loop_wizard',
        level: 11,
        totalXp: 2300,
        gems: 110,
        hearts: 5,
        streak: 9,
        accuracy: 88,
        globalRank: 25,
        problemsSolved: 81,
        avatar: 'mage',
      },
    ];

    for (const s of demoStudents) {
      const res = insertStudentStmt.run(
        s.id,
        s.name,
        s.rollNumber,
        s.email,
        s.handle,
        s.level,
        s.totalXp,
        s.gems,
        s.hearts,
        s.streak,
        s.accuracy,
        s.globalRank,
        s.problemsSolved,
        s.avatar
      );
      if (s.id === 'STU-2026-042') {
        studentCreated = res.changes > 0;
      }
    }

    // 3. Seed Achievements
    const achievements = [
      { id: 'ACH-1', code: 'FIRST_BLOOD', title: 'First Blood', description: 'Solve your first problem in CodeArena', icon: 'shield' },
      { id: 'ACH-2', code: 'STREAK_WARRIOR', title: 'Streak Warrior', description: 'Maintain a continuous 7-day practice streak', icon: 'scroll' },
      { id: 'ACH-3', code: 'SPEED_DEMON', title: 'Speed Demon', description: 'Submit an accepted solution in under 5 minutes', icon: 'swords' },
      { id: 'ACH-4', code: 'ARRAY_MASTER', title: 'Array Master', description: 'Complete array adventure challenge', icon: 'badge' },
    ];

    for (const ach of achievements) {
      upsertAchievementStmt.run(ach.id, ach.code, ach.title, ach.description, ach.icon);
      unlockAchievementStmt.run('STU-2026-042', ach.id);
    }

    // 4. Seed DevNinja Initial Progress & Recent Activity
    upsertProgressStmt.run('STU-2026-042', 'two-sum', 1, new Date(Date.now() - 7200000).toISOString(), 2, 38);
    upsertProgressStmt.run('STU-2026-042', 'reverse-string', 1, new Date(Date.now() - 86400000).toISOString(), 1, 24);

    insertSubmissionStmt.run(
      'sub_seed_demo_1',
      'STU-2026-042',
      'two-sum',
      'javascript',
      'function twoSum(nums, target) { return [0, 1]; }',
      'SUBMIT',
      'demo',
      'ACCEPTED',
      1,
      4,
      4,
      38,
      50,
      1,
      new Date(Date.now() - 7200000).toISOString()
    );

    insertSubmissionStmt.run(
      'sub_seed_demo_2',
      'STU-2026-042',
      'reverse-string',
      'javascript',
      'function reverseString(s) { return s.reverse(); }',
      'SUBMIT',
      'demo',
      'ACCEPTED',
      1,
      3,
      3,
      24,
      50,
      1,
      new Date(Date.now() - 86400000).toISOString()
    );
  });

  seedTransaction();

  return { questionsCount, testCasesCount, studentCreated };
}

// Support CLI execution: `node src/db/seed.js`
if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename)) {
  try {
    const db = getDatabase();
    console.log('[Seeder] Starting database seed...');
    const result = seedDatabase(db);
    console.log(`[Seeder] Seed complete!`);
    console.log(`  - Questions seeded: ${result.questionsCount}`);
    console.log(`  - Testcases seeded: ${result.testCasesCount}`);
    console.log(`  - Demo student created: ${result.studentCreated ? 'yes' : 'already exists (preserved)'}`);
  } catch (err) {
    console.error('[Seeder] Seed failed:', err);
    process.exit(1);
  }
}

