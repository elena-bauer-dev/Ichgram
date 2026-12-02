import styles from './ProfilePosts.module.scss';
import type { Post } from '../types';

// type Post = {
//   id: number;
//   image: string;
//   caption: string;
// };

type ProfilePostsProps = {
  posts: Post[];
  onPostClick: (post: Post) => void;
};

export default function ProfilePosts({
  posts,
  onPostClick,
}: ProfilePostsProps) {
  return (
    <section className={styles.profilePosts}>
      {posts.map((post) => (
        <div
          className={styles.postItem}
          key={post.id}
          onClick={() => onPostClick(post)}
        >
          <img
            className={styles.postImage}
            src={post.image}
            alt={`Profile publication ${post.id}`}
          />
        </div>
      ))}
    </section>
  );
}
