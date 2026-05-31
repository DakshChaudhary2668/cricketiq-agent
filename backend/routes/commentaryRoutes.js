/**
 * ──────────────────────────────────────────────
 * Commentary Routes
 * ──────────────────────────────────────────────
 * POST /api/commentary/analyze - Analyze cricket commentary
 */

import { Router } from 'express';
import { handleCommentaryAnalysis } from '../controllers/commentaryController.js';

const router = Router();

// POST /api/commentary/analyze — Analyze cricket commentary text
router.post('/analyze', handleCommentaryAnalysis);

export default router;
