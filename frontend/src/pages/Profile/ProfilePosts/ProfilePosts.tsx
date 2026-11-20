import styles from './ProfilePosts.module.scss';

import Post1 from '../../../assets/images/posts/post-1.jpg';
import Post2 from '../../../assets/images/posts/post-2.jpg';
import Post3 from '../../../assets/images/posts/post-3.jpg';
import Post4 from '../../../assets/images/posts/post-4.jpg';
import Post5 from '../../../assets/images/posts/post-5.jpg';
import Post6 from '../../../assets/images/posts/post-6.jpg';

const posts = [
  { id: 1, image: Post1 },
  { id: 2, image: Post2 },
  { id: 3, image: Post3 },
  { id: 4, image: Post4 },
  { id: 5, image: Post5 },
  { id: 6, image: Post6 },
];

export default function ProfilePosts() {
  return (
    <section className={styles.profilePosts}>
      {posts.map((post) => (
        <div
          className={styles.postItem}
          key={post.id}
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
