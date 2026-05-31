/**
 * ──────────────────────────────────────────────
 * Response Formatter Utility
 * ──────────────────────────────────────────────
 * Standardizes all API responses into a consistent envelope:
 *
 *   {
 *     success: true,
 *     data: { ... },
 *     meta: { timestamp, model, processingTimeMs }
 *   }
 *
 * This ensures the frontend can always rely on the same shape.
 */

/**
 * Create a standardized success response object.
 * @param {object} data - The response payload
 * @param {object} [meta={}] - Additional metadata (model used, timing, etc.)
 * @returns {object} Formatted response envelope
 */
export function formatSuccess(data, meta = {}) {
  return {
    success: true,
    data,
    meta: {
      timestamp: new Date().toISOString(),
      ...meta,
    },
  };
}

/**
 * Create a standardized error response object.
 * @param {string} message - Error message
 * @param {object} [details=null] - Additional error details
 * @returns {object} Formatted error envelope
 */
export function formatError(message, details = null) {
  return {
    success: false,
    error: {
      message,
      ...(details && { details }),
    },
    meta: {
      timestamp: new Date().toISOString(),
    },
  };
}
