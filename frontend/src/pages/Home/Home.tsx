import styles from './Home.module.scss';
import { useEffect, useState } from 'react';

import PostCard from '../../components/layersComponents/PostCard/PostCard';
import CheckIcon from '../../components/AllUpdates/CheckIcon';

import { useAppDispatch, useAppSelector } from '../../app/hooks';

import {
  fetchFeed,
  selectPosts,
  selectPostsLoading,
} from '../../features/posts/postsSlice';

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

  const [activeCommentsPostId, setActiveCommentsPostId] = useState<
    string | null
  >(null);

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

  const formatPostTime = (date: string) => {
    const diff = Date.now() - new Date(date).getTime();

    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days > 0) return `${days}d`;
    if (hours > 0) return `${hours}h`;
    if (minutes > 0) return `${minutes}m`;

    return 'just now';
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
              comments={[]}
              commentsCount={post.commentsCount}
              isCommentsOpen={activeCommentsPostId === post._id}
              isFollowing={followingIds.includes(post.author._id)}
              showFollow={!isOwnPost}
              onFollow={() => handleFollow(post.author._id)}
              onLike={() => {}}
              onComment={() =>
                setActiveCommentsPostId((prev) =>
                  prev === post._id ? null : post._id,
                )
              }
              onAddComment={() => {}}
            />
          );
        })}
      </div>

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
