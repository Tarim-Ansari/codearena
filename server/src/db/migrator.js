import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getDatabase } from './connection.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const defaultMigrationsDir = path.join(__dirname, 'migrations');

/**
 * Initializes the schema_migrations tracking table if it does not exist.
 *
 * @param {import('better-sqlite3').Database} db
 */
export function ensureMigrationTable(db) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE,
      applied_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);
}

/**
 * Runs pending migrations against the target database.
 * Each migration file is executed inside an atomic transaction.
 *
 * @param {import('better-sqlite3').Database} [db]
 * @param {string} [migrationsDir]
 * @returns {Array<{ name: string, status: 'applied' | 'skipped' }>}
 */
export function runMigrations(db = getDatabase(), migrationsDir = defaultMigrationsDir) {
  ensureMigrationTable(db);

  if (!fs.existsSync(migrationsDir)) {
    return [];
  }

  const files = fs
    .readdirSync(migrationsDir)
    .filter((file) => file.endsWith('.sql'))
    .sort();

  const isAppliedStmt = db.prepare('SELECT 1 FROM schema_migrations WHERE name = ?');
  const recordMigrationStmt = db.prepare('INSERT INTO schema_migrations (name) VALUES (?)');

  const results = [];

  for (const file of files) {
    const alreadyApplied = isAppliedStmt.get(file);

    if (alreadyApplied) {
      results.push({ name: file, status: 'skipped' });
      continue;
    }

    const filePath = path.join(migrationsDir, file);
    const sql = fs.readFileSync(filePath, 'utf8');

    // Run migration file inside a transaction for atomicity
    const applyTransaction = db.transaction(() => {
      db.exec(sql);
      recordMigrationStmt.run(file);
    });

    applyTransaction();
    results.push({ name: file, status: 'applied' });
  }

  return results;
}

// Support running directly via CLI (e.g. `node src/db/migrator.js`)
if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename)) {
  try {
    const db = getDatabase();
    console.log('[Migrator] Running database migrations...');
    const results = runMigrations(db);
    const applied = results.filter((r) => r.status === 'applied');
    console.log(`[Migrator] Complete. Applied: ${applied.length}, Skipped: ${results.length - applied.length}`);
    for (const r of results) {
      console.log(`  - ${r.name}: ${r.status}`);
    }
  } catch (err) {
    console.error('[Migrator] Migration failed:', err);
    process.exit(1);
  }
}

