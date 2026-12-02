import { Router } from 'express';
import { requireSession } from '../middleware/requireSession.js';
import { getNote, saveNote, deleteNote } from '../controllers/notes.controller.js';

const router = Router();

router.get('/:userId/:topicId', requireSession, getNote);
router.post('/:userId/:topicId', requireSession, saveNote);
router.delete('/:userId/:topicId', requireSession, deleteNote);

export default router;
