/**
 * ──────────────────────────────────────────────
 * ErrorState Component
 * ──────────────────────────────────────────────
 * Displays error messages with retry capability.
 */

export default function ErrorState({ message, onRetry }) {
  return (
    <div className="glass-card p-6 border-error/30 animate-fade-in">
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 rounded-xl bg-error/10 flex items-center justify-center flex-shrink-0">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/>
            <line x1="15" y1="9" x2="9" y2="15"/>
            <line x1="9" y1="9" x2="15" y2="15"/>
          </svg>
        </div>
        <div className="flex-1">
          <h3 className="text-error font-semibold text-sm mb-1">Something went wrong</h3>
          <p className="text-text-secondary text-sm">{message}</p>
          {onRetry && (
            <button
              onClick={onRetry}
              className="btn-secondary mt-3 text-xs"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="23 4 23 10 17 10"/>
                <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
              </svg>
              Try Again
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
