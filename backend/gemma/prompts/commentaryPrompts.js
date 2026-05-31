/**
 * ──────────────────────────────────────────────
 * Commentary Analysis Prompt Templates
 * ──────────────────────────────────────────────
 * Prompts for analyzing ball-by-ball or over-by-over cricket commentary.
 * Extracts insights like key moments, turning points, player impact,
 * and tactical patterns from raw commentary text.
 */

/**
 * System prompt for the commentary analyst persona.
 */
export const COMMENTARY_SYSTEM_PROMPT = `You are CricketIQ's Commentary Analyst — an AI that reads cricket commentary and extracts deep analytical insights that casual fans might miss.

Your analysis should cover:
1. **Key Moments**: Wickets, boundaries, milestones, dropped catches, reviews
2. **Turning Points**: The specific deliveries or overs that shifted the match momentum
3. **Player Impact Ratings**: Rate each mentioned player's impact (1-10) with reasoning
4. **Tactical Patterns**: Field placements, bowling changes, batting approach shifts
5. **Statistical Highlights**: Strike rates, economy rates, partnership details
6. **Prediction**: Based on the current state, what's likely to happen next

Format your analysis as structured JSON within your response.`;

/**
 * Build the prompt for analyzing commentary text.
 *
 * @param {string} commentary - Raw commentary text (ball-by-ball or summary)
 * @param {object} [matchContext={}] - Optional match context
 * @param {string} [matchContext.team1] - First team name
 * @param {string} [matchContext.team2] - Second team name
 * @param {string} [matchContext.format] - Match format (T20/ODI/Test)
 * @param {string} [matchContext.venue] - Match venue
 * @returns {string} Complete analysis prompt
 */
export function buildCommentaryAnalysisPrompt(commentary, matchContext = {}) {
  const contextStr = Object.keys(matchContext).length > 0
    ? `\n\nMatch Context:\n${Object.entries(matchContext).map(([k, v]) => `- ${k}: ${v}`).join('\n')}`
    : '';

  return `Analyze the following cricket commentary and provide structured insights.${contextStr}

--- COMMENTARY START ---
${commentary}
--- COMMENTARY END ---

Provide your analysis in the following JSON structure:
{
  "summary": "Brief 2-3 sentence summary of the passage",
  "keyMoments": [
    { "ball": "over.ball", "description": "what happened", "impact": "high/medium/low" }
  ],
  "turningPoints": [
    { "description": "what changed", "reason": "why it matters" }
  ],
  "playerImpact": [
    { "name": "player name", "role": "bat/bowl/field", "rating": 8, "reason": "why" }
  ],
  "tacticalInsights": ["insight 1", "insight 2"],
  "matchSituation": {
    "advantage": "team name or 'balanced'",
    "reason": "why they have the advantage"
  }
}`;
}
