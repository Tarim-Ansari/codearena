import { Router } from 'express';
import { questionRepository } from '../repositories/questionRepository.js';

export const questionsRouter = Router();

const ALLOWED_DIFFICULTIES = ['EASY', 'MEDIUM', 'HARD'];

/**
 * GET /api/questions
 * Returns list of questions, optionally filtered by ?difficulty=EASY|MEDIUM|HARD.
 */
questionsRouter.get('/questions', (req, res, next) => {
  try {
    const { difficulty } = req.query;

    if (difficulty !== undefined) {
      if (
        typeof difficulty !== 'string' ||
        !ALLOWED_DIFFICULTIES.includes(difficulty.toUpperCase())
      ) {
        return res.status(400).json({
          error: 'Bad Request',
          message: `Invalid difficulty parameter "${difficulty}". Allowed values: ${ALLOWED_DIFFICULTIES.join(', ')}`,
          status: 400,
        });
      }
    }

    const questions = questionRepository.getAllQuestions({
      difficulty: typeof difficulty === 'string' ? difficulty.toUpperCase() : undefined,
    });

    return res.status(200).json(questions);
  } catch (error) {
    return next(error);
  }
});

/**
 * GET /api/questions/:id
 * Returns question details with sample test cases.
 * Hidden test cases are never returned to clients.
 */
questionsRouter.get('/questions/:id', (req, res, next) => {
  try {
    const { id } = req.params;

    if (!id || typeof id !== 'string') {
      return res.status(400).json({
        error: 'Bad Request',
        message: 'Question ID parameter is required',
        status: 400,
      });
    }

    const question = questionRepository.getQuestionById(id);

    if (!question) {
      return res.status(404).json({
        error: 'Not Found',
        message: `Question with id "${id}" not found`,
        status: 404,
      });
    }

    return res.status(200).json(question);
  } catch (error) {
    return next(error);
  }
});

