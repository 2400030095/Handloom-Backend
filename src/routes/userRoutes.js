import { Router } from 'express';
import { requireAuth } from '../middleware/authMiddleware.js';
import { createOrUpdateUserProfile, getUserProfile } from '../controllers/userController.js';

const router = Router();

router.get('/:id', requireAuth, getUserProfile);
router.post('/:id', requireAuth, createOrUpdateUserProfile);

export default router;
