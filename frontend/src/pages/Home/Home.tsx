import styles from './Home.module.scss';
import { useEffect, useState } from 'react';

import PostCard from '../../components/layersComponents/PostCard/PostCard';
import CheckIcon from '../../components/AllUpdates/CheckIcon';

import { useAppDispatch, useAppSelector } from '../../app/hooks';

import {
  fetchFeed,
  postRemoved,
  postUpdated,
  selectPosts,
  selectPostsLoading,
} from '../../features/posts/postsSlice';
import PostModal from '../../components/PostModal/PostModal';
import { apiFetch } from '../../config/apiFetch';
import { formatPostTime } from '../../utils/formatTime';
import type { ApiPost } from '../../types/post';

import {
  fetchFollowing,
  toggleFollow,
  selectFollowingIds,
} from '../../features/follows/followSlice';

import { selectAuth } from '../../features/auth/authSlice';

export default function Home() {
  const dispatch = useAppDispatch();

  const posts = useAppSelector(selectPosts);
  const loading = useAppSelector(selectPostsLoading);
  const followingIds = useAppSelector(selectFollowingIds);
  const { user, token } = useAppSelector(selectAuth);

  const [openPostId, setOpenPostId] = useState<string | null>(null);

  useEffect(() => {
    if (token && user?._id) {
      dispatch(fetchFeed());
      dispatch(fetchFollowing());
    }
  }, [dispatch, token, user?._id]);

  const handleFollow = async (userId: string) => {
    try {
      await dispatch(toggleFollow(userId)).unwrap();
    } catch (error) {
      console.error('Follow request failed:', error);
    }
  };

  const handleLike = async (post: ApiPost) => {
    try {
      await apiFetch(`/api/likes/${post._id}`, {
        method: post.isLiked ? 'DELETE' : 'POST',
      });
      dispatch(
        postUpdated({
          ...post,
          isLiked: !post.isLiked,
          likesCount: post.likesCount + (post.isLiked ? -1 : 1),
        }),
      );
    } catch (error) {
      console.error('Like request failed:', error);
    }
  };

  return (
    <main className={styles.home}>
      <div className={styles.postsGrid}>
        {loading && posts.length === 0 && <p>Loading posts...</p>}

        {!loading && posts.length === 0 && <p>No posts available yet.</p>}

        {posts.map((post) => {
          const image = post.media.find((item) => item.type === 'image');

          if (!image) return null;

          const isOwnPost = post.author._id === user?._id;

          return (
            <PostCard
              key={post._id}
              username={post.author.username}
              avatar={post.author.avatar}
              postTime={formatPostTime(post.createdAt)}
              image={image.url}
              likes={post.likesCount}
              isLiked={post.isLiked}
              caption={post.caption ?? ''}
              commentsCount={post.commentsCount}
              isFollowing={followingIds.includes(post.author._id)}
              showFollow={!isOwnPost}
              onFollow={() => handleFollow(post.author._id)}
              onLike={() => handleLike(post)}
              onOpen={() => setOpenPostId(post._id)}
            />
          );
        })}
      </div>

      {openPostId && (
        <PostModal
          key={openPostId}
          postId={openPostId}
          onClose={() => setOpenPostId(null)}
          onChange={(post) => dispatch(postUpdated(post))}
          onDelete={(postId) => dispatch(postRemoved(postId))}
        />
      )}

      <div className={styles.allUpdates}>
        <CheckIcon className={styles.checkIcon} />

        <h2 className={styles.updatesTitle}>You've seen all the updates</h2>

        <p className={styles.updatesDescription}>
          You have viewed all new publications
        </p>
      </div>
    </main>
  );
}
