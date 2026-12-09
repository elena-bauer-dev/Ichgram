import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './SearchPanel.module.scss';

import SearchInput from './SearchInput/SearchInput';
import RecentSearches from './RecentSearches/RecentSearches';
import SearchResults, {
  type SearchResult,
} from './SearchResults/SearchResults';
import { apiFetch } from '../../../config/apiFetch';
import { getAvatar } from '../../../utils/getAvatar';

type SearchPanelProps = {
  onClose: () => void;
};

export default function SearchPanel({ onClose }: SearchPanelProps) {
  const navigate = useNavigate();
  const [searchValue, setSearchValue] = useState('');
  const [recentSearches, setRecentSearches] = useState<string[]>([]);

  const [results, setResults] = useState<SearchResult[]>([]);

  useEffect(() => {
    const query = searchValue.trim();

    if (!query) return;

    const timer = setTimeout(() => {
      apiFetch<{ results: SearchResult[] }>(
        `/api/search/users?q=${encodeURIComponent(query)}`,
      )
        .then((data) =>
          setResults(
            data.results.map((user) => ({
              ...user,
              avatar: getAvatar(user.avatar),
            })),
          ),
        )
        .catch(() => setResults([]));
    }, 300);

    return () => clearTimeout(timer);
  }, [searchValue]);

  const handleSelectSearch = (username: string) => {
    setRecentSearches((prev) => [
      username,
      ...prev.filter((item) => item !== username),
    ]);
    navigate(`/profile/${username.toLowerCase()}`);
    onClose();
  };

  const handleClearSearches = () => {
    setRecentSearches([]);
  };

  return (
    <div
      className={styles.overlay}
      onClick={onClose}
    >
      <aside
        className={styles.searchPanel}
        onClick={(event) => event.stopPropagation()}
      >
        <header className={styles.header}>
          <h2>Search</h2>

          <button
            type="button"
            className={styles.closeButton}
            onClick={onClose}
            aria-label="Close search"
          >
            ×
          </button>
        </header>

        <div className={styles.searchContent}>
          <SearchInput
            value={searchValue}
            onChange={setSearchValue}
          />

          {searchValue.trim() ? (
            <SearchResults
              results={results}
              onSelect={handleSelectSearch}
            />
          ) : (
            <RecentSearches
              searches={recentSearches}
              onSelect={handleSelectSearch}
              onClear={handleClearSearches}
            />
          )}
        </div>
      </aside>
    </div>
  );
}
