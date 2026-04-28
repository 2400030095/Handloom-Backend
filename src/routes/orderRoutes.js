import { Router } from 'express';
import { requireAuth } from '../middleware/authMiddleware.js';
import { createOrder, getOrders } from '../controllers/orderController.js';

const router = Router();

router.get('/', requireAuth, getOrders);
router.post('/', requireAuth, createOrder);

export default router;
