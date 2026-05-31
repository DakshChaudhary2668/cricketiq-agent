/**
 * ──────────────────────────────────────────────
 * Momentum Routes
 * ──────────────────────────────────────────────
 * POST /api/momentum - Analyze match momentum
 */

import { Router } from 'express';
import { handleMomentum } from '../controllers/momentumController.js';

const router = Router();

// POST /api/momentum — Momentum intelligence analysis
router.post('/', handleMomentum);

export default router;
