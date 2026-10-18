/**
 * Middleware handling unknown routes with a 404 Not Found JSON response.
 */
export function notFoundHandler(req, res) {
  res.status(404).json({
    error: 'Not Found',
    message: `Cannot ${req.method} ${req.originalUrl}`,
    status: 404,
  });
}

/**
 * Centralized Express error handler returning structured JSON responses.
 */
export function errorHandler(err, req, res, next) { // eslint-disable-line no-unused-vars
  const status = Number.isInteger(err.status || err.statusCode)
    ? err.status || err.statusCode
    : 500;

  const isProduction = process.env.NODE_ENV === 'production';

  const response = {
    error: err.name || 'InternalServerError',
    message: err.message || 'An unexpected error occurred',
    status,
  };

  if (!isProduction && err.stack) {
    response.stack = err.stack;
  }

  res.status(status).json(response);
}

