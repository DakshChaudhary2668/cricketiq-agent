/**
 * ──────────────────────────────────────────────
 * Sidebar Component
 * ──────────────────────────────────────────────
 * Main navigation sidebar with glassmorphism design.
 * Features animated nav items, active indicators, and
 * a collapsible design for mobile.
 */

import { NavLink, useLocation } from 'react-router-dom';
import { useState } from 'react';

const navItems = [
  {
    path: '/',
    label: 'Dashboard',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" rx="1"/>
        <rect x="14" y="3" width="7" height="7" rx="1"/>
        <rect x="3" y="14" width="7" height="7" rx="1"/>
        <rect x="14" y="14" width="7" height="7" rx="1"/>
      </svg>
    ),
  },
  {
    path: '/chat',
    label: 'AI Chat',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
      </svg>
    ),
    badge: 'AI',
  },
  {
    path: '/commentary',
    label: 'Commentary Analysis',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
        <polyline points="14 2 14 8 20 8"/>
        <line x1="16" y1="13" x2="8" y2="13"/>
        <line x1="16" y1="17" x2="8" y2="17"/>
        <polyline points="10 9 9 9 8 9"/>
      </svg>
    ),
  },
  {
    path: '/momentum',
    label: 'Momentum Intelligence',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
      </svg>
    ),
  },
  {
    path: '/match-story',
    label: 'Match Story Generator',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 20h9"/>
        <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
      </svg>
    ),
  },
];

const futureItems = [
  { label: 'Fantasy Assistant', icon: '⭐' },
  { label: 'Win Probability', icon: '📊' },
  { label: 'Player Compare', icon: '👥' },
  { label: 'Voice Analysis', icon: '🎙️' },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  return (
    <>
      {/* Mobile toggle */}
      <button
        id="sidebar-toggle"
        onClick={() => setCollapsed(!collapsed)}
        className="fixed top-4 left-4 z-50 p-2 rounded-lg bg-bg-card border border-border-primary lg:hidden"
        aria-label="Toggle sidebar"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          {collapsed ? (
            <>
              <line x1="3" y1="12" x2="21" y2="12"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <line x1="3" y1="18" x2="21" y2="18"/>
            </>
          ) : (
            <>
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </>
          )}
        </svg>
      </button>

      {/* Overlay for mobile */}
      {!collapsed && (
        <div
          className="fixed inset-0 bg-bg-overlay z-30 lg:hidden"
          onClick={() => setCollapsed(true)}
        />
      )}

      <aside
        className={`
          fixed lg:sticky top-0 left-0 z-40
          h-screen w-[260px] 
          bg-bg-sidebar border-r border-border-primary
          flex flex-col
          transition-transform duration-300 ease-in-out
          ${collapsed ? '-translate-x-full lg:translate-x-0' : 'translate-x-0'}
        `}
      >
        {/* Logo */}
        <div className="p-5 border-b border-border-primary">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent-blue to-accent-cyan flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-accent-blue/20">
              🏏
            </div>
            <div>
              <h1 className="text-base font-bold text-text-primary tracking-tight">CricketIQ</h1>
              <p className="text-[11px] text-text-muted font-medium tracking-wide uppercase">AI Agent</p>
            </div>
          </div>
        </div>

        {/* Main Nav */}
        <nav className="flex-1 overflow-y-auto py-3 px-3">
          <p className="text-[11px] font-semibold text-text-muted uppercase tracking-wider px-3 mb-2">Intelligence</p>
          <ul className="space-y-0.5">
            {navItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  onClick={() => setCollapsed(true)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200
                    ${isActive
                      ? 'bg-gradient-to-r from-accent-blue/15 to-accent-cyan/10 text-accent-blue border-l-2 border-accent-blue shadow-sm'
                      : 'text-text-secondary hover:text-text-primary hover:bg-bg-card'
                    }`
                  }
                >
                  <span className="flex-shrink-0">{item.icon}</span>
                  <span className="truncate">{item.label}</span>
                  {item.badge && (
                    <span className="ml-auto text-[10px] font-bold bg-gradient-to-r from-accent-blue to-accent-cyan text-white px-1.5 py-0.5 rounded-md">
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Future Features */}
          <p className="text-[11px] font-semibold text-text-muted uppercase tracking-wider px-3 mt-6 mb-2">Coming Soon</p>
          <ul className="space-y-0.5">
            {futureItems.map((item) => (
              <li key={item.label}>
                <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-text-muted cursor-not-allowed opacity-50">
                  <span className="text-base">{item.icon}</span>
                  <span>{item.label}</span>
                  <span className="ml-auto text-[9px] font-semibold bg-bg-card text-text-muted px-1.5 py-0.5 rounded">SOON</span>
                </div>
              </li>
            ))}
          </ul>
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-border-primary">
          <div className="flex items-center gap-2 text-xs text-text-muted">
            <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
            <span>Powered by Gemma</span>
          </div>
        </div>
      </aside>
    </>
  );
}
