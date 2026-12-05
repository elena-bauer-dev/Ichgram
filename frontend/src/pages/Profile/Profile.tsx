import { useSearchParams } from 'react-router-dom';
import styles from './Profile.module.scss';
import usePostInteractions from '../../hooks/usePostInteractions';
import { useEffect, useState } from 'react';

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
import post7 from '../../assets/images/posts/post_7.png';
import post8 from '../../assets/images/posts/post_8.png';
import post9 from '../../assets/images/posts/post_9.png';
import post10 from '../../assets/images/posts/post_10.png';
import post11 from '../../assets/images/posts/post_11.png';
import coachAvatar from '../../assets/images/Avatars/coach.jpg';
import societyAvatar from '../../assets/images/Avatars/fsssociety.jpg';
import ichLogo from '../../assets/icons/navigation/ich-logo.svg';

const initialPosts: Post[] = [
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
        isLiked: false,
      },
      {
        id: 2,
        username: 'fsssociety',
        avatar: societyAvatar,
        text: 'This is really great!',
        time: '23 h',
        likes: 3,
        isLiked: false,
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
  {
    id: 7,
    image: post7,
    caption:
      'How to learn IT effectively? Set clear goals, practice every day and turn your knowledge into real projects! 💡',
    date: '7 days',
    likes: 21,
    comments: [],
  },
  {
    id: 8,
    image: post8,
    caption:
      'Build a project portfolio that works! Showcase your skills, share real projects and demonstrate what you can do. 💻',
    date: '8 days',
    likes: 28,
    comments: [],
  },
  {
    id: 9,
    image: post9,
    caption:
      'From creative ideas to real products in IT. Explore your creativity, learn new technologies and bring your ideas to life! 🚀',
    date: '9 days',
    likes: 35,
    comments: [],
  },
  {
    id: 10,
    image: post10,
    caption:
      'Balance study, practice and life. Manage your time, stay motivated and keep moving towards your career goals! ✨',
    date: '10 days',
    likes: 19,
    comments: [],
  },
  {
    id: 11,
    image: post11,
    caption:
      'Why study at IT Career Hub? Get hands-on experience, learn from experienced mentors and develop skills for your future in tech! 🎓',
    date: '11 days',
    likes: 31,
    comments: [],
  },
];

export default function Profile() {
  const {
    posts,
    setPosts,
    likedPostIds,
    handleLike,
    handleCommentLike,
    handleAddComment,
  } = usePostInteractions<Post>(initialPosts);
  const [visibleCount, setVisibleCount] = useState(6);
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.innerHeight + window.scrollY;
      const pageHeight = document.documentElement.scrollHeight;

      if (scrollPosition >= pageHeight - 200) {
        setVisibleCount((prev) => Math.min(prev + 6, posts.length));
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [posts.length]);
  const postIdParam = searchParams.get('post');

  const selectedPostId =
    postIdParam && Number.isInteger(Number(postIdParam))
      ? Number(postIdParam)
      : null;

  const selectedPost = posts.find((post) => post.id === selectedPostId);

  const handleDeletePost = (postId: number) => {
    setPosts((prevPosts) => prevPosts.filter((post) => post.id !== postId));

    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        next.delete('post');
        return next;
      },
      { replace: true },
    );
  };

  const handleUpdatePost = (postId: number, caption: string) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) =>
        post.id === postId ? { ...post, caption } : post,
      ),
    );
  };
  return (
    <div className={styles.profile}>
      <ProfileHeader />

      <ProfilePosts
        posts={posts.slice(0, visibleCount)}
        onPostClick={(post) => {
          setSearchParams(
            (prev) => {
              const next = new URLSearchParams(prev);
              next.set('post', String(post.id));
              return next;
            },
            { replace: true },
          );
        }}
      />
      {selectedPost && (
        <PostModal
          post={selectedPost}
          isLiked={likedPostIds.includes(selectedPost.id)}
          onClose={() => {
            setSearchParams((prev) => {
              const next = new URLSearchParams(prev);
              next.delete('post');
              return next;
            });
          }}
          onDelete={handleDeletePost}
          onUpdate={handleUpdatePost}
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
