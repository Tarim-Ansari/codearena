-- Migration 003: Gamification, Submissions History, and Achievements

-- 1. Extend students table with gamification attributes
ALTER TABLE students ADD COLUMN level INTEGER NOT NULL DEFAULT 12;
ALTER TABLE students ADD COLUMN total_xp INTEGER NOT NULL DEFAULT 2450;
ALTER TABLE students ADD COLUMN gems INTEGER NOT NULL DEFAULT 128;
ALTER TABLE students ADD COLUMN hearts INTEGER NOT NULL DEFAULT 5;
ALTER TABLE students ADD COLUMN streak INTEGER NOT NULL DEFAULT 12;
ALTER TABLE students ADD COLUMN accuracy INTEGER NOT NULL DEFAULT 92;
ALTER TABLE students ADD COLUMN global_rank INTEGER NOT NULL DEFAULT 24;
ALTER TABLE students ADD COLUMN avatar TEXT NOT NULL DEFAULT 'warrior';
ALTER TABLE students ADD COLUMN handle TEXT NOT NULL DEFAULT 'DevNinja';
ALTER TABLE students ADD COLUMN problems_solved INTEGER NOT NULL DEFAULT 87;

-- 2. Submissions table: records every RUN and SUBMIT attempt
CREATE TABLE IF NOT EXISTS submissions (
  id TEXT PRIMARY KEY,
  student_id TEXT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  question_id TEXT NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
  language TEXT NOT NULL,
  source_code TEXT NOT NULL,
  mode TEXT NOT NULL CHECK(mode IN ('RUN', 'SUBMIT')),
  provider TEXT NOT NULL DEFAULT 'demo',
  verdict TEXT NOT NULL,
  passed INTEGER NOT NULL DEFAULT 0 CHECK(passed IN (0, 1)),
  passed_count INTEGER NOT NULL DEFAULT 0,
  total_count INTEGER NOT NULL DEFAULT 0,
  runtime_ms INTEGER NOT NULL DEFAULT 0,
  memory_kb INTEGER NOT NULL DEFAULT 0,
  xp_awarded INTEGER NOT NULL DEFAULT 0,
  is_simulated INTEGER NOT NULL DEFAULT 1 CHECK(is_simulated IN (0, 1)),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- 3. Student question progress tracking (anti-farming XP lock)
CREATE TABLE IF NOT EXISTS student_progress (
  student_id TEXT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  question_id TEXT NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
  is_solved INTEGER NOT NULL DEFAULT 0 CHECK(is_solved IN (0, 1)),
  solved_at TEXT,
  attempts_count INTEGER NOT NULL DEFAULT 0,
  best_runtime_ms INTEGER,
  PRIMARY KEY (student_id, question_id)
);

-- 4. Achievements catalog
CREATE TABLE IF NOT EXISTS achievements (
  id TEXT PRIMARY KEY,
  code TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  icon_type TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- 5. Student unlocked achievements
CREATE TABLE IF NOT EXISTS student_achievements (
  student_id TEXT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  achievement_id TEXT NOT NULL REFERENCES achievements(id) ON DELETE CASCADE,
  unlocked_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (student_id, achievement_id)
);

-- 6. Indexes for performance
CREATE INDEX IF NOT EXISTS idx_submissions_student_id ON submissions(student_id);
CREATE INDEX IF NOT EXISTS idx_submissions_question_id ON submissions(question_id);
CREATE INDEX IF NOT EXISTS idx_submissions_created_at ON submissions(created_at);
CREATE INDEX IF NOT EXISTS idx_student_progress_student ON student_progress(student_id);
CREATE INDEX IF NOT EXISTS idx_students_total_xp ON students(total_xp DESC);

