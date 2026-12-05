import styles from './Comments.module.scss';
import CommentForm from './CommentForm';

import type { Comment } from '../../../pages/Profile/types';

type CommentsProps = {
  comments: Comment[];
  onAddComment: (text: string) => void;
};

export default function Comments({ comments, onAddComment }: CommentsProps) {
  return (
    <section className={styles.comments}>
      <div className={styles.commentsList}>
        {comments.map((comment) => (
          <article
            className={styles.comment}
            key={comment.id}
          >
            <img
              className={styles.avatar}
              src={comment.avatar}
              alt={`${comment.username} avatar`}
            />

            <div className={styles.commentContent}>
              <p>
                <strong>{comment.username}</strong> {comment.text}
              </p>
              <span>{comment.time}</span>
            </div>
          </article>
        ))}
      </div>

      <CommentForm onAddComment={onAddComment} />
    </section>
  );
}
