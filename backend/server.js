/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║                   CricketIQ Agent Server                    ║
 * ║  Transform cricket data into fan intelligence using Gemma   ║
 * ╚══════════════════════════════════════════════════════════════╝
 *
 * Entry point for the Express application. Sets up:
 *  - Environment variables via dotenv
 *  - CORS for cross-origin React frontend
 *  - JSON body parsing
 *  - Request logging via Morgan
 *  - Route mounting for all API endpoints
 *  - Global error handling middleware
 */

import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';

// Route imports
import chatRoutes from './routes/chatRoutes.js';
import commentaryRoutes from './routes/commentaryRoutes.js';
import momentumRoutes from './routes/momentumRoutes.js';
import matchStoryRoutes from './routes/matchStoryRoutes.js';

// Utility imports
import { errorHandler, notFoundHandler } from './utils/errorHandler.js';
import { logger } from './utils/logger.js';

// ── Load environment variables ──────────────────────────────────
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// ── Middleware Stack ────────────────────────────────────────────

// CORS — allow frontend origins defined in .env
const allowedOrigins = (process.env.ALLOWED_ORIGINS || 'http://localhost:5173')
  .split(',')
  .map(origin => origin.trim());

app.use(cors({
  origin: allowedOrigins,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true,
}));

// Parse incoming JSON payloads (limit to 10MB for large commentary data)
app.use(express.json({ limit: '10mb' }));

// HTTP request logger — using 'dev' format for concise colored output
app.use(morgan('dev'));

// ── Health Check ────────────────────────────────────────────────
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'CricketIQ Agent',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
  });
});

// ── API Routes ──────────────────────────────────────────────────
// Each route module handles its own sub-routing
app.use('/api/chat', chatRoutes);
app.use('/api/commentary', commentaryRoutes);
app.use('/api/momentum', momentumRoutes);
app.use('/api/match-story', matchStoryRoutes);

// ── Error Handling ──────────────────────────────────────────────
// Catch 404s for undefined routes
app.use(notFoundHandler);

// Global error handler — must be last middleware
app.use(errorHandler);

// ── Start Server ────────────────────────────────────────────────
app.listen(PORT, () => {
  logger.info(`
  ╔══════════════════════════════════════════════╗
  ║          🏏 CricketIQ Agent Server           ║
  ║──────────────────────────────────────────────║
  ║  Status:  RUNNING                            ║
  ║  Port:    ${String(PORT).padEnd(36)}║
  ║  Model:   ${String(process.env.MODEL_NAME || 'gemma3:4b').padEnd(36)}║
  ║  Ollama:  ${String(process.env.OLLAMA_BASE_URL || 'http://localhost:11434').padEnd(36)}║
  ╚══════════════════════════════════════════════╝
  `);
});

export default app;
