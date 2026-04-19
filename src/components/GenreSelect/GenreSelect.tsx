import { useState } from 'react';
import './GenreSelect.css';
import arrowIcon from './checkbox_arrow.svg';
import type { GenreSelectProps } from './GenreSelect.types';

function GenreSelect({
  genres,
  selectedGenres,
  onSelect,
  placeholder = 'Select Genre',
}: GenreSelectProps) {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const displayValue = selectedGenres.length === 0 ? placeholder : selectedGenres.join(', ');

  const toggleDropdown = (): void => {
    setIsOpen((prevState) => !prevState);
  };

  const handleGenreToggle = (genre: string): void => {
    const isSelected = selectedGenres.includes(genre);

    if (isSelected) {
      onSelect(selectedGenres.filter((item) => item !== genre));
      return;
    }

    onSelect([...selectedGenres, genre]);
  };

  return (
    <div className="genre-select">
      <p className="genre-select__label">Genre</p>

      <button
        type="button"
        className="genre-select__checkbox"
        onClick={toggleDropdown}
      >
        <span className="genre-select__checkbox-text">{displayValue}</span>

        <img
          className={`genre-select__arrow ${isOpen ? 'genre-select__arrow--open' : ''}`}
          src={arrowIcon}
          alt="Toggle genre list"
        />
      </button>

      {isOpen && (
        <div className="genre-select__dropdown">
          {genres.map((genre) => {
            const isChecked = selectedGenres.includes(genre);

            return (
              <label key={genre} className="genre-select__option">
                <input
                  className="genre-select__input"
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => handleGenreToggle(genre)}
                />
                <span className="genre-select__custom-checkbox" />
                <span className="genre-select__option-text">{genre}</span>
              </label>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default GenreSelect;