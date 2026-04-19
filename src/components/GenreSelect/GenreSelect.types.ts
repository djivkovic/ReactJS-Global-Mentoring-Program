export type GenreSelectProps = {
  genres: string[];
  selectedGenres: string[];
  onSelect: (genres: string[]) => void;
  placeholder?: string;
};