import styles from './Profile.module.scss';
import { useState } from 'react';

import ProfileHeader from './ProfileHeader/ProfileHeader';
import ProfilePosts from './ProfilePosts/ProfilePosts';
import PostModal from './PostModal/PostModal';

import type { Post } from './types.ts';

import post1 from '../../assets/images/posts/post1_1.png';
import post2 from '../../assets/images/posts/post2_2.png';
import post3 from '../../assets/images/posts/post-3.jpg';
import post4 from '../../assets/images/posts/post4_4.png';
import post5 from '../../assets/images/posts/post5_5.png';
import post6 from '../../assets/images/posts/post6_6.png';
import coachAvatar from '../../assets/images/Avatars/coach.jpg';
import societyAvatar from '../../assets/images/Avatars/fsssociety.jpg';

const posts: Post[] = [
  {
    id: 1,
    image: post1,
    caption:
      'A project with the participation of IT Career Hub graduates will be presented at Web Summit 2024 in Lisbon! 🚀',
    date: '1 day',
    likes: 25,
    comments: [
      {
        id: 1,
        username: 'coach.tonia',
        avatar: coachAvatar,
        text: 'Wow, this is really amazing!',
        time: '23 h',
        likes: 3,
      },
      {
        id: 2,
        username: 'fsssociety',
        avatar: societyAvatar,
        text: 'This is really great!',
        time: '23 h',
        likes: 3,
      },
    ],
  },
  {
    id: 2,
    image: post2,
    caption:
      'What kind of bonuses do our students get? 💻 Equipment, gadgets and everything you need to start your IT journey!',
    date: '2 days',
    likes: 18,
    comments: [],
  },
  {
    id: 3,
    image: post3,
    caption:
      'Get a practical guide on how to find a job in Germany! Learn how to prepare your CV, write a cover letter and stand out to employers. 📚',
    date: '3 days',
    likes: 32,
    comments: [],
  },
  {
    id: 4,
    image: post4,
    caption:
      'Interested in IT but think it is boring and difficult? 🤔 Become a Data Analyst in just 10 months and discover that IT is easier than you think!',
    date: '4 days',
    likes: 14,
    comments: [],
  },
  {
    id: 5,
    image: post5,
    caption:
      'Meet our team! ❤️ We are here to support you, answer your questions and help you take the first step towards your new career.',
    date: '5 days',
    likes: 41,
    comments: [],
  },
  {
    id: 6,
    image: post6,
    caption:
      'A project with the participation of IT Career Hub graduates will be presented at Web Summit 2024 in Lisbon! A proud moment for our community. 🎉',
    date: '6 days',
    likes: 27,
    comments: [],
  },
];

export default function Profile() {
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  return (
    <div className={styles.profile}>
      <ProfileHeader />

      <ProfilePosts
        posts={posts}
        onPostClick={(post) => setSelectedPost(post)}
      />
      {selectedPost && (
        <PostModal
          post={selectedPost}
          onClose={() => setSelectedPost(null)}
        />
      )}
    </div>
  );
}
