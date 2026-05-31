/**
 * ──────────────────────────────────────────────
 * useApi Hook — Async Request State Manager
 * ──────────────────────────────────────────────
 * Manages loading, data, and error states for API calls.
 * Provides a clean interface for components to trigger requests
 * and display loading/error/success UI accordingly.
 */

import { useState, useCallback } from 'react';

/**
 * @param {Function} apiFunction - The async API function to call
 * @returns {{ data, error, loading, execute, reset }}
 */
export function useApi(apiFunction) {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const execute = useCallback(async (...args) => {
    setLoading(true);
    setError(null);
    try {
      const result = await apiFunction(...args);
      setData(result);
      return result;
    } catch (err) {
      const message = err.message || 'An unexpected error occurred';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [apiFunction]);

  const reset = useCallback(() => {
    setData(null);
    setError(null);
    setLoading(false);
  }, []);

  return { data, error, loading, execute, reset };
}
