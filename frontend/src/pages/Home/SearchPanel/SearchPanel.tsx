import { useState } from 'react';
import styles from './SearchPanel.module.scss';

import SearchInput from './SearchInput/SearchInput';
import RecentSearches from './RecentSearches/RecentSearches';
import SearchResults from './SearchResults/SearchResults';

type SearchPanelProps = {
  onClose: () => void;
};

export default function SearchPanel({ onClose }: SearchPanelProps) {
  const [searchValue, setSearchValue] = useState('');
  const [recentSearches, setRecentSearches] = useState<string[]>([]);

  const handleSelectSearch = (value: string) => {
    setSearchValue(value);
  };

  const handleClearSearches = () => {
    setRecentSearches([]);
  };

  const handleSearch = (value: string) => {
    setSearchValue(value);
  };

  return (
    <aside className={styles.searchPanel}>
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
          onChange={handleSearch}
        />

        {searchValue.trim() ? (
          <SearchResults
            results={[]}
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
  );
}
