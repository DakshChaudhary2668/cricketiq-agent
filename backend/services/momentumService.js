/**
 * ──────────────────────────────────────────────
 * Momentum Intelligence Service
 * ──────────────────────────────────────────────
 * Business logic for match momentum analysis.
 * Takes match data and generates momentum curves, pressure indices,
 * and win probability assessments.
 */

import { generate } from '../gemma/gemmaService.js';
import { buildMomentumPrompt, MOMENTUM_SYSTEM_PROMPT } from '../gemma/prompts/momentumPrompts.js';
import { logger } from '../utils/logger.js';
import { AppError } from '../utils/errorHandler.js';

/**
 * Analyze match momentum from scoring data.
 *
 * @param {object} matchData - Match data object
 * @param {string} matchData.team1 - First team name
 * @param {string} matchData.team2 - Second team name
 * @param {string} [matchData.format] - Match format
 * @param {Array} [matchData.overs] - Over-by-over data
 * @param {object} [matchData.currentScore] - Current score details
 * @returns {Promise<{momentum: object, raw: string, model: string, processingTimeMs: number}>}
 */
export async function analyzeMomentum(matchData) {
  if (!matchData.team1 || !matchData.team2) {
    throw new AppError('Both team1 and team2 are required', 400);
  }

  logger.debug('Analyzing momentum', {
    team1: matchData.team1,
    team2: matchData.team2,
    format: matchData.format,
  });

  // Build prompt from match data
  const prompt = `${MOMENTUM_SYSTEM_PROMPT}\n\n${buildMomentumPrompt(matchData)}`;

  const result = await generate(prompt, { temperature: 0.5, maxTokens: 3000 });

  // Extract JSON from response
  const momentum = extractJSON(result.response);

  return {
    momentum,
    raw: result.response,
    model: result.model,
    processingTimeMs: result.totalDuration,
  };
}

/**
 * Extract JSON from Gemma's response.
 * @param {string} text - Raw response
 * @returns {object|null}
 */
function extractJSON(text) {
  try {
    return JSON.parse(text);
  } catch {
    const codeBlockMatch = text.match(/```(?:json)?\s*\n?([\s\S]*?)\n?```/);
    if (codeBlockMatch) {
      try { return JSON.parse(codeBlockMatch[1]); } catch { /* fall through */ }
    }
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      try { return JSON.parse(jsonMatch[0]); } catch { /* fall through */ }
    }
    logger.warn('Could not parse momentum JSON, returning raw');
    return null;
  }
}
