/**
 * ──────────────────────────────────────────────
 * Gemma Service — Ollama Integration Layer
 * ──────────────────────────────────────────────
 * Communicates with a locally running Ollama server to send
 * prompts to the Gemma model and receive completions.
 *
 * Architecture:
 *   Frontend → Express API → GemmaService → Ollama (localhost:11434) → Gemma 4
 *
 * Key methods:
 *   - generate()       : One-shot generation with a prompt
 *   - chat()           : Multi-turn conversational chat
 *   - isAvailable()    : Health check for the Ollama server
 *   - listModels()     : List available models on the Ollama server
 *
 * All methods include retry logic and structured error handling.
 */

import axios from 'axios';
import { logger } from '../utils/logger.js';
import { AppError } from '../utils/errorHandler.js';

// ── Configuration ───────────────────────────────────────────────
const OLLAMA_BASE_URL = process.env.OLLAMA_BASE_URL || 'http://localhost:11434';
const MODEL_NAME = process.env.MODEL_NAME || 'gemma3:4b';
const MAX_RETRIES = 2;
const REQUEST_TIMEOUT = 120_000; // 2 minutes — LLM generation can be slow

/**
 * Axios instance pre-configured for the Ollama API.
 * Using a dedicated instance allows us to set base URL and timeout once.
 */
const ollamaClient = axios.create({
  baseURL: OLLAMA_BASE_URL,
  timeout: REQUEST_TIMEOUT,
  headers: { 'Content-Type': 'application/json' },
});

/**
 * Generate a one-shot completion from Gemma.
 *
 * @param {string} prompt - The full prompt (system + user context combined)
 * @param {object} [options={}] - Generation parameters
 * @param {number} [options.temperature=0.7] - Sampling temperature (0-1)
 * @param {number} [options.maxTokens=2048] - Maximum tokens to generate
 * @param {string} [options.model] - Override the default model
 * @returns {Promise<{response: string, model: string, totalDuration: number}>}
 */
export async function generate(prompt, options = {}) {
  const {
    temperature = 0.7,
    maxTokens = 2048,
    model = MODEL_NAME,
  } = options;

  const startTime = Date.now();
  logger.debug('Gemma generate request', { model, promptLength: prompt.length });

  try {
    const response = await retryRequest(() =>
      ollamaClient.post('/api/generate', {
        model,
        prompt,
        stream: false, // We want the full response, not SSE chunks
        options: {
          temperature,
          num_predict: maxTokens,
        },
      })
    );

    const duration = Date.now() - startTime;
    logger.info('Gemma generation complete', {
      model: response.data.model,
      durationMs: duration,
      responseLength: response.data.response?.length,
    });

    return {
      response: response.data.response,
      model: response.data.model,
      totalDuration: duration,
    };
  } catch (error) {
    handleOllamaError(error);
  }
}

/**
 * Multi-turn chat with Gemma using the /api/chat endpoint.
 * Supports conversation history for contextual follow-ups.
 *
 * @param {Array<{role: string, content: string}>} messages - Chat history
 *   Roles: 'system', 'user', 'assistant'
 * @param {object} [options={}] - Generation parameters
 * @returns {Promise<{response: string, model: string, totalDuration: number}>}
 */
export async function chat(messages, options = {}) {
  const {
    temperature = 0.7,
    maxTokens = 2048,
    model = MODEL_NAME,
  } = options;

  const startTime = Date.now();
  logger.debug('Gemma chat request', { model, messageCount: messages.length });

  try {
    const response = await retryRequest(() =>
      ollamaClient.post('/api/chat', {
        model,
        messages,
        stream: false,
        options: {
          temperature,
          num_predict: maxTokens,
        },
      })
    );

    const duration = Date.now() - startTime;
    const assistantMessage = response.data.message?.content || '';

    logger.info('Gemma chat complete', {
      model: response.data.model,
      durationMs: duration,
      responseLength: assistantMessage.length,
    });

    return {
      response: assistantMessage,
      model: response.data.model,
      totalDuration: duration,
    };
  } catch (error) {
    handleOllamaError(error);
  }
}

/**
 * Check if the Ollama server is reachable and the model is available.
 * @returns {Promise<{available: boolean, models: string[]}>}
 */
export async function isAvailable() {
  try {
    const response = await ollamaClient.get('/api/tags', { timeout: 5000 });
    const models = response.data.models?.map(m => m.name) || [];
    const hasModel = models.some(m => m.startsWith(MODEL_NAME.split(':')[0]));

    return {
      available: true,
      models,
      hasRequiredModel: hasModel,
      requiredModel: MODEL_NAME,
    };
  } catch {
    return {
      available: false,
      models: [],
      hasRequiredModel: false,
      requiredModel: MODEL_NAME,
    };
  }
}

/**
 * List all models available on the Ollama server.
 * @returns {Promise<string[]>} Array of model names
 */
export async function listModels() {
  try {
    const response = await ollamaClient.get('/api/tags');
    return response.data.models?.map(m => m.name) || [];
  } catch (error) {
    logger.error('Failed to list Ollama models', { error: error.message });
    return [];
  }
}

// ── Internal Helpers ────────────────────────────────────────────

/**
 * Retry wrapper with exponential backoff.
 * Retries on network errors and 5xx responses.
 *
 * @param {Function} requestFn - Async function that makes the HTTP request
 * @param {number} [retries=MAX_RETRIES] - Number of retry attempts
 * @returns {Promise} Axios response
 */
async function retryRequest(requestFn, retries = MAX_RETRIES) {
  let lastError;

  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await requestFn();
    } catch (error) {
      lastError = error;
      const isRetryable =
        !error.response || // Network error
        error.response.status >= 500; // Server error

      if (!isRetryable || attempt === retries) break;

      const delay = Math.pow(2, attempt) * 1000; // 1s, 2s, 4s...
      logger.warn(`Ollama request failed, retrying in ${delay}ms`, {
        attempt: attempt + 1,
        error: error.message,
      });
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }

  throw lastError;
}

/**
 * Transform Ollama/Axios errors into structured AppErrors.
 * @param {Error} error - The caught error
 * @throws {AppError} Always throws a user-friendly error
 */
function handleOllamaError(error) {
  if (error.code === 'ECONNREFUSED') {
    throw new AppError(
      'Ollama server is not running. Start it with: ollama serve',
      503,
      { hint: 'Make sure Ollama is installed and running on the configured port' }
    );
  }

  if (error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT') {
    throw new AppError(
      'Ollama request timed out. The model may be loading or the prompt is too large.',
      504
    );
  }

  if (error.response?.status === 404) {
    throw new AppError(
      `Model "${MODEL_NAME}" not found. Pull it with: ollama pull ${MODEL_NAME}`,
      404,
      { availableModels: 'Run "ollama list" to see available models' }
    );
  }

  if (error.response?.data?.error) {
    throw new AppError(
      `Ollama error: ${error.response.data.error}`,
      error.response.status || 500
    );
  }

  throw new AppError(
    `Failed to communicate with Gemma: ${error.message}`,
    500
  );
}

// ── Default export as a service object ──────────────────────────
const gemmaService = { generate, chat, isAvailable, listModels };
export default gemmaService;
