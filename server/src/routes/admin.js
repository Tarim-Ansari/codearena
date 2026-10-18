import { Router } from 'express';
import { gamificationRepository } from '../repositories/gamificationRepository.js';

export const adminRouter = Router();

/**
 * GET /api/admin/metrics
 * System metrics for the Admin Dashboard
 */
adminRouter.get('/admin/metrics', (req, res, next) => {
  try {
    const metrics = gamificationRepository.getAdminMetrics();
    return res.status(200).json(metrics);
  } catch (error) {
    return next(error);
  }
});

