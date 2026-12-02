import { Router } from 'express';
import {
  getProgress,
  toggleTopic,
  syncProgress,
  resetProgress,
} from '../controllers/progress.controller.js';
import { requireSession } from '../middleware/requireSession.js';

const router = Router();

router.get('/:userId', requireSession, getProgress);
router.post('/toggle', requireSession, toggleTopic);
router.post('/sync', requireSession, syncProgress);
router.post('/reset/:userId', requireSession, resetProgress);

export default router;
