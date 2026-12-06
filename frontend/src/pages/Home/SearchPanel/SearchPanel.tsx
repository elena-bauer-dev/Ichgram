import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './SearchPanel.module.scss';

import SearchInput from './SearchInput/SearchInput';
import RecentSearches from './RecentSearches/RecentSearches';
import SearchResults, {
  type SearchResult,
} from './SearchResults/SearchResults';
import { profiles } from '../../AnotherProfile/profileData';

type SearchPanelProps = {
  onClose: () => void;
};

export default function SearchPanel({ onClose }: SearchPanelProps) {
  const navigate = useNavigate();
  const [searchValue, setSearchValue] = useState('');
  const [recentSearches, setRecentSearches] = useState<string[]>([]);

  const users: SearchResult[] = Object.values(profiles).map(
    (profile, index) => ({
      id: index + 1,
      username: profile.username,
      fullName: profile.username,
      avatar: profile.avatar,
    }),
  );

  const filteredUsers = users.filter((user) =>
    user.username.toLowerCase().includes(searchValue.trim().toLowerCase()),
  );

  const handleSelectSearch = (username: string) => {
    setSearchValue(username);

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
              results={filteredUsers}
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
