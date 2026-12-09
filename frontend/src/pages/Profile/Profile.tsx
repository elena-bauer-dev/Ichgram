import { useEffect } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import styles from './Profile.module.scss';

import ProfileHeader from './ProfileHeader/ProfileHeader';
import ProfilePosts from './ProfilePosts/ProfilePosts';
import PostModal from '../../components/PostModal/PostModal';

import { useAppDispatch, useAppSelector } from '../../app/hooks';
import {
  fetchUserProfile,
  fetchUserPosts,
} from '../../features/users/usersSlice';
import { fetchFollowing } from '../../features/follows/followSlice';
import { apiFetch } from '../../config/apiFetch';

export default function Profile() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { username: paramUsername } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();

  const me = useAppSelector((state) => state.auth.user);
  const { profile, posts, error } = useAppSelector((state) => state.users);

  const username = (paramUsername || me?.username || '').toLowerCase();

  const loadProfile = () => {
    if (!username) return;
    dispatch(fetchUserProfile(username));
    dispatch(fetchUserPosts(username));
  };

  useEffect(loadProfile, [dispatch, username]);

  const openPostId = searchParams.get('post');

  const openPost = (postId: string) => {
    setSearchParams({ post: postId }, { replace: true });
  };

  const closePost = () => {
    setSearchParams({}, { replace: true });
  };

  const isCurrent = profile?.user.username === username;

  if (error && !isCurrent) {
    return <div className={styles.profile}>{error}</div>;
  }

  if (!profile || !isCurrent) {
    return <div className={styles.profile}>Loading...</div>;
  }

  const isMe = me?._id === profile.user._id;

  const handleToggleFollow = async () => {
    try {
      await apiFetch(`/api/follows/${profile.user._id}`, {
        method: profile.isFollowing ? 'DELETE' : 'POST',
      });
      dispatch(fetchUserProfile(username));
      dispatch(fetchFollowing());
    } catch (err) {
      alert((err as Error).message);
    }
  };

  const handleMessage = async () => {
    try {
      const data = await apiFetch<{ conversation: { _id: string } }>(
        `/api/messages/conversations/${profile.user._id}`,
        { method: 'POST' },
      );
      navigate(`/messages?chat=${data.conversation._id}`);
    } catch (err) {
      alert((err as Error).message);
    }
  };

  const gridPosts = posts.map((post) => ({
    _id: post._id,
    image: post.media[0]?.url ?? '',
  }));

  return (
    <div className={styles.profile}>
      <ProfileHeader
        username={profile.user.username}
        fullName={profile.user.fullName}
        avatar={profile.user.avatar}
        bio={profile.user.bio}
        website={profile.user.website}
        postsCount={profile.postsCount}
        followersCount={profile.followersCount}
        followingCount={profile.followingCount}
        isMe={isMe}
        isFollowing={profile.isFollowing}
        onToggleFollow={handleToggleFollow}
        onMessage={handleMessage}
      />

      <ProfilePosts
        posts={gridPosts}
        onPostClick={openPost}
      />

      {openPostId && (
        <PostModal
          key={openPostId}
          postId={openPostId}
          onClose={closePost}
          onDelete={loadProfile}
        />
      )}
    </div>
  );
}
