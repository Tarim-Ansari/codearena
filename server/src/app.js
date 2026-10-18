import express from 'express';
import { healthRouter } from './routes/health.js';
import { questionsRouter } from './routes/questions.js';
import { studentsRouter } from './routes/students.js';
import { submissionsRouter } from './routes/submissions.js';
import { leaderboardRouter } from './routes/leaderboard.js';
import { adminRouter } from './routes/admin.js';
import { notFoundHandler, errorHandler } from './middleware/errorHandler.js';

/**
 * Creates and configures the Express application.
 *
 * @returns {express.Express}
 */
export function createApp() {
  const app = express();

  // Basic security and parsing middleware
  app.disable('x-powered-by');
  app.use(express.json());

  // Mount API routes
  app.use('/api', healthRouter);
  app.use('/api', questionsRouter);
  app.use('/api', studentsRouter);
  app.use('/api', submissionsRouter);
  app.use('/api', leaderboardRouter);
  app.use('/api', adminRouter);

  // 404 handler for unknown routes
  app.use(notFoundHandler);

  // Centralized error handler
  app.use(errorHandler);

  return app;
}

export const app = createApp();

