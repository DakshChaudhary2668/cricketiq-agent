/**
 * ──────────────────────────────────────────────
 * Sample Data
 * ──────────────────────────────────────────────
 * Sample request payloads for testing all API endpoints.
 * Use these with curl, Postman, or the frontend to test functionality.
 *
 * Usage:
 *   import { sampleChat, sampleCommentary, sampleMomentum, sampleMatchStory } from './data/sampleData.js';
 */

// ── Sample Chat Request ─────────────────────────────────────────
export const sampleChat = {
  message: "Who has scored the most centuries in T20 internationals? And what makes them so successful in this format?",
  history: [
    {
      role: "user",
      content: "Tell me about the T20 World Cup"
    },
    {
      role: "assistant",
      content: "The ICC Men's T20 World Cup is the international championship of Twenty20 International cricket. It has been held every two years since its inception in 2007. The tournament features thrilling, fast-paced cricket with matches completed in about 3 hours."
    }
  ]
};

// ── Sample Commentary Analysis Request ──────────────────────────
export const sampleCommentary = {
  commentary: `18.1 Bumrah to Maxwell, no run, short of a length outside off, Maxwell leaves it alone. Smart bowling, not giving any width.
18.2 Bumrah to Maxwell, FOUR! Short ball and Maxwell pulls it over midwicket! The crowd erupts. He's finding his range now.
18.3 Bumrah to Maxwell, no run, yorker right at the base of the stumps. Maxwell digs it out somehow. What a battle this is!
18.4 Bumrah to Maxwell, SIX! Stepped down the track and launched it over long-on! Maxwell is on fire! 156/4 now.
18.5 Bumrah to Maxwell, OUT! BOWLED! What a delivery! Bumrah fires in a perfect yorker at 145 kph and Maxwell's stumps are rattled. The Death Overs specialist strikes! Maxwell walks back for a brilliant 43 off 22 balls.
18.6 Bumrah to Cummins, no run, full and straight, defended back. What an over from Bumrah: 1-10 in this over but the wicket of Maxwell is pure gold.`,
  matchContext: {
    team1: "India",
    team2: "Australia",
    format: "T20I",
    venue: "Wankhede Stadium, Mumbai"
  }
};

// ── Sample Momentum Analysis Request ────────────────────────────
export const sampleMomentum = {
  matchData: {
    team1: "Mumbai Indians",
    team2: "Chennai Super Kings",
    format: "T20",
    currentScore: {
      batting: "MI",
      runs: 156,
      wickets: 4,
      overs: 16.2
    },
    overs: [
      { over: 1, runs: 8, wickets: 0, extras: 1, dots: 2 },
      { over: 2, runs: 14, wickets: 0, extras: 0, dots: 1 },
      { over: 3, runs: 3, wickets: 1, extras: 0, dots: 4 },
      { over: 4, runs: 11, wickets: 0, extras: 2, dots: 1 },
      { over: 5, runs: 6, wickets: 0, extras: 0, dots: 3 },
      { over: 6, runs: 15, wickets: 0, extras: 1, dots: 0 },
      { over: 7, runs: 4, wickets: 1, extras: 0, dots: 3 },
      { over: 8, runs: 7, wickets: 0, extras: 0, dots: 2 },
      { over: 9, runs: 12, wickets: 0, extras: 0, dots: 1 },
      { over: 10, runs: 9, wickets: 0, extras: 1, dots: 2 },
      { over: 11, runs: 5, wickets: 1, extras: 0, dots: 3 },
      { over: 12, runs: 10, wickets: 0, extras: 0, dots: 2 },
      { over: 13, runs: 8, wickets: 0, extras: 0, dots: 2 },
      { over: 14, runs: 13, wickets: 0, extras: 1, dots: 1 },
      { over: 15, runs: 11, wickets: 0, extras: 0, dots: 1 },
      { over: 16, runs: 16, wickets: 1, extras: 2, dots: 0 }
    ]
  }
};

// ── Sample Match Story Request ──────────────────────────────────
export const sampleMatchStory = {
  matchData: {
    team1: "India",
    team2: "Australia",
    format: "T20I",
    venue: "MCG, Melbourne",
    result: "India won by 6 wickets with 10 balls remaining",
    scorecard: {
      australia: {
        runs: 178,
        wickets: 10,
        overs: 19.4,
        topBatsmen: [
          { name: "Travis Head", runs: 56, balls: 38, fours: 5, sixes: 3 },
          { name: "Glenn Maxwell", runs: 43, balls: 22, fours: 3, sixes: 3 },
          { name: "Steve Smith", runs: 31, balls: 25, fours: 4, sixes: 0 }
        ],
        topBowlers: [
          { name: "Jasprit Bumrah", overs: 4, runs: 21, wickets: 3 },
          { name: "Kuldeep Yadav", overs: 4, runs: 34, wickets: 2 },
          { name: "Hardik Pandya", overs: 3, runs: 28, wickets: 2 }
        ]
      },
      india: {
        runs: 182,
        wickets: 4,
        overs: 18.2,
        topBatsmen: [
          { name: "Virat Kohli", runs: 82, balls: 53, fours: 8, sixes: 4 },
          { name: "Suryakumar Yadav", runs: 46, balls: 28, fours: 3, sixes: 4 },
          { name: "Rohit Sharma", runs: 28, balls: 19, fours: 4, sixes: 1 }
        ]
      }
    },
    highlights: "Kohli's masterclass 82*(53) anchored the chase. Bumrah's 3/21 restricted Australia. Suryakumar Yadav's blistering 46(28) set up the finish."
  },
  style: "narrative"
};

export default {
  sampleChat,
  sampleCommentary,
  sampleMomentum,
  sampleMatchStory,
};
