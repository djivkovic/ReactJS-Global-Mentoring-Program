import { useState, type KeyboardEvent, type ChangeEvent } from 'react';
import './SearchForm.css';
import type { SearchFormProps } from './SearchForm.types';

function SearchForm({ initialQuery, onSearch }: SearchFormProps) {
  const [query, setQuery] = useState<string>(initialQuery);

  const handleChange = (event: ChangeEvent<HTMLInputElement>): void => {
    setQuery(event.target.value);
  };

  const handleSearch = (): void => {
    onSearch(query);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>): void => {
    if (event.key === 'Enter') {
      onSearch(query);
    }
  };

  return (
    <div className="search-form">
      <input
        className="search-form__input"
        type="text"
        placeholder="What do you want to watch?"
        value={query}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
      />

      <button
        className="search-form__button"
        type="button"
        onClick={handleSearch}
      >
        Search
      </button>
    </div>
  );
}

export default SearchForm;