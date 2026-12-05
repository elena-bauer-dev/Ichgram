import type { Request, Response } from 'express';

import User from '../models/userModel.js';
import Post from '../models/postModel.js';

// GET /api/search/users?q=elena
export const searchUsers = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const query = req.query.q;

    if (typeof query !== 'string' || !query.trim()) {
      res.status(400).json({ message: 'Search query is required' });
      return;
    }

    const searchTerm = query.trim();

    if (searchTerm.length > 50) {
      res.status(400).json({ message: 'Search query is too long' });
      return;
    }

    const regex = new RegExp(
      searchTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
      'i',
    );

    const users = await User.find({
      $or: [{ username: regex }, { fullName: regex }],
    })
      .select('username fullName avatar')
      .limit(20)
      .sort({ username: 1 });

    res.status(200).json({
      results: users,
      count: users.length,
    });
  } catch (error) {
    console.error('Search users error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// GET /api/search/posts?q=travel
export const searchPosts = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const query = req.query.q;

    if (typeof query !== 'string' || !query.trim()) {
      res.status(400).json({ message: 'Search query is required' });
      return;
    }

    const searchTerm = query.trim();

    if (searchTerm.length > 100) {
      res.status(400).json({ message: 'Search query is too long' });
      return;
    }

    const regex = new RegExp(
      searchTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
      'i',
    );

    const posts = await Post.find({ caption: regex })
      .populate('author', 'username fullName avatar')
      .sort({ createdAt: -1 })
      .limit(20);

    res.status(200).json({
      results: posts,
      count: posts.length,
    });
  } catch (error) {
    console.error('Search posts error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};
