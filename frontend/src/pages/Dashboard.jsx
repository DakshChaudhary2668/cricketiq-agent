/**
 * ──────────────────────────────────────────────
 * Dashboard Page
 * ──────────────────────────────────────────────
 * Landing page with feature overview cards,
 * system status, and quick-start actions.
 */

import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import PageHeader from '../components/PageHeader';
import { checkHealth } from '../services/api';

const features = [
  {
    title: 'AI Cricket Chat',
    description: 'Ask any cricket question and get intelligent, data-backed analysis from Gemma AI.',
    path: '/chat',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
      </svg>
    ),
    gradient: 'from-blue-500/20 to-cyan-500/20',
    borderGlow: 'hover:border-blue-500/40',
    examples: ['"Why did RCB lose?"', '"Who changed the momentum?"'],
  },
  {
    title: 'Commentary Analysis',
    description: 'Paste commentary text and get AI-powered breakdowns of key events, turning points, and player impact.',
    path: '/commentary',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
        <polyline points="14 2 14 8 20 8"/>
        <line x1="16" y1="13" x2="8" y2="13"/>
        <line x1="16" y1="17" x2="8" y2="17"/>
      </svg>
    ),
    gradient: 'from-emerald-500/20 to-teal-500/20',
    borderGlow: 'hover:border-emerald-500/40',
    examples: ['"Bumrah to Stokes, OUT!"', '"Over 19: 23 runs scored"'],
  },
  {
    title: 'Momentum Intelligence',
    description: 'Detect momentum swings, identify critical overs, and understand the psychology behind match shifts.',
    path: '/momentum',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
      </svg>
    ),
    gradient: 'from-amber-500/20 to-orange-500/20',
    borderGlow: 'hover:border-amber-500/40',
    examples: ['"CSK vs MI momentum"', '"Powerplay impact analysis"'],
  },
  {
    title: 'Match Story Generator',
    description: 'Transform scorecards and stats into compelling journalist-style match reports.',
    path: '/match-story',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 20h9"/>
        <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
      </svg>
    ),
    gradient: 'from-violet-500/20 to-purple-500/20',
    borderGlow: 'hover:border-violet-500/40',
    examples: ['"IND vs AUS match story"', '"IPL Final narrative"'],
  },
];

const stats = [
  { label: 'AI Features', value: '4', icon: '🤖' },
  { label: 'Prompt Templates', value: '4', icon: '📝' },
  { label: 'API Endpoints', value: '5', icon: '🔗' },
  { label: 'Model', value: 'Gemma', icon: '✨' },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const [serverStatus, setServerStatus] = useState('checking');

  useEffect(() => {
    checkHealth()
      .then(() => setServerStatus('online'))
      .catch(() => setServerStatus('offline'));
  }, []);

  return (
    <div className="space-y-8 pt-2">
      {/* Header with Status */}
      <div className="animate-fade-in">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-blue to-accent-cyan flex items-center justify-center text-white text-xl shadow-lg shadow-accent-blue/20">
            🏏
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Welcome to <span className="gradient-text">CricketIQ</span>
            </h1>
            <p className="text-text-secondary text-sm mt-0.5">Transforming Cricket Data into Fan Intelligence using Gemma</p>
          </div>
        </div>
      </div>

      {/* Status Bar */}
      <div className="glass-card p-4 flex items-center justify-between flex-wrap gap-4 animate-fade-in" style={{ animationDelay: '0.1s' }}>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className={`w-2.5 h-2.5 rounded-full ${
              serverStatus === 'online' ? 'bg-success animate-pulse' :
              serverStatus === 'offline' ? 'bg-error' : 'bg-warning animate-pulse'
            }`} />
            <span className="text-sm font-medium text-text-secondary">
              Backend: <span className={
                serverStatus === 'online' ? 'text-success' :
                serverStatus === 'offline' ? 'text-error' : 'text-warning'
              }>{serverStatus === 'online' ? 'Connected' : serverStatus === 'offline' ? 'Offline' : 'Checking...'}</span>
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-sm text-text-muted">
            <span>Ollama + Gemma</span>
            <span className="text-border-secondary">•</span>
            <span>Local AI</span>
          </div>
        </div>

        {serverStatus === 'offline' && (
          <p className="text-xs text-warning">
            Start backend: <code className="bg-bg-card px-2 py-0.5 rounded text-text-accent font-mono">cd backend && npm run dev</code>
          </p>
        )}
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 animate-fade-in" style={{ animationDelay: '0.15s' }}>
        {stats.map((stat) => (
          <div key={stat.label} className="glass-card p-4 text-center group">
            <div className="text-2xl mb-1 group-hover:scale-110 transition-transform duration-300">{stat.icon}</div>
            <div className="text-xl font-bold text-text-primary">{stat.value}</div>
            <div className="text-xs text-text-muted mt-0.5">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {features.map((feature, i) => (
          <button
            key={feature.path}
            id={`feature-${feature.path.slice(1)}`}
            onClick={() => navigate(feature.path)}
            className={`glass-card p-6 text-left group cursor-pointer ${feature.borderGlow} animate-fade-in-up`}
            style={{ animationDelay: `${0.2 + i * 0.1}s`, animationFillMode: 'backwards' }}
          >
            <div className="flex items-start gap-4">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                {feature.icon}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-text-primary text-base mb-1.5 group-hover:text-accent-blue transition-colors">
                  {feature.title}
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed mb-3">
                  {feature.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {feature.examples.map((ex) => (
                    <span key={ex} className="text-xs bg-bg-input border border-border-primary rounded-md px-2 py-1 text-text-muted">
                      {ex}
                    </span>
                  ))}
                </div>
              </div>
              <svg className="w-5 h-5 text-text-muted group-hover:text-accent-blue group-hover:translate-x-1 transition-all flex-shrink-0 mt-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </div>
          </button>
        ))}
      </div>

      {/* Architecture Preview */}
      <div className="glass-card p-6 animate-fade-in" style={{ animationDelay: '0.6s', animationFillMode: 'backwards' }}>
        <h3 className="font-semibold text-text-primary text-base mb-4 flex items-center gap-2">
          <span className="text-lg">🏗️</span> Architecture
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-bg-input rounded-xl p-4 border border-border-primary">
            <div className="text-xs font-semibold text-accent-blue uppercase tracking-wider mb-2">Frontend</div>
            <p className="text-sm text-text-secondary">React + Vite + Tailwind CSS</p>
            <div className="flex gap-2 mt-2">
              <span className="tag tag-blue">React 19</span>
              <span className="tag tag-violet">Vite 8</span>
            </div>
          </div>
          <div className="bg-bg-input rounded-xl p-4 border border-border-primary">
            <div className="text-xs font-semibold text-accent-emerald uppercase tracking-wider mb-2">Backend</div>
            <p className="text-sm text-text-secondary">Node.js + Express REST API</p>
            <div className="flex gap-2 mt-2">
              <span className="tag tag-green">Express 5</span>
              <span className="tag tag-green">Node.js</span>
            </div>
          </div>
          <div className="bg-bg-input rounded-xl p-4 border border-border-primary">
            <div className="text-xs font-semibold text-accent-amber uppercase tracking-wider mb-2">AI Engine</div>
            <p className="text-sm text-text-secondary">Ollama + Gemma (Local LLM)</p>
            <div className="flex gap-2 mt-2">
              <span className="tag tag-amber">Gemma 3</span>
              <span className="tag tag-amber">Ollama</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
