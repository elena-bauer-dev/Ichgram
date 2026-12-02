import { Router } from 'express';

import { searchUsers, searchPosts } from '../controllers/searchController.js';

import authMiddleware from '../middlewares/authMiddleware.js';

const router = Router();

router.use(authMiddleware);

router.get('/users', searchUsers);
router.get('/posts', searchPosts);

export default router;
