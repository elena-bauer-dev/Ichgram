import { useState } from 'react';
import type { Comment, InteractablePost } from '../types/post';

type CommentAuthor = {
  username: string;
  avatar: string;
};

export default function usePostInteractions<T extends InteractablePost>(
  initialPosts: T[],
) {
  const [posts, setPosts] = useState<T[]>(initialPosts);
  const [likedPostIds, setLikedPostIds] = useState<number[]>([]);

  // Like / Unlike post
  const handleLike = (postId: number) => {
    const isLiked = likedPostIds.includes(postId);

    setLikedPostIds((prev) =>
      isLiked ? prev.filter((id) => id !== postId) : [...prev, postId],
    );

    setPosts((prevPosts) =>
      prevPosts.map((post) =>
        post.id === postId
          ? {
              ...post,
              likes: post.likes + (isLiked ? -1 : 1),
            }
          : post,
      ),
    );
  };

  // Like / Unlike comment
  const handleCommentLike = (postId: number, commentId: number) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) =>
        post.id === postId
          ? {
              ...post,
              comments: post.comments.map((comment) =>
                comment.id === commentId
                  ? {
                      ...comment,
                      isLiked: !comment.isLiked,
                      likes: comment.likes + (comment.isLiked ? -1 : 1),
                    }
                  : comment,
              ),
            }
          : post,
      ),
    );
  };

  // Add comment
  const handleAddComment = (
    postId: number,
    text: string,
    author: CommentAuthor,
  ) => {
    const trimmedText = text.trim();

    if (!trimmedText) return;

    const newComment: Comment = {
      id: Date.now(),
      username: author.username,
      avatar: author.avatar,
      text: trimmedText,
      time: 'just now',
      likes: 0,
      isLiked: false,
    };

    setPosts((prevPosts) =>
      prevPosts.map((post) =>
        post.id === postId
          ? {
              ...post,
              comments: [...post.comments, newComment],
            }
          : post,
      ),
    );
  };

  // Delete comment
  const handleDeleteComment = (postId: number, commentId: number) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) =>
        post.id === postId
          ? {
              ...post,
              comments: post.comments.filter(
                (comment) => comment.id !== commentId,
              ),
            }
          : post,
      ),
    );
  };

  return {
    posts,
    setPosts,
    likedPostIds,
    handleLike,
    handleCommentLike,
    handleAddComment,
    handleDeleteComment,
  };
}
