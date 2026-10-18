import { app } from './app.js';
import { config } from './config.js';
import { getDatabase, closeDatabase } from './db/connection.js';
import { runMigrations } from './db/migrator.js';
import { seedDatabase } from './db/seed.js';

function startServer() {
  try {
    // 1. Initialize DB, run migrations, and seed foundation data
    console.log(`[Server] Connecting to SQLite database at ${config.dbPath}...`);
    const db = getDatabase();
    const migrationResults = runMigrations(db);
    const applied = migrationResults.filter((m) => m.status === 'applied');
    console.log(
      `[Server] Database ready. Migrations applied: ${applied.length}, skipped: ${
        migrationResults.length - applied.length
      }`
    );

    const seedResult = seedDatabase(db);
    console.log(`[Server] Seed verified. Questions loaded: ${seedResult.questionsCount}`);

    // 2. Start HTTP listener
    const server = app.listen(config.port, () => {
      console.log(`[Server] CodeArena backend listening on port ${config.port} (env: ${config.nodeEnv})`);
      console.log(`[Server] Health check available at http://localhost:${config.port}/api/health`);
    });

    // 3. Graceful shutdown handlers
    const shutdown = (signal) => {
      console.log(`\n[Server] Received ${signal}. Shutting down gracefully...`);
      server.close(() => {
        closeDatabase();
        console.log('[Server] Database closed and server terminated.');
        process.exit(0);
      });
    };

    process.on('SIGINT', () => shutdown('SIGINT'));
    process.on('SIGTERM', () => shutdown('SIGTERM'));

    return server;
  } catch (error) {
    console.error('[Server] Fatal startup error:', error);
    closeDatabase();
    process.exit(1);
  }
}

startServer();

