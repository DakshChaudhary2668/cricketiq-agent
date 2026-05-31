/**
 * ──────────────────────────────────────────────
 * Commentary Analysis Service
 * ──────────────────────────────────────────────
 * Business logic for analyzing cricket commentary.
 * Sends commentary text to Gemma and parses the structured analysis.
 */

import { generate } from '../gemma/gemmaService.js';
import { buildCommentaryAnalysisPrompt, COMMENTARY_SYSTEM_PROMPT } from '../gemma/prompts/commentaryPrompts.js';
import { logger } from '../utils/logger.js';
import { AppError } from '../utils/errorHandler.js';

/**
 * Analyze cricket commentary and extract structured insights.
 *
 * @param {string} commentary - Raw commentary text
 * @param {object} [matchContext={}] - Optional match context (team1, team2, format, venue)
 * @returns {Promise<{analysis: object, raw: string, model: string, processingTimeMs: number}>}
 */
export async function analyzeCommentary(commentary, matchContext = {}) {
  if (!commentary || commentary.trim().length === 0) {
    throw new AppError('Commentary text is required', 400);
  }

  logger.debug('Analyzing commentary', {
    commentaryLength: commentary.length,
    hasContext: Object.keys(matchContext).length > 0,
  });

  // Build the full prompt with system context and commentary
  const prompt = `${COMMENTARY_SYSTEM_PROMPT}\n\n${buildCommentaryAnalysisPrompt(commentary, matchContext)}`;

  const result = await generate(prompt, { temperature: 0.4 }); // Lower temp for analytical accuracy

  // Attempt to parse the JSON from Gemma's response
  const analysis = extractJSON(result.response);

  return {
    analysis,
    raw: result.response,
    model: result.model,
    processingTimeMs: result.totalDuration,
  };
}

/**
 * Extract JSON from a mixed text/JSON response.
 * Gemma may wrap JSON in markdown code blocks or prose.
 *
 * @param {string} text - Raw response text
 * @returns {object|null} Parsed JSON or null if parsing fails
 */
function extractJSON(text) {
  try {
    // Try direct parse first
    return JSON.parse(text);
  } catch {
    // Try to find JSON in code blocks
    const codeBlockMatch = text.match(/```(?:json)?\s*\n?([\s\S]*?)\n?```/);
    if (codeBlockMatch) {
      try {
        return JSON.parse(codeBlockMatch[1]);
      } catch {
        // Fall through
      }
    }

    // Try to find JSON object in the text
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      try {
        return JSON.parse(jsonMatch[0]);
      } catch {
        // Fall through
      }
    }

    logger.warn('Could not extract JSON from Gemma response, returning raw text');
    return null;
  }
}
