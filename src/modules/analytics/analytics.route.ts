import { Router } from 'express';
import { getDashboardStats } from './analytics.controller';
import { protect } from '../../middlewares/auth';

const router = Router();

// Endpoint: GET /api/v1/analytics/dashboard
router.get('/dashboard', protect, getDashboardStats);

export default router;