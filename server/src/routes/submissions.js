import { Router } from 'express';
import {
  processSubmission,
  ValidationError,
  NotFoundError,
} from '../services/submissionService.js';
import { submissionRepository } from '../repositories/submissionRepository.js';

export const submissionsRouter = Router();

// In-memory request timestamp tracker for IP-based basic rate limiting (max 10 requests per 10 seconds)
const clientRequestMap = new Map();
const RATE_LIMIT_WINDOW_MS = 10000;
const MAX_REQUESTS_PER_WINDOW = 10;

function checkRateLimit(ip) {
  const now = Date.now();
  const timestamps = clientRequestMap.get(ip) || [];
  const recent = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);

  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    return false;
  }

  recent.push(now);
  clientRequestMap.set(ip, recent);
  return true;
}

/**
 * GET /api/submissions
 * Retrieves submission history for a student or question.
 */
submissionsRouter.get('/submissions', (req, res) => {
  const studentId = req.query.studentId || 'STU-2026-042';
  const questionId = req.query.questionId;
  const limit = Math.min(50, Math.max(1, parseInt(req.query.limit || '20', 10)));

  if (questionId) {
    const history = submissionRepository.getQuestionSubmissions(studentId, questionId, limit);
    return res.status(200).json(history);
  }

  const history = submissionRepository.getStudentSubmissions(studentId, limit);
  return res.status(200).json(history);
});

/**
 * POST /api/submissions
 * Executes code in either RUN or SUBMIT mode.
 */
submissionsRouter.post('/submissions', async (req, res, next) => {
  try {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (!checkRateLimit(clientIp)) {
      return res.status(429).json({
        error: 'Too Many Requests',
        message: 'Rate limit exceeded. Please wait a few seconds before submitting again.',
        status: 429,
      });
    }

    const { questionId, language, sourceCode, code, mode = 'RUN', studentId = 'STU-2026-042' } = req.body || {};

    const result = await processSubmission({
      questionId,
      language,
      sourceCode: sourceCode || code,
      mode,
      studentId,
    });

    return res.status(200).json(result);
  } catch (error) {
    if (error instanceof ValidationError) {
      return res.status(400).json({
        error: 'Bad Request',
        message: error.message,
        status: 400,
      });
    }

    if (error instanceof NotFoundError) {
      return res.status(404).json({
        error: 'Not Found',
        message: error.message,
        status: 404,
      });
    }

    if (
      error.message?.includes('Judge0 service unavailable') ||
      error.message?.includes('rate limit') ||
      error.message?.includes('timed out')
    ) {
      return res.status(503).json({
        error: 'Service Unavailable',
        message: error.message,
        status: 503,
      });
    }

    return next(error);
  }
});

/**
 * POST /api/submissions/run
 * Backward compatibility alias for RUN mode.
 */
submissionsRouter.post('/submissions/run', async (req, res, next) => {
  try {
    const { questionId, language, sourceCode, code } = req.body || {};
    const result = await processSubmission({
      questionId,
      language,
      sourceCode: sourceCode || code,
      mode: 'RUN',
    });
    return res.status(200).json(result);
  } catch (error) {
    if (error instanceof ValidationError) {
      return res.status(400).json({ error: 'Bad Request', message: error.message, status: 400 });
    }
    if (error instanceof NotFoundError) {
      return res.status(404).json({ error: 'Not Found', message: error.message, status: 404 });
    }
    if (error.message?.includes('Judge0 service unavailable')) {
      return res.status(503).json({ error: 'Service Unavailable', message: error.message, status: 503 });
    }
    return next(error);
  }
});

