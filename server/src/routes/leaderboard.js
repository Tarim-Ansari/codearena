import { Router } from 'express';
import { gamificationRepository } from '../repositories/gamificationRepository.js';

export const leaderboardRouter = Router();

/**
 * GET /api/leaderboard
 * Query params: period = 'DAILY' | 'WEEKLY' | 'ALL_TIME'
 */
leaderboardRouter.get('/leaderboard', (req, res, next) => {
  try {
    const period = (req.query.period || 'ALL_TIME').toUpperCase();
    const validPeriods = ['DAILY', 'WEEKLY', 'ALL_TIME'];
    const selectedPeriod = validPeriods.includes(period) ? period : 'ALL_TIME';

    const rankings = gamificationRepository.getLeaderboard(selectedPeriod);
    return res.status(200).json(rankings);
  } catch (error) {
    return next(error);
  }
});

