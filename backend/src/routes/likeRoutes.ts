import { Router } from 'express';

import {
  likePost,
  unlikePost,
  getPostLikes,
  getLikeStatus,
} from '../controllers/likeController.js';

import authMiddleware from '../middlewares/authMiddleware.js';

const router = Router();

router.use(authMiddleware);

router.post('/:postId', likePost);

router.delete('/:postId', unlikePost);

router.get('/:postId/status', getLikeStatus);

router.get('/:postId', getPostLikes);

export default router;
