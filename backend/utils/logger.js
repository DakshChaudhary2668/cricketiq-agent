/**
 * ──────────────────────────────────────────────
 * Logger Utility
 * ──────────────────────────────────────────────
 * Simple structured logger with log levels.
 * Wraps console methods with timestamps and level prefixes.
 * Extend this with Winston/Pino for production use.
 */

const LOG_LEVELS = {
  error: 0,
  warn: 1,
  info: 2,
  debug: 3,
};

const currentLevel = LOG_LEVELS[process.env.LOG_LEVEL || 'debug'] ?? LOG_LEVELS.debug;

/**
 * Format a log message with timestamp and level prefix
 * @param {'ERROR'|'WARN'|'INFO'|'DEBUG'} level - Log level label
 * @param {string} message - Log message
 * @param {object} [meta] - Optional metadata object
 * @returns {string} Formatted log string
 */
function formatMessage(level, message, meta) {
  const timestamp = new Date().toISOString();
  const base = `[${timestamp}] [${level}] ${message}`;
  return meta ? `${base} ${JSON.stringify(meta)}` : base;
}

export const logger = {
  error(message, meta) {
    if (currentLevel >= LOG_LEVELS.error) {
      console.error(formatMessage('ERROR', message, meta));
    }
  },

  warn(message, meta) {
    if (currentLevel >= LOG_LEVELS.warn) {
      console.warn(formatMessage('WARN', message, meta));
    }
  },

  info(message, meta) {
    if (currentLevel >= LOG_LEVELS.info) {
      console.info(formatMessage('INFO', message, meta));
    }
  },

  debug(message, meta) {
    if (currentLevel >= LOG_LEVELS.debug) {
      console.debug(formatMessage('DEBUG', message, meta));
    }
  },
};
