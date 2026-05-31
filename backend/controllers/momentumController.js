/**
 * ──────────────────────────────────────────────
 * Momentum Intelligence Controller
 * ──────────────────────────────────────────────
 * Handles HTTP requests for match momentum analysis.
 *
 * Endpoint: POST /api/momentum
 *
 * Sample Request:
 * {
 *   "matchData": {
 *     "team1": "Mumbai Indians",
 *     "team2": "Chennai Super Kings",
 *     "format": "T20",
 *     "currentScore": {
 *       "batting": "MI",
 *       "runs": 156,
 *       "wickets": 4,
 *       "overs": 16.2
 *     },
 *     "overs": [
 *       { "over": 1, "runs": 8, "wickets": 0 },
 *       { "over": 2, "runs": 12, "wickets": 0 },
 *       { "over": 3, "runs": 3, "wickets": 1 },
 *       { "over": 4, "runs": 6, "wickets": 0 }
 *     ]
 *   }
 * }
 *
 * Sample Response:
 * {
 *   "success": true,
 *   "data": {
 *     "momentum": {
 *       "currentMomentum": { "favoringTeam": "MI", "score": 72, "trend": "rising" },
 *       "phases": [...],
 *       "pressureIndex": { "batting": 35, "bowling": 65 },
 *       "predictions": { "projectedScore": "185-195", "winProbability": { "MI": 62, "CSK": 38 } }
 *     },
 *     "model": "gemma3:4b"
 *   },
 *   "meta": { "timestamp": "...", "processingTimeMs": 4100 }
 * }
 */

import { analyzeMomentum } from '../services/momentumService.js';
import { formatSuccess } from '../utils/responseFormatter.js';
import { AppError } from '../utils/errorHandler.js';

/**
 * Handle momentum analysis requests.
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {import('express').NextFunction} next
 */
export async function handleMomentum(req, res, next) {
  try {
    const { matchData } = req.body;

    // ── Input Validation ──────────────────────────
    if (!matchData || typeof matchData !== 'object') {
      throw new AppError('A "matchData" object is required with team1 and team2', 400);
    }

    if (!matchData.team1 || !matchData.team2) {
      throw new AppError('matchData must include "team1" and "team2" fields', 400);
    }

    // ── Delegate to Service ───────────────────────
    const result = await analyzeMomentum(matchData);

    // ── Send Response ─────────────────────────────
    res.json(formatSuccess(
      { momentum: result.momentum, raw: result.raw, model: result.model },
      { processingTimeMs: result.processingTimeMs }
    ));
  } catch (error) {
    next(error);
  }
}
