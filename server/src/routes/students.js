import { Router } from 'express';
import { studentRepository } from '../repositories/studentRepository.js';

export const studentsRouter = Router();

/**
 * GET /api/students/:id
 * Read-only student lookup.
 */
studentsRouter.get('/students/:id', (req, res, next) => {
  try {
    const { id } = req.params;

    if (!id || typeof id !== 'string') {
      return res.status(400).json({
        error: 'Bad Request',
        message: 'Student ID parameter is required',
        status: 400,
      });
    }

    const student = studentRepository.getStudentById(id);

    if (!student) {
      return res.status(404).json({
        error: 'Not Found',
        message: `Student with id "${id}" not found`,
        status: 404,
      });
    }

    return res.status(200).json(student);
  } catch (error) {
    return next(error);
  }
});

/**
 * GET /api/students/:id/stats
 * Full gamified profile: XP, level, streak, rank, accuracy, achievements, recent submissions.
 */
studentsRouter.get('/students/:id/stats', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { gamificationRepository } = await import('../repositories/gamificationRepository.js');
    const profile = gamificationRepository.getStudentProfile(id);

    if (!profile) {
      return res.status(404).json({
        error: 'Not Found',
        message: `Student with id "${id}" not found`,
        status: 404,
      });
    }

    return res.status(200).json(profile);
  } catch (error) {
    return next(error);
  }
});

