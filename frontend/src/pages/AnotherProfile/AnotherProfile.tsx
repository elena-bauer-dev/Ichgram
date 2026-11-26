import styles from './AnotherProfile.module.scss';
import { useState } from 'react';

import ProfileHeader from './ProfileHeader/ProfileHeader';
import ProfilePosts from './ProfilePosts/ProfilePosts';
import PostModal from './PostModal/PostModal';

import type { Post } from '../Profile/types';
import { nikitaProfile } from './profileData.ts';

export default function AnotherProfile() {
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);

  return (
    <div className={styles.profile}>
      <ProfileHeader profile={nikitaProfile} />

      <ProfilePosts
        posts={nikitaProfile.posts}
        onPostClick={(post) => setSelectedPost(post)}
      />

      {selectedPost && (
        <PostModal
          post={selectedPost}
          username={nikitaProfile.username}
          avatar={nikitaProfile.avatar}
          onClose={() => setSelectedPost(null)}
        />
      )}
    </div>
  );
}
