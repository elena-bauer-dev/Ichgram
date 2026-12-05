import type { Request, Response } from 'express';
import mongoose from 'mongoose';

import Notification from '../models/notificationModel.js';
import { notify } from '../utils/notify.js'

import Like from '../models/likeModel.js';
import Post from '../models/postModel.js';

// POST /api/likes/:postId
// Like a post
export const likePost = async (req: Request, res: Response): Promise<void> => {
  try {
    if (!req.userId) {
      res.status(401).json({
        message: 'Authentication required',
      });
      return;
    }

    const postId = req.params.postId;

    if (
      typeof postId !== 'string' ||
      !mongoose.Types.ObjectId.isValid(postId)
    ) {
      res.status(400).json({
        message: 'Invalid post ID',
      });
      return;
    }

    const post = await Post.findById(postId);

    if (!post) {
      res.status(404).json({
        message: 'Post not found',
      });
      return;
    }

    const existingLike = await Like.findOne({
      user: req.userId,
      post: postId,
    });

    if (existingLike) {
      res.status(409).json({
        message: 'You have already liked this post',
      });
      return;
    }

    const like = await Like.create({
      user: req.userId,
      post: postId,
    });
    await notify({
      recipient: post.author.toString(),
      sender: req.userId,
      type: 'like',
      post: postId,
    })

    res.status(201).json({
      message: 'Post liked successfully',
      like,
    });
  } catch (error) {
    if (
      error instanceof mongoose.mongo.MongoServerError &&
      error.code === 11000
    ) {
      res.status(409).json({
        message: 'You have already liked this post',
      });
      return;
    }

    console.error('Like post error:', error);

    res.status(500).json({
      message: 'Internal server error',
    });
  }
};

// DELETE /api/likes/:postId
// Unlike a post
export const unlikePost = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    if (!req.userId) {
      res.status(401).json({
        message: 'Authentication required',
      });
      return;
    }

    const postId = req.params.postId;

    if (
      typeof postId !== 'string' ||
      !mongoose.Types.ObjectId.isValid(postId)
    ) {
      res.status(400).json({
        message: 'Invalid post ID',
      });
      return;
    }

    const like = await Like.findOneAndDelete({
      user: req.userId,
      post: postId,
    });

    if (!like) {
      res.status(404).json({
        message: 'Like not found',
      });
      return;
    }

    await Notification.deleteOne({
      sender: req.userId,
      post: postId,
      type: 'like',
    })

    res.status(200).json({
      message: 'Post unliked successfully',
    });
  } catch (error) {
    console.error('Unlike post error:', error);

    res.status(500).json({
      message: 'Internal server error',
    });
  }
};

// GET /api/likes/:postId
// Get users who liked a post
export const getPostLikes = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const postId = req.params.postId;

    if (
      typeof postId !== 'string' ||
      !mongoose.Types.ObjectId.isValid(postId)
    ) {
      res.status(400).json({
        message: 'Invalid post ID',
      });
      return;
    }

    const post = await Post.findById(postId);

    if (!post) {
      res.status(404).json({
        message: 'Post not found',
      });
      return;
    }

    const [likes, totalLikes] = await Promise.all([
      Like.find({ post: postId })
        .populate('user', 'username fullName avatar')
        .sort({ createdAt: -1 }),

      Like.countDocuments({ post: postId }),
    ]);

    res.status(200).json({
      totalLikes,
      likes,
    });
  } catch (error) {
    console.error('Get post likes error:', error);

    res.status(500).json({
      message: 'Internal server error',
    });
  }
};

// GET /api/likes/:postId/status
// Check whether the current user liked a post
export const getLikeStatus = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    if (!req.userId) {
      res.status(401).json({
        message: 'Authentication required',
      });
      return;
    }

    const postId = req.params.postId;

    if (
      typeof postId !== 'string' ||
      !mongoose.Types.ObjectId.isValid(postId)
    ) {
      res.status(400).json({
        message: 'Invalid post ID',
      });
      return;
    }

    const like = await Like.exists({
      user: req.userId,
      post: postId,
    });

    res.status(200).json({
      isLiked: Boolean(like),
    });
  } catch (error) {
    console.error('Get like status error:', error);

    res.status(500).json({
      message: 'Internal server error',
    });
  }
};
