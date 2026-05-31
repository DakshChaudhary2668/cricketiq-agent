/**
 * ──────────────────────────────────────────────
 * Error Handler Middleware
 * ──────────────────────────────────────────────
 * Centralized error handling for the Express app.
 *
 * - AppError: Custom error class with HTTP status codes
 * - notFoundHandler: Catches requests to undefined routes
 * - errorHandler: Global Express error middleware (4-arg signature)
 */

import { logger } from './logger.js';

/**
 * Custom application error with HTTP status code support.
 * Throw this in controllers/services to send structured error responses.
 *
 * @example
 *   throw new AppError('Match not found', 404);
 */
export class AppError extends Error {
  constructor(message, statusCode = 500, details = null) {
    super(message);
    this.name = 'AppError';
    this.statusCode = statusCode;
    this.details = details;
    this.isOperational = true; // Distinguishes from unexpected crashes
  }
}

/**
 * 404 handler — catches requests that don't match any route.
 * Must be mounted AFTER all route definitions.
 */
export function notFoundHandler(req, _res, next) {
  const error = new AppError(
    `Route not found: ${req.method} ${req.originalUrl}`,
    404
  );
  next(error);
}

/**
 * Global error handler middleware.
 * Express recognizes this as an error handler because it has 4 parameters.
 * Sends a structured JSON error response to the client.
 */
// eslint-disable-next-line no-unused-vars
export function errorHandler(err, _req, res, _next) {
  // Default to 500 if no status code is set
  const statusCode = err.statusCode || 500;
  const isOperational = err.isOperational || false;

  // Log the error with full stack trace for non-operational errors
  if (!isOperational) {
    logger.error('Unexpected error occurred', {
      message: err.message,
      stack: err.stack,
    });
  } else {
    logger.warn('Operational error', { message: err.message, statusCode });
  }

  res.status(statusCode).json({
    success: false,
    error: {
      message: err.message || 'Internal Server Error',
      ...(err.details && { details: err.details }),
      ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
    },
    timestamp: new Date().toISOString(),
  });
}
