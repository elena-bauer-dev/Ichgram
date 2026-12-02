import { Router } from 'express';

import {
  followUser,
  unfollowUser,
  getFollowers,
  getFollowing,
} from '../controllers/followController.js';

import authMiddleware from '../middlewares/authMiddleware.js';

const router = Router();

router.use(authMiddleware);

router.post('/:userId', followUser);

router.delete('/:userId', unfollowUser);

router.get('/:userId/followers', getFollowers);

router.get('/:userId/following', getFollowing);

export default router;
