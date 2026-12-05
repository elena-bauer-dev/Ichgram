import { Router } from 'express';

import {
  createPost,
  getFeed,
  getExplorePosts,
  getPostById,
  updatePost,
  deletePost,
} from '../controllers/postController.js';

import { upload } from '../middlewares/uploadMiddleware.js'

import authMiddleware from '../middlewares/authMiddleware.js';

const router = Router();

router.use(authMiddleware);

router.get('/', getFeed);

router.get('/explore', getExplorePosts);

router.post('/', upload.single('image'), createPost);

router.get('/:id', getPostById);

router.patch('/:id', updatePost);

router.delete('/:id', deletePost);

export default router;
