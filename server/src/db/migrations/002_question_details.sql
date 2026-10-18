-- Migration 002: Add examples, constraints, and testcase explanations
ALTER TABLE questions ADD COLUMN examples_json TEXT NOT NULL DEFAULT '[]';
ALTER TABLE questions ADD COLUMN constraints_json TEXT NOT NULL DEFAULT '[]';
ALTER TABLE test_cases ADD COLUMN explanation TEXT;

