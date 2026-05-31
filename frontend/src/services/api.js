/**
 * ──────────────────────────────────────────────
 * API Service — Centralized HTTP Client
 * ──────────────────────────────────────────────
 * All API calls to the CricketIQ backend go through here.
 * Uses axios with interceptors for consistent error handling.
 */

import axios from 'axios';

const API_BASE = '/api';

const api = axios.create({
  baseURL: API_BASE,
  timeout: 180_000, // 3 minutes — LLM responses can be slow
  headers: { 'Content-Type': 'application/json' },
});

// ── Response Interceptor ─────────────────────────────────────────
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message =
      error.response?.data?.error?.message ||
      error.message ||
      'Something went wrong';
    return Promise.reject(new Error(message));
  }
);

/**
 * Send a chat message to the AI Cricket Analyst.
 * @param {string} message - User's question
 * @param {Array} history - Conversation history
 * @returns {Promise<{success: boolean, data: {reply: string, model: string}}>}
 */
export async function sendChatMessage(message, history = []) {
  return api.post('/chat', { message, history });
}

/**
 * Analyze cricket commentary.
 * @param {string} commentary - Raw commentary text
 * @param {object} matchContext - Optional match context
 * @returns {Promise<{success: boolean, data: {analysis: object}}>}
 */
export async function analyzeCommentary(commentary, matchContext = {}) {
  return api.post('/commentary/analyze', { commentary, matchContext });
}

/**
 * Analyze match momentum.
 * @param {object} matchData - Match data with teams, overs, scores
 * @returns {Promise<{success: boolean, data: {momentum: object}}>}
 */
export async function analyzeMomentum(matchData) {
  return api.post('/momentum', { matchData });
}

/**
 * Generate a narrative match story.
 * @param {object} matchData - Match data
 * @param {string} style - Story style: 'narrative' | 'fan' | 'analytical'
 * @returns {Promise<{success: boolean, data: {story: object}}>}
 */
export async function generateMatchStory(matchData, style = 'narrative') {
  return api.post('/match-story', { matchData, style });
}

/**
 * Health check for the backend server.
 * @returns {Promise<{status: string, service: string}>}
 */
export async function checkHealth() {
  return api.get('/health');
}

export default api;
