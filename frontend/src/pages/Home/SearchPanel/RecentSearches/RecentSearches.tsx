import styles from './RecentSearches.module.scss';

type RecentSearchesProps = {
  searches: string[];
  onSelect: (value: string) => void;
  onClear: () => void;
};

export default function RecentSearches({
  searches,
  onSelect,
  onClear,
}: RecentSearchesProps) {
  return (
    <section className={styles.recentSearches}>
      <div className={styles.header}>
        <h3>Recent</h3>

        {searches.length > 0 && (
          <button
            type="button"
            onClick={onClear}
          >
            Clear all
          </button>
        )}
      </div>

      {searches.length > 0 ? (
        <ul className={styles.list}>
          {searches.map((search) => (
            <li key={search}>
              <button
                type="button"
                className={styles.searchItem}
                onClick={() => onSelect(search)}
              >
                <span>{search}</span>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className={styles.emptyMessage}>No recent searches.</p>
      )}
    </section>
  );
}
