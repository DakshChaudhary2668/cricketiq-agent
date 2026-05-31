/**
 * ──────────────────────────────────────────────
 * Match Story Service
 * ──────────────────────────────────────────────
 * Business logic for generating narrative match stories.
 * Transforms dry scorecards into compelling sports journalism.
 */

import { generate } from '../gemma/gemmaService.js';
import { buildMatchStoryPrompt, MATCH_STORY_SYSTEM_PROMPT } from '../gemma/prompts/matchStoryPrompts.js';
import { logger } from '../utils/logger.js';
import { AppError } from '../utils/errorHandler.js';

/**
 * Generate a narrative match story from match data.
 *
 * @param {object} matchData - Match information
 * @param {string} matchData.team1 - First team
 * @param {string} matchData.team2 - Second team
 * @param {string} [matchData.format] - Match format
 * @param {string} [matchData.venue] - Match venue
 * @param {string} [matchData.result] - Match result
 * @param {object} [matchData.scorecard] - Scorecard data
 * @param {string} [matchData.highlights] - Key highlights
 * @param {string} [style='narrative'] - Story style: 'narrative' | 'fan' | 'analytical'
 * @returns {Promise<{story: object, raw: string, model: string, processingTimeMs: number}>}
 */
export async function generateMatchStory(matchData, style = 'narrative') {
  if (!matchData.team1 || !matchData.team2) {
    throw new AppError('Both team1 and team2 are required', 400);
  }

  logger.debug('Generating match story', {
    team1: matchData.team1,
    team2: matchData.team2,
    style,
  });

  // Build prompt with the chosen style
  const prompt = `${MATCH_STORY_SYSTEM_PROMPT}\n\n${buildMatchStoryPrompt(matchData, style)}`;

  // Use higher temperature for creative writing, more tokens for longer stories
  const result = await generate(prompt, { temperature: 0.8, maxTokens: 4096 });

  // Extract structured story from response
  const story = extractJSON(result.response);

  return {
    story,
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
    logger.warn('Could not parse story JSON, returning raw');
    return null;
  }
}
