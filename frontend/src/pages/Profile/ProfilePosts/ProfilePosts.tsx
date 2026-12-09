import styles from './ProfilePosts.module.scss';

// type Post = {
//   id: number;
//   image: string;
//   caption: string;
// };

export type ProfilePost = {
  _id: string;
  image: string;
};

type ProfilePostsProps = {
  posts: ProfilePost[];
  onPostClick: (postId: string) => void;
};

export default function ProfilePosts({
  posts,
  onPostClick,
}: ProfilePostsProps) {
  if (posts.length === 0) {
    return <p className={styles.empty}>No posts yet</p>;
  }

  return (
    <section className={styles.profilePosts}>
      {posts.map((post) => (
        <button
          type="button"
          className={styles.postItem}
          key={post._id}
          onClick={() => onPostClick(post._id)}
        >
          <img
            className={styles.postImage}
            src={post.image}
            alt="Profile publication"
          />
        </button>
      ))}
    </section>
  );
}
