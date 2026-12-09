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
import { useAppSelector } from '../../../app/hooks';

type SearchPanelProps = {
  onClose: () => void;
};

export default function SearchPanel({ onClose }: SearchPanelProps) {
  const navigate = useNavigate();
  const [searchValue, setSearchValue] = useState('');

  const userId = useAppSelector((state) => state.auth.user?._id);
  const storageKey = `recentSearches_${userId}`;

  const [recentSearches, setRecentSearches] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(storageKey) || '[]');
    } catch {
      return [];
    }
  });
  const saveRecent = (list: string[]) => {
    setRecentSearches(list);
    localStorage.setItem(storageKey, JSON.stringify(list));
  };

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
    saveRecent(
      [username, ...recentSearches.filter((item) => item !== username)].slice(0, 10), );
    navigate(`/profile/${username.toLowerCase()}`);
    onClose();
  };

  const handleClearSearches = () => {
    saveRecent([]);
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
