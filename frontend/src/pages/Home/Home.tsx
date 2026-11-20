import styles from './Home.module.scss';
import PostCard from '../../components/PostCard/PostCard';

import PostImage from '../../assets/images/posts/autumn-trees.jpg';
import Avatar from '../../assets/images/avatars/sasha.jpg';
import CheckIcon from '../../components/AllUpdates/CheckIcon';

const posts = [
  {
    id: 1,
    username: 'sasha',
    avatar: Avatar,
    postTime: '2 week',
    image: PostImage,
    likes: 101824,
    caption: "it's golden, Ponyboy!",
    comments: 732,
  },
  {
    id: 2,
    username: 'sasha',
    avatar: Avatar,
    postTime: '2 week',
    image: PostImage,
    likes: 101824,
    caption: "it's golden, Ponyboy!",
    comments: 732,
  },
  {
    id: 3,
    username: 'sasha',
    avatar: Avatar,
    postTime: '2 week',
    image: PostImage,
    likes: 101824,
    caption: "it's golden, Ponyboy!",
    comments: 732,
  },
  {
    id: 4,
    username: 'sasha',
    avatar: Avatar,
    postTime: '2 week',
    image: PostImage,
    likes: 101824,
    caption: "it's golden, Ponyboy!",
    comments: 732,
  },
];

export default function Home() {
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
            caption={post.caption}
            comments={post.comments}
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
    </main>
  );
}
