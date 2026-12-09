import { useEffect, useState } from 'react';
import styles from './ExploreGrid.module.scss';
import ExploreTile from '../ExploreTile/ExploreTile';
import PostModal from '../../PostModal/PostModal';
import { apiFetch } from '../../../config/apiFetch';

type ExplorePost = {
  _id: string;
  media: { url: string; type: 'image' | 'video' }[];
};

const getTileSize = (index: number) =>
  index % 10 === 2 || index % 10 === 5 ? 'tall' : 'normal';

export default function ExploreGrid() {
  const [posts, setPosts] = useState<ExplorePost[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [openPostId, setOpenPostId] = useState<string | null>(null);

  useEffect(() => {
    apiFetch<{ posts: ExplorePost[] }>('/api/posts/explore')
      .then((data) => setPosts(data.posts))
      .catch((err: Error) => setError(err.message))
      .finally(() => setIsLoading(false));
  }, []);

  if (isLoading) return <p className={styles.state}>Loading...</p>;
  if (error) return <p className={styles.state}>{error}</p>;
  if (posts.length === 0) {
    return <p className={styles.state}>No posts yet</p>;
  }

  return (
    <>
      <section className={styles.exploreGrid}>
        {posts.map((post, index) => (
          <ExploreTile
            key={post._id}
            image={post.media[0]?.url ?? ''}
            size={getTileSize(index)}
            onClick={() => setOpenPostId(post._id)}
          />
        ))}
      </section>

      {openPostId && (
        <PostModal
          key={openPostId}
          postId={openPostId}
          onClose={() => setOpenPostId(null)}
          onDelete={(postId) =>
            setPosts((prev) => prev.filter((post) => post._id !== postId))
          }
        />
      )}
    </>
  );
}
