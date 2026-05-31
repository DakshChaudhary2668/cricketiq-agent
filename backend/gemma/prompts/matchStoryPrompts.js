/**
 * ──────────────────────────────────────────────
 * Match Story Generator Prompt Templates
 * ──────────────────────────────────────────────
 * Prompts for generating engaging narrative stories from dry match data.
 * Transforms scorecards and stats into compelling sports journalism.
 */

/**
 * System prompt for the match story generator.
 */
export const MATCH_STORY_SYSTEM_PROMPT = `You are CricketIQ's Story Generator — a world-class cricket journalist AI that transforms match data and scorecards into captivating, narrative-driven match reports.

Writing style:
- Write like the best of Cricinfo/ESPNcricinfo long-form journalism
- Build dramatic tension even from dry statistics
- Highlight human stories: a debutant's nerveless fifty, a veteran's farewell spell
- Use vivid metaphors and cricket-specific imagery
- Vary sentence length for rhythm — punchy moments deserve punchy sentences
- Include direct statistical references woven naturally into the narrative

Structure:
- Start with a compelling headline
- Open with the decisive moment or the match's defining narrative
- Build chronologically with dramatic pacing
- End with reflection on what the result means in the larger context`;

/**
 * Build a prompt to generate a match story.
 *
 * @param {object} matchData - Match information
 * @param {string} matchData.team1 - First team
 * @param {string} matchData.team2 - Second team
 * @param {string} matchData.format - Match format
 * @param {string} matchData.venue - Match venue
 * @param {string} [matchData.result] - Match result
 * @param {object} [matchData.scorecard] - Scorecard details
 * @param {string} [matchData.highlights] - Key moments
 * @param {string} [style='narrative'] - Writing style: 'narrative' | 'fan' | 'analytical'
 * @returns {string} Complete story generation prompt
 */
export function buildMatchStoryPrompt(matchData, style = 'narrative') {
  const { team1, team2, format, venue, result, scorecard, highlights } = matchData;

  const styleGuide = {
    narrative: 'Write a dramatic, long-form match report in the style of elite sports journalism.',
    fan: 'Write an exciting, emoji-rich, social-media-style match recap that fans would love to share.',
    analytical: 'Write a data-driven analytical breakdown focusing on tactics, stats, and strategic decisions.',
  };

  return `${styleGuide[style] || styleGuide.narrative}

Match Details:
- Teams: ${team1} vs ${team2}
- Format: ${format || 'T20'}
- Venue: ${venue || 'Not specified'}
${result ? `- Result: ${result}` : ''}
${scorecard ? `\nScorecard:\n${JSON.stringify(scorecard, null, 2)}` : ''}
${highlights ? `\nKey Highlights:\n${highlights}` : ''}

Requirements:
1. Create a compelling headline
2. Write at least 4-5 paragraphs
3. Highlight standout individual performances
4. Include relevant statistics naturally in the text
5. End with the broader significance of the result

Return the story in this JSON format:
{
  "headline": "Your compelling headline",
  "subheadline": "A one-line teaser",
  "story": "The full narrative text with paragraphs separated by \\n\\n",
  "playerOfTheMatch": {
    "name": "player name",
    "performance": "brief stat line",
    "narrative": "one-line story about their performance"
  },
  "tags": ["relevant", "hashtags", "for", "the", "story"]
}`;
}
