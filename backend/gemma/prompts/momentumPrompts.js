/**
 * ──────────────────────────────────────────────
 * Momentum Intelligence Prompt Templates
 * ──────────────────────────────────────────────
 * Prompts for analyzing match momentum — the ebb and flow of a cricket
 * match as represented by scoring patterns, wicket clusters, and
 * pressure indices across overs.
 */

/**
 * System prompt for momentum analysis.
 */
export const MOMENTUM_SYSTEM_PROMPT = `You are CricketIQ's Momentum Intelligence Engine — a specialized AI that reads match data and calculates the psychological and statistical momentum of a cricket match.

Momentum in cricket is about more than just runs — it's about:
- Run rate acceleration/deceleration
- Dot ball pressure building
- Wicket clusters and their timing
- Boundary frequency and confidence
- Bowling spells and their effectiveness
- Partnership building and momentum shifts

You think like a coach and analyst combined, reading between the numbers.`;

/**
 * Build a momentum analysis prompt from match data.
 *
 * @param {object} matchData - Match scoring data
 * @param {string} matchData.team1 - First team name
 * @param {string} matchData.team2 - Second team name
 * @param {string} matchData.format - Match format (T20/ODI/Test)
 * @param {Array} matchData.overs - Over-by-over data
 * @param {object} [matchData.currentScore] - Current score details
 * @returns {string} Complete momentum analysis prompt
 */
export function buildMomentumPrompt(matchData) {
  const { team1, team2, format, overs, currentScore } = matchData;

  const scoreStr = currentScore
    ? `\nCurrent Score: ${currentScore.batting} ${currentScore.runs}/${currentScore.wickets} (${currentScore.overs} overs)`
    : '';

  const oversStr = overs
    ? `\nOver-by-over data:\n${JSON.stringify(overs, null, 2)}`
    : '';

  return `Analyze the momentum of this ${format || 'T20'} match between ${team1} and ${team2}.
${scoreStr}${oversStr}

Provide your momentum analysis as JSON:
{
  "currentMomentum": {
    "favoringTeam": "team name",
    "score": 0-100,
    "trend": "rising/falling/stable",
    "reason": "explanation"
  },
  "phases": [
    {
      "overs": "1-6",
      "phase": "Powerplay",
      "dominantTeam": "team name",
      "momentumScore": 65,
      "keyEvents": ["event 1", "event 2"]
    }
  ],
  "pressureIndex": {
    "batting": 0-100,
    "bowling": 0-100,
    "explanation": "what's creating or relieving pressure"
  },
  "predictions": {
    "projectedScore": "estimated final score",
    "winProbability": { "${team1}": 55, "${team2}": 45 },
    "keyFactors": ["factor 1", "factor 2"]
  },
  "momentum_graph_data": [
    { "over": 1, "team1_momentum": 50, "team2_momentum": 50 }
  ]
}`;
}
