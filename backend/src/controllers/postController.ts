import type { Request, Response } from 'express';
import mongoose from 'mongoose';

import Post from '../models/postModel.js';
import type { IMedia, IPost } from '../models/postModel.js';

const isValidMedia = (media: unknown): media is IMedia[] => {
  return (
    Array.isArray(media) &&
    media.length > 0 &&
    media.every(
      (item) =>
        typeof item === 'object' &&
        item !== null &&
        typeof item.url === 'string' &&
        item.url.trim().length > 0 &&
        (item.type === 'image' || item.type === 'video'),
    )
  );
};

export const createPost = async (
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

    const { media, caption } = req.body;

    if (!isValidMedia(media)) {
      res.status(400).json({
        message: 'At least one valid media item is required',
      });
      return;
    }

    if (caption !== undefined && typeof caption !== 'string') {
      res.status(400).json({
        message: 'Caption must be a string',
      });
      return;
    }

    const post = await Post.create({
      author: new mongoose.Types.ObjectId(req.userId),
      media,
      caption,
    });

    await post.populate('author', 'username fullname');

    res.status(201).json({
      message: 'Post created successfully',
      post,
    });
  } catch (error) {
    if (error instanceof mongoose.Error && error.name === 'ValidationError') {
      res.status(400).json({
        message: 'Validation error',
      });
      return;
    }

    console.error('Create post error:', error);

    res.status(500).json({
      message: 'Internal server error',
    });
  }
};

// GET /api/posts
// Get posts with cursor-based pagination
export const getAllPosts = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const rawLimit = req.query.limit;
    const rawCursor = req.query.cursor;

    const parsedLimit = typeof rawLimit === 'string' ? Number(rawLimit) : 10;

    if (!Number.isInteger(parsedLimit) || parsedLimit < 1 || parsedLimit > 50) {
      res.status(400).json({
        message: 'Limit must be a number between 1 and 50',
      });
      return;
    }

    if (rawCursor !== undefined && typeof rawCursor !== 'string') {
      res.status(400).json({
        message: 'Invalid cursor',
      });
      return;
    }

    const filter: mongoose.QueryFilter<IPost> = {};

    if (typeof rawCursor === 'string') {
      if (!mongoose.Types.ObjectId.isValid(rawCursor)) {
        res.status(400).json({
          message: 'Invalid cursor',
        });
        return;
      }

      const cursorPost = await Post.findById(rawCursor);

      if (!cursorPost || !cursorPost.createdAt) {
        res.status(400).json({
          message: 'Cursor post not found',
        });
        return;
      }

      filter.$or = [
        { createdAt: { $lt: cursorPost.createdAt } },
        {
          createdAt: cursorPost.createdAt,
          _id: { $lt: cursorPost._id },
        },
      ];
    }

    const posts = await Post.find(filter)
      .sort({ createdAt: -1, _id: -1 })
      .limit(parsedLimit + 1)
      .populate('author', 'username fullname');

    const hasMore = posts.length > parsedLimit;

    if (hasMore) {
      posts.pop();
    }

    const lastPost = posts[posts.length - 1];

    res.status(200).json({
      posts,
      pagination: {
        limit: parsedLimit,
        hasMore,
        nextCursor: hasMore && lastPost ? lastPost._id.toString() : null,
      },
    });
  } catch (error) {
    console.error('Get posts error:', error);

    res.status(500).json({
      message: 'Internal server error',
    });
  }
};

export const getPostById = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const id = req.params.id;

    if (typeof id !== 'string' || !mongoose.Types.ObjectId.isValid(id)) {
      res.status(400).json({
        message: 'Invalid post ID',
      });
      return;
    }

    const post = await Post.findById(id).populate(
      'author',
      'username fullname',
    );

    if (!post) {
      res.status(404).json({
        message: 'Post not found',
      });
      return;
    }

    res.status(200).json({
      post,
    });
  } catch (error) {
    console.error('Get post error:', error);

    res.status(500).json({
      message: 'Internal server error',
    });
  }
};

export const updatePost = async (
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

    const id = req.params.id;

    if (typeof id !== 'string' || !mongoose.Types.ObjectId.isValid(id)) {
      res.status(400).json({
        message: 'Invalid post ID',
      });
      return;
    }

    const { media, caption } = req.body;

    const updates: {
      media?: IMedia[];
      caption?: string;
    } = {};

    if (media !== undefined) {
      if (!isValidMedia(media)) {
        res.status(400).json({
          message: 'Media must be a non-empty array of valid media items',
        });
        return;
      }

      updates.media = media;
    }

    if (caption !== undefined) {
      if (typeof caption !== 'string') {
        res.status(400).json({
          message: 'Caption must be a string',
        });
        return;
      }

      updates.caption = caption;
    }

    if (Object.keys(updates).length === 0) {
      res.status(400).json({
        message: 'No fields provided for update',
      });
      return;
    }

    const post = await Post.findOneAndUpdate(
      {
        _id: id,
        author: new mongoose.Types.ObjectId(req.userId),
      },
      updates,
      {
        new: true,
        runValidators: true,
      },
    ).populate('author', 'username fullname');

    if (!post) {
      res.status(404).json({
        message: 'Post not found or you are not the owner',
      });
      return;
    }

    res.status(200).json({
      message: 'Post updated successfully',
      post,
    });
  } catch (error) {
    if (error instanceof mongoose.Error && error.name === 'ValidationError') {
      res.status(400).json({
        message: 'Validation error',
      });
      return;
    }

    console.error('Update post error:', error);

    res.status(500).json({
      message: 'Internal server error',
    });
  }
};

export const deletePost = async (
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

    const id = req.params.id;

    if (typeof id !== 'string' || !mongoose.Types.ObjectId.isValid(id)) {
      res.status(400).json({
        message: 'Invalid post ID',
      });
      return;
    }

    const post = await Post.findOneAndDelete({
      _id: id,
      author: new mongoose.Types.ObjectId(req.userId),
    });

    if (!post) {
      res.status(404).json({
        message: 'Post not found or you are not the owner',
      });
      return;
    }

    res.status(200).json({
      message: 'Post deleted successfully',
    });
  } catch (error) {
    console.error('Delete post error:', error);

    res.status(500).json({
      message: 'Internal server error',
    });
  }
};
