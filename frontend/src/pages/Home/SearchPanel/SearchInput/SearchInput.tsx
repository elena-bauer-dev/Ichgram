import styles from './SearchInput.module.scss';

type SearchInputProps = {
  value: string;
  onChange: (value: string) => void;
};

export default function SearchInput({ value, onChange }: SearchInputProps) {
  const handleClear = () => {
    onChange('');
  };

  return (
    <div className={styles.searchInput}>
      <input
        type="text"
        placeholder="Search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />

      {value && (
        <button
          type="button"
          onClick={handleClear}
          aria-label="Clear search"
        >
          ×
        </button>
      )}
    </div>
  );
}
