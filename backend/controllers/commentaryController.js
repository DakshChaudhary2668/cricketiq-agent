/**
 * ──────────────────────────────────────────────
 * Commentary Analysis Controller
 * ──────────────────────────────────────────────
 * Handles HTTP requests for analyzing cricket commentary.
 *
 * Endpoint: POST /api/commentary/analyze
 *
 * Sample Request:
 * {
 *   "commentary": "19.4 Bumrah to Stokes, OUT! Yorker on middle stump, Stokes tries to dig it out but is beaten for pace. The stumps are shattered! India strike at a crucial moment. England 145/6.",
 *   "matchContext": {
 *     "team1": "India",
 *     "team2": "England",
 *     "format": "T20I",
 *     "venue": "Adelaide Oval"
 *   }
 * }
 *
 * Sample Response:
 * {
 *   "success": true,
 *   "data": {
 *     "analysis": {
 *       "summary": "A devastating yorker from Bumrah dismisses Stokes at a critical juncture...",
 *       "keyMoments": [...],
 *       "turningPoints": [...],
 *       "playerImpact": [...],
 *       "tacticalInsights": [...],
 *       "matchSituation": { "advantage": "India", "reason": "..." }
 *     },
 *     "model": "gemma3:4b"
 *   },
 *   "meta": { "timestamp": "...", "processingTimeMs": 3200 }
 * }
 */

import { analyzeCommentary } from '../services/commentaryService.js';
import { formatSuccess } from '../utils/responseFormatter.js';
import { AppError } from '../utils/errorHandler.js';

/**
 * Handle commentary analysis requests.
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {import('express').NextFunction} next
 */
export async function handleCommentaryAnalysis(req, res, next) {
  try {
    const { commentary, matchContext } = req.body;

    // ── Input Validation ──────────────────────────
    if (!commentary || typeof commentary !== 'string' || commentary.trim().length === 0) {
      throw new AppError('A non-empty "commentary" string is required', 400);
    }

    // ── Delegate to Service ───────────────────────
    const result = await analyzeCommentary(commentary.trim(), matchContext);

    // ── Send Response ─────────────────────────────
    res.json(formatSuccess(
      { analysis: result.analysis, raw: result.raw, model: result.model },
      { processingTimeMs: result.processingTimeMs }
    ));
  } catch (error) {
    next(error);
  }
}
