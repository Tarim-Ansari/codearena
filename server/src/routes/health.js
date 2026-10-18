import { Router } from 'express';
import { checkDatabaseHealth } from '../db/connection.js';

export const healthRouter = Router();

/**
 * GET /api/health
 * Verifies database connectivity and returns system health status.
 */
healthRouter.get('/health', (req, res, next) => {
  try {
    const dbHealth = checkDatabaseHealth();

    const isHealthy = dbHealth.connected;
    const statusCode = isHealthy ? 200 : 503;

    return res.status(statusCode).json({
      status: isHealthy ? 'ok' : 'degraded',
      timestamp: new Date().toISOString(),
      service: 'codearena-backend',
      database: {
        connected: dbHealth.connected,
        foreignKeys: dbHealth.foreignKeys,
        journalMode: dbHealth.journalMode,
      },
    });
  } catch (error) {
    return next(error);
  }
});

