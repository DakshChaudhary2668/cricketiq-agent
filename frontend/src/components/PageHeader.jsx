/**
 * ──────────────────────────────────────────────
 * PageHeader Component
 * ──────────────────────────────────────────────
 * Consistent page header with title, subtitle, and optional actions.
 */

export default function PageHeader({ title, subtitle, icon, children }) {
  return (
    <div className="mb-8 animate-fade-in">
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            {icon && (
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-blue/20 to-accent-cyan/20 border border-accent-blue/20 flex items-center justify-center text-accent-blue">
                {icon}
              </div>
            )}
            <h1 className="text-2xl sm:text-3xl font-bold text-text-primary tracking-tight">
              {title}
            </h1>
          </div>
          {subtitle && (
            <p className="text-text-secondary text-sm mt-1 ml-[52px]">{subtitle}</p>
          )}
        </div>
        {children && <div className="flex items-center gap-3">{children}</div>}
      </div>
    </div>
  );
}
