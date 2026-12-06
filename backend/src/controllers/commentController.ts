import type { Request, Response } from 'express';
import mongoose from 'mongoose';

import Notification from '../models/notificationModel.js';
import { notify } from '../utils/notify.js';

import Comment from '../models/commentsModel.js';
import Post from '../models/postModel.js';

export const createComment = async (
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
    const { text, parentComment } = req.body ?? {};

    if (
      typeof postId !== 'string' ||
      !mongoose.Types.ObjectId.isValid(postId)
    ) {
      res.status(400).json({
        message: 'Invalid post ID',
      });
      return;
    }

    if (typeof text !== 'string' || !text.trim()) {
      res.status(400).json({
        message: 'Comment text is required',
      });
      return;
    }

    if (text.trim().length > 1000) {
      res.status(400).json({
        message: 'Comment cannot exceed 1000 characters',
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

    let parent: typeof Comment.prototype | null = null;
    if (parentComment !== undefined && parentComment !== null) {
      if (
        typeof parentComment !== 'string' ||
        !mongoose.Types.ObjectId.isValid(parentComment)
      ) {
        res.status(400).json({
          message: 'Invalid parent comment ID',
        });
        return;
      }

      parent = await Comment.findOne({
        _id: parentComment,
        post: postId,
      });

      if (!parent) {
        res.status(404).json({
          message: 'Parent comment not found',
        });
        return;
      }
    }

    const comment = await Comment.create({
      author: req.userId,
      post: postId,
      text: text.trim(),
      parentComment: parentComment ?? null,
    });
    await notify({
      recipient: parent ? parent.author.toString() : post.author.toString(),
      sender: req.userId,
      type: parent ? 'reply' : 'comment',
      post: postId,
      comment: comment._id.toString(),
    });
    await comment.populate('author', 'username fullName avatar');

    res.status(201).json({
      message: 'Comment created successfully',
      comment,
    });
  } catch (error) {
    console.error('Create comment error:', error);

    res.status(500).json({
      message: 'Internal server error',
    });
  }
};

// GET /api/comments/:postId
// Get top-level comments of a post
export const getPostComments = async (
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

    const comments = await Comment.find({
      post: postId,
      parentComment: null,
    })
      .populate('author', 'username fullName avatar')
      .sort({ createdAt: -1 });

    res.status(200).json({
      totalComments: comments.length,
      comments,
    });
  } catch (error) {
    console.error('Get post comments error:', error);

    res.status(500).json({
      message: 'Internal server error',
    });
  }
};

export const getCommentReplies = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const commentId = req.params.commentId;

    if (
      typeof commentId !== 'string' ||
      !mongoose.Types.ObjectId.isValid(commentId)
    ) {
      res.status(400).json({
        message: 'Invalid comment ID',
      });
      return;
    }

    const parentComment = await Comment.findById(commentId);

    if (!parentComment) {
      res.status(404).json({
        message: 'Comment not found',
      });
      return;
    }

    const replies = await Comment.find({
      parentComment: commentId,
    })
      .populate('author', 'username fullName avatar')
      .sort({ createdAt: 1 });

    res.status(200).json({
      totalReplies: replies.length,
      replies,
    });
  } catch (error) {
    console.error('Get comment replies error:', error);

    res.status(500).json({
      message: 'Internal server error',
    });
  }
};

export const deleteComment = async (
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

    const commentId = req.params.commentId;

    if (
      typeof commentId !== 'string' ||
      !mongoose.Types.ObjectId.isValid(commentId)
    ) {
      res.status(400).json({
        message: 'Invalid comment ID',
      });
      return;
    }

    const comment = await Comment.findOneAndDelete({
      _id: commentId,
      author: req.userId,
    });

    if (!comment) {
      res.status(404).json({
        message: 'Comment not found or you are not the author',
      });
      return;
    }

    await Promise.all([
      Comment.deleteMany({ parentComment: comment._id }),
      Notification.deleteOne({ comment: comment._id }),
    ]);

    res.status(200).json({
      message: 'Comment deleted successfully',
    });
  } catch (error) {
    console.error('Delete comment error:', error);

    res.status(500).json({
      message: 'Internal server error',
    });
  }
};
