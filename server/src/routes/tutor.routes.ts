import { Router } from 'express';
import { askTutor } from '../controllers/tutor.controller.js';

const router = Router();
router.post('/ask', askTutor);

export default router;
