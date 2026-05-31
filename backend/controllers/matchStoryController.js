/**
 * ──────────────────────────────────────────────
 * Match Story Generator Controller
 * ──────────────────────────────────────────────
 * Handles HTTP requests for generating narrative match stories.
 *
 * Endpoint: POST /api/match-story
 *
 * Sample Request:
 * {
 *   "matchData": {
 *     "team1": "India",
 *     "team2": "Australia",
 *     "format": "T20I",
 *     "venue": "MCG, Melbourne",
 *     "result": "India won by 6 wickets",
 *     "scorecard": {
 *       "australia": { "runs": 178, "wickets": 10, "overs": 19.4 },
 *       "india": { "runs": 182, "wickets": 4, "overs": 18.2 }
 *     },
 *     "highlights": "Kohli 82*(53), Bumrah 3/21, Maxwell 43(22)"
 *   },
 *   "style": "narrative"
 * }
 *
 * Sample Response:
 * {
 *   "success": true,
 *   "data": {
 *     "story": {
 *       "headline": "King Kohli Conquers the MCG as India Chase Down 179 with Ease",
 *       "subheadline": "A masterclass in T20 batting...",
 *       "story": "Under the Melbourne lights, Virat Kohli...",
 *       "playerOfTheMatch": { "name": "Virat Kohli", "performance": "82* off 53" },
 *       "tags": ["IndVsAus", "Kohli", "T20WorldCup"]
 *     },
 *     "model": "gemma3:4b"
 *   },
 *   "meta": { "timestamp": "...", "processingTimeMs": 5200 }
 * }
 */

import { generateMatchStory } from '../services/matchStoryService.js';
import { formatSuccess } from '../utils/responseFormatter.js';
import { AppError } from '../utils/errorHandler.js';

/**
 * Handle match story generation requests.
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {import('express').NextFunction} next
 */
export async function handleMatchStory(req, res, next) {
  try {
    const { matchData, style } = req.body;

    // ── Input Validation ──────────────────────────
    if (!matchData || typeof matchData !== 'object') {
      throw new AppError('A "matchData" object is required with team1 and team2', 400);
    }

    if (!matchData.team1 || !matchData.team2) {
      throw new AppError('matchData must include "team1" and "team2" fields', 400);
    }

    const validStyles = ['narrative', 'fan', 'analytical'];
    if (style && !validStyles.includes(style)) {
      throw new AppError(`Invalid style. Must be one of: ${validStyles.join(', ')}`, 400);
    }

    // ── Delegate to Service ───────────────────────
    const result = await generateMatchStory(matchData, style || 'narrative');

    // ── Send Response ─────────────────────────────
    res.json(formatSuccess(
      { story: result.story, raw: result.raw, model: result.model },
      { processingTimeMs: result.processingTimeMs }
    ));
  } catch (error) {
    next(error);
  }
}
