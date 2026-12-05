import styles from './Home.module.scss';
import { useRef, useState } from 'react';
import type { Post, Comment } from '../../types/post';

import PostCard from '../../components/layersComponents/PostCard/PostCard';
import CheckIcon from '../../components/AllUpdates/CheckIcon';
// import NotificationPanel from './NotificationPanel/NotificationPanel';

import PostImage from '../../assets/images/posts/autumn-trees.jpg';
import Avatar from '../../assets/images/avatars/sasha.jpg';

const initialPosts: Post[] = [
  {
    id: 1,
    username: 'sasha',
    avatar: Avatar,
    postTime: '2 week',
    image: PostImage,
    likes: 101824,
    isLiked: false,
    caption: "it's golden, Ponyboy!",
    comments: [
      {
        id: 1,
        username: 'sasha',
        avatar: Avatar,
        text: 'heyyyyy!',
        time: '2 days',
        likes: 0,
        isLiked: false,
      },
    ],
  },
  {
    id: 2,
    username: 'sasha',
    avatar: Avatar,
    postTime: '2 week',
    image: PostImage,
    likes: 101824,
    isLiked: false,
    caption: "it's golden, Ponyboy!",
    comments: [],
  },
  {
    id: 3,
    username: 'sasha',
    avatar: Avatar,
    postTime: '2 week',
    image: PostImage,
    likes: 101824,
    isLiked: false,
    caption: "it's golden, Ponyboy!",
    comments: [],
  },
  {
    id: 4,
    username: 'sasha',
    avatar: Avatar,
    postTime: '2 week',
    image: PostImage,
    likes: 101824,
    isLiked: false,
    caption: "it's golden, Ponyboy!",
    comments: [],
  },
];

export default function Home() {
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [activeCommentsPostId, setActiveCommentsPostId] = useState<
    number | null
  >(null);
  const nextCommentId = useRef(2);

  const handleLike = (postId: number) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) =>
        post.id === postId
          ? {
              ...post,
              isLiked: !post.isLiked,
              likes: post.isLiked ? post.likes - 1 : post.likes + 1,
            }
          : post,
      ),
    );
  };

  const handleAddComment = (postId: number, text: string) => {
    const newComment: Comment = {
      id: nextCommentId.current++,
      username: 'ichgram',
      avatar: Avatar,
      text,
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

  return (
    <main className={styles.home}>
      <div className={styles.postsGrid}>
        {posts.map((post) => (
          <PostCard
            key={post.id}
            username={post.username}
            avatar={post.avatar}
            postTime={post.postTime}
            image={post.image}
            likes={post.likes}
            isLiked={post.isLiked}
            caption={post.caption}
            comments={post.comments}
            isCommentsOpen={activeCommentsPostId === post.id}
            onLike={() => handleLike(post.id)}
            onComment={() =>
              setActiveCommentsPostId((prev) =>
                prev === post.id ? null : post.id,
              )
            }
            onAddComment={(text) => handleAddComment(post.id, text)}
          />
        ))}
      </div>

      <div className={styles.allUpdates}>
        <CheckIcon className={styles.checkIcon} />

        <h2 className={styles.updatesTitle}>You've seen all the updates</h2>

        <p className={styles.updatesDescription}>
          You have viewed all new publications
        </p>
      </div>

      {/* {isNotificationsOpen && (
        <NotificationPanel onClose={closeNotifications} />
      )} */}
    </main>
  );
}
