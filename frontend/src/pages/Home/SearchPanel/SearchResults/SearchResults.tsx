import styles from './SearchResults.module.scss';

export type SearchResult = {
  _id: string;
  username: string;
  fullName: string;
  avatar: string;
};

type SearchResultsProps = {
  results: SearchResult[];
  onSelect: (username: string) => void;
};

export default function SearchResults({
  results,
  onSelect,
}: SearchResultsProps) {
  if (results.length === 0) {
    return <p className={styles.empty}>No results found.</p>;
  }

  return (
    <section className={styles.searchResults}>
      <h3>Results</h3>

      <ul className={styles.resultsList}>
        {results.map((user) => (
          <li key={user._id}>
            <button
              type="button"
              className={styles.resultItem}
              onClick={() => onSelect(user.username)}
            >
              <img
                src={user.avatar}
                alt={user.username}
              />

              <div className={styles.userInfo}>
                <span className={styles.username}>{user.username}</span>
                <span className={styles.fullName}>{user.fullName}</span>
              </div>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
