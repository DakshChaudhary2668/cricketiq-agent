/**
 * ──────────────────────────────────────────────
 * Chat Service
 * ──────────────────────────────────────────────
 * Business logic for the AI Cricket Chat feature.
 * Orchestrates between the controller, prompt templates, and Gemma service.
 */

import { chat as gemmaChat } from '../gemma/gemmaService.js';
import { buildChatMessages } from '../gemma/prompts/chatPrompts.js';
import { logger } from '../utils/logger.js';

/**
 * Process a chat message from the user.
 * Builds the conversation context and sends it to Gemma for a response.
 *
 * @param {string} message - The user's message
 * @param {Array<{role: string, content: string}>} [history=[]] - Conversation history
 * @param {object} [options={}] - Generation options (temperature, maxTokens)
 * @returns {Promise<{reply: string, model: string, processingTimeMs: number}>}
 */
export async function processChat(message, history = [], options = {}) {
  logger.debug('Processing chat message', { messageLength: message.length, historyLength: history.length });

  // Build the full message array with system prompt + history + new message
  const messages = buildChatMessages(message, history);

  // Send to Gemma via the chat endpoint for multi-turn support
  const result = await gemmaChat(messages, options);

  return {
    reply: result.response,
    model: result.model,
    processingTimeMs: result.totalDuration,
  };
}
