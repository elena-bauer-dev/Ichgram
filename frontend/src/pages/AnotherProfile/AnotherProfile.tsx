import styles from './AnotherProfile.module.scss';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import usePostInteractions from '../../hooks/usePostInteractions';
import ichLogo from '../../assets/icons/navigation/ich-logo.svg';

import ProfileHeader from './ProfileHeader/ProfileHeader';
import ProfilePosts from './ProfilePosts/ProfilePosts';
import PostModal from './PostModal/PostModal';

import { nikitaProfile } from './profileData.ts';

export default function AnotherProfile() {
  const {
    posts,
    likedPostIds,
    handleLike,
    handleCommentLike,
    handleAddComment,
  } = usePostInteractions(nikitaProfile.posts);

  const [isFollowing, setIsFollowing] = useState(false);

  const followersCount = nikitaProfile.followers + (isFollowing ? 1 : 0);

  const handleToggleFollow = () => {
    setIsFollowing((prev) => !prev);
  };

  const [selectedPostId, setSelectedPostId] = useState<number | null>(null);

  const selectedPost = posts.find((post) => post.id === selectedPostId);

  const navigate = useNavigate();

  const handleMessage = () => {
    navigate('/messages');
  };

  return (
    <div className={styles.profile}>
      <ProfileHeader
        profile={{
          ...nikitaProfile,
          followers: followersCount,
        }}
        isFollowing={isFollowing}
        onToggleFollow={handleToggleFollow}
        onMessage={handleMessage}
      />

      <ProfilePosts
        posts={posts}
        onPostClick={(post) => setSelectedPostId(post.id)}
      />

      {selectedPost && (
        <PostModal
          post={selectedPost}
          username={nikitaProfile.username}
          avatar={nikitaProfile.avatar}
          isLiked={likedPostIds.includes(selectedPost.id)}
          onClose={() => setSelectedPostId(null)}
          onLike={() => handleLike(selectedPost.id)}
          onCommentLike={handleCommentLike}
          onAddComment={(postId, text) =>
            handleAddComment(postId, text, {
              username: 'itcareerhub',
              avatar: ichLogo,
            })
          }
        />
      )}
    </div>
  );
}
