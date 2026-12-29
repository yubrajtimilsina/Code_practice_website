import express from 'express';
import { role } from '../../../middlewares/roleMiddleware.js';
import {
  getUserBadges,
  getAllBadges,
  getBadgesByCategory,
  getBadgeLeaderboard,
  awardBadgeManually,
  createBadge
} from '../controller/badgeController.js';

const router = express.Router();

// Public routes (no auth required for badges info)
router.get('/all', getAllBadges);
router.get('/category/:category', getBadgesByCategory);
router.get('/leaderboard', getBadgeLeaderboard);

// Protected routes (auth already applied from protected.js)
router.get('/my-badges', getUserBadges);
router.post('/award', role('admin', 'super-admin'), awardBadgeManually);
router.post('/create', role('admin', 'super-admin'), createBadge);

export default router;
