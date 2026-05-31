/**
 * ──────────────────────────────────────────────
 * LoadingState Component
 * ──────────────────────────────────────────────
 * Displays an animated loading state with optional message.
 * Uses the typing indicator pattern for AI-related loading.
 */

export default function LoadingState({ message = 'Analyzing with Gemma AI...', variant = 'default' }) {
  if (variant === 'inline') {
    return (
      <div className="flex items-center gap-3 text-text-secondary text-sm">
        <div className="loading-spinner" />
        <span>{message}</span>
      </div>
    );
  }

  return (
    <div className="glass-card p-8 animate-fade-in">
      <div className="flex flex-col items-center justify-center text-center gap-4">
        {/* Animated Cricket Ball */}
        <div className="relative">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-accent-blue to-accent-cyan flex items-center justify-center animate-pulse shadow-lg shadow-accent-blue/30">
            <span className="text-2xl">🏏</span>
          </div>
          <div className="absolute inset-0 rounded-full border-2 border-accent-blue/30 animate-ping" />
        </div>

        <div>
          <p className="text-text-primary font-semibold text-base">{message}</p>
          <p className="text-text-muted text-sm mt-1">This may take a moment...</p>
        </div>

        {/* Typing dots */}
        <div className="typing-indicator">
          <span /><span /><span />
        </div>
      </div>
    </div>
  );
}
