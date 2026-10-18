import fs from 'node:fs';
import path from 'node:path';
import Database from 'better-sqlite3';
import { config } from '../config.js';

let defaultDatabaseInstance = null;

/**
 * Creates and configures a better-sqlite3 database connection.
 * Ensures parent directory exists and configures necessary pragmas:
 * - PRAGMA foreign_keys = ON (enforce foreign keys)
 * - PRAGMA journal_mode = WAL (Write-Ahead Logging for concurrency)
 * - PRAGMA busy_timeout = 5000 (wait before throwing SQLITE_BUSY)
 *
 * @param {string} [customPath] - Path to SQLite database file or ':memory:'
 * @param {object} [options] - better-sqlite3 options
 * @returns {Database.Database} Configured database connection
 */
export function createDatabaseConnection(customPath = config.dbPath, options = {}) {
  // If not in-memory, ensure parent directory exists
  if (customPath !== ':memory:') {
    const parentDir = path.dirname(customPath);
    if (!fs.existsSync(parentDir)) {
      fs.mkdirSync(parentDir, { recursive: true });
    }
  }

  const db = new Database(customPath, options);

  // Configure SQLite PRAGMAs
  db.pragma('foreign_keys = ON');
  db.pragma('busy_timeout = 5000');

  // WAL mode is not applicable to in-memory databases
  if (customPath !== ':memory:') {
    db.pragma('journal_mode = WAL');
    db.pragma('synchronous = NORMAL');
  }

  // Verify foreign keys pragma enforcement
  const foreignKeysResult = db.pragma('foreign_keys', { simple: true });
  if (foreignKeysResult !== 1) {
    db.close();
    throw new Error('Failed to enable SQLite foreign_keys pragma');
  }

  defaultDatabaseInstance = db;

  return db;
}

/**
 * Returns the default singleton database connection for the application.
 */
export function getDatabase() {
  if (!defaultDatabaseInstance || !defaultDatabaseInstance.open) {
    defaultDatabaseInstance = createDatabaseConnection();
  }
  return defaultDatabaseInstance;
}

/**
 * Closes the default database connection if open.
 */
export function closeDatabase() {
  if (defaultDatabaseInstance && defaultDatabaseInstance.open) {
    defaultDatabaseInstance.close();
    defaultDatabaseInstance = null;
  }
}

/**
 * Verifies database connectivity and returns diagnostic information.
 * Uses parameterized queries.
 *
 * @param {Database.Database} [db]
 * @returns {{ connected: boolean, foreignKeys: boolean, journalMode: string, path: string }}
 */
export function checkDatabaseHealth(db = getDatabase()) {
  if (!db || !db.open) {
    return {
      connected: false,
      foreignKeys: false,
      journalMode: 'unknown',
      path: config.dbPath,
    };
  }

  const pingResult = db.prepare('SELECT 1 AS alive').get();
  const foreignKeys = db.pragma('foreign_keys', { simple: true }) === 1;
  const journalMode = db.pragma('journal_mode', { simple: true });

  return {
    connected: pingResult?.alive === 1,
    foreignKeys,
    journalMode: String(journalMode),
    path: db.name,
  };
}

