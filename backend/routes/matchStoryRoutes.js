/**
 * ──────────────────────────────────────────────
 * Match Story Routes
 * ──────────────────────────────────────────────
 * POST /api/match-story - Generate narrative match stories
 */

import { Router } from 'express';
import { handleMatchStory } from '../controllers/matchStoryController.js';

const router = Router();

// POST /api/match-story — Generate a narrative match story
router.post('/', handleMatchStory);

export default router;
