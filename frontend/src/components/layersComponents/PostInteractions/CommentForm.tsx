import { useState } from 'react';
import styles from './CommentForm.module.scss';

type CommentFormProps = {
  onAddComment: (text: string) => void;
};

export default function CommentForm({ onAddComment }: CommentFormProps) {
  const [text, setText] = useState('');

  const handleSubmit = () => {
    const trimmedText = text.trim();

    if (!trimmedText) return;

    onAddComment(trimmedText);
    setText('');
  };

  return (
    <form
      className={styles.commentForm}
      onSubmit={(event) => {
        event.preventDefault();
        handleSubmit();
      }}
    >
      <input
        type="text"
        placeholder="Add a comment..."
        aria-label="Write a comment"
        value={text}
        onChange={(event) => setText(event.target.value)}
      />

      <button
        type="submit"
        disabled={!text.trim()}
      >
        Post
      </button>
    </form>
  );
}
