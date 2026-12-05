import type { Request, Response } from 'express';
import mongoose, { type HydratedDocument } from 'mongoose';

import Post, { type IPost } from '../models/postModel.js';
import Like from '../models/likeModel.js';
import Comment from '../models/commentsModel.js';
import Follow from '../models/followModel.js';
import Notification from '../models/notificationModel.js';
import { saveImage, deleteImage } from '../utils/saveImage.js';

const withStats = async (posts: HydratedDocument<IPost>[], userId?: string) => {
  const ids = posts.map((p) => p._id);

  const [likes, comments, myLikes] = await Promise.all([
    Like.aggregate([
      { $match: { post: { $in: ids } } },
      { $group: { _id: '$post', count: { $sum: 1 } } },
    ]),
    Comment.aggregate([
      { $match: { post: { $in: ids } } },
      { $group: { _id: '$post', count: { $sum: 1 } } },
    ]),
    Like.find({ post: { $in: ids }, user: userId }).select('post'),
  ]);
  // likes = [
  //   {_id: A, count: 3}
  // ]

  const likesMap = new Map(
    likes.map((l) => [String(l._id), l.count as number]),
  );
  const commentsMap = new Map(
    comments.map((c) => [String(c._id), c.count as number]),
  );
  const likedSet = new Set(myLikes.map((c) => String(c.post)));
  // { _id: A, caption: "", likesCount: 3, commentsCount: 2, isLiked: true}

  return posts.map((p) => {
    const id = String(p._id);
    return {
      ...p.toObject(),
      likesCount: likesMap.get(id) ?? 0,
      commentsCount: commentsMap.get(id) ?? 0,
      isLiked: likedSet.has(id),
    };
  });
};

export const createPost = async (req: Request, res: Response) => {
  if (!req.file) {
    res.status(400).json({
      message: 'Image is required',
      errors: { image: 'Image is required' },
    });
    return;
  }

  const url = await saveImage(req.file.buffer);

  const post = await Post.create({
    author: req.userId,
    media: [{ url, type: 'image' }],
    caption: req.body?.caption,
  });

  await post.populate('author', 'username fullName avatar');

  res.status(201).json({
    post: (await withStats([post], req.userId))[0],
  });
};

// GET /api/posts
// Get posts with cursor-based pagination
export const getFeed = async (req: Request, res: Response): Promise<void> => {
  const limit = Math.min(Math.max(Number(req.query.limit) || 10, 1), 50);
  const cursor = req.query.cursor;
  const following = await Follow.find({ follower: req.userId }).distinct(
    'following',
  );

  const filter: mongoose.QueryFilter<IPost> = {
    author: { $in: [...following, req.userId as string] },
  };
  if (typeof cursor === 'string') {
    filter._id = { $lt: cursor };
  }

  const posts = await Post.find(filter)
    .sort({ _id: -1 })
    .limit(limit + 1)
    .populate('author', 'username fullName avatar');

  const hasMore = posts.length > limit;
  if (hasMore) posts.pop();

  res.json({
    posts: await withStats(posts, req.userId),
    nextCursor: hasMore ? String(posts[posts.length - 1]._id) : null,
  });
};

export const getExplorePosts = async (_req: Request, res: Response) => {
  const posts = await Post.aggregate([
    { $sample: { size: 30 } },
    { $project: { media: 1 } },
  ]);
  res.json({ posts });
};

export const getPostById = async (req: Request, res: Response) => {
  const post = await Post.findById(req.params.id).populate(
    'author',
    'username fullName avatar',
  );
  if (!post) {
    res.status(404).json({ message: 'Post not found' });
    return;
  }
  res.json({ post: (await withStats([post], req.userId))[0] });
};
export const updatePost = async (req: Request, res: Response) => {
  const caption = req.body?.caption;

  if (typeof caption !== 'string') {
    res.status(400).json({
      message: 'Validation failed',
      errors: { caption: 'Caption must be a string' },
    });
    return;
  }

  const post = await Post.findOneAndUpdate(
    { _id: req.params.id, author: req.userId },
    { caption },
    { returnDocument: 'after', runValidators: true },
  ).populate('author', 'username fullName avatar');
  if (!post) {
    res.status(404).json({
      message: 'Post not found',
    });
    return;
  }
  res.json({ post: (await withStats([post], req.userId))[0] });
};

export const deletePost = async (req: Request, res: Response) => {
  const post = await Post.findOneAndDelete({
    _id: req.params.id,
    author: req.userId,
  });
  if (!post) {
    res.status(404).json({
      message: 'Post not found',
    });
    return;
  }
  await Promise.all([
    Like.deleteMany({ post: post._id }),
    Comment.deleteMany({ post: post._id }),
    Notification.deleteMany({ post: post._id }),
    ...post.media.map((m) => deleteImage(m.url)),
  ]);
  res.json({ message: 'Post deleted' });
};
