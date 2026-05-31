/**
 * ──────────────────────────────────────────────
 * Chat Routes
 * ──────────────────────────────────────────────
 * POST /api/chat - Send a message to the AI Cricket Chat
 */

import { Router } from 'express';
import { handleChat } from '../controllers/chatController.js';

const router = Router();

// POST /api/chat — AI Cricket Chat conversation
router.post('/', handleChat);

export default router;
