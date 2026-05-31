/**
 * ──────────────────────────────────────────────
 * Chat Controller
 * ──────────────────────────────────────────────
 * Handles HTTP requests for the AI Cricket Chat endpoint.
 * Validates input, delegates to the chat service, and formats responses.
 *
 * Endpoint: POST /api/chat
 *
 * Sample Request:
 * {
 *   "message": "Who has the best T20I strike rate among active batsmen?",
 *   "history": [
 *     { "role": "user", "content": "Tell me about Virat Kohli" },
 *     { "role": "assistant", "content": "Virat Kohli is one of..." }
 *   ]
 * }
 *
 * Sample Response:
 * {
 *   "success": true,
 *   "data": {
 *     "reply": "Among active T20I batsmen, some of the highest strike rates belong to...",
 *     "model": "gemma3:4b"
 *   },
 *   "meta": {
 *     "timestamp": "2025-01-15T10:30:00.000Z",
 *     "processingTimeMs": 2340
 *   }
 * }
 */

import { processChat } from '../services/chatService.js';
import { formatSuccess } from '../utils/responseFormatter.js';
import { AppError } from '../utils/errorHandler.js';

/**
 * Handle incoming chat messages.
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {import('express').NextFunction} next
 */
export async function handleChat(req, res, next) {
  try {
    const { message, history, options } = req.body;

    // ── Input Validation ──────────────────────────
    if (!message || typeof message !== 'string' || message.trim().length === 0) {
      throw new AppError('A non-empty "message" string is required', 400);
    }

    if (history && !Array.isArray(history)) {
      throw new AppError('"history" must be an array of {role, content} objects', 400);
    }

    // ── Delegate to Service ───────────────────────
    const result = await processChat(message.trim(), history, options);

    // ── Send Response ─────────────────────────────
    res.json(formatSuccess(
      { reply: result.reply, model: result.model },
      { processingTimeMs: result.processingTimeMs }
    ));
  } catch (error) {
    next(error); // Forward to global error handler
  }
}
