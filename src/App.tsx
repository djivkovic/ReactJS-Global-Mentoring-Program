import { useState } from "react";
import Counter from "./components/Counter/Counter"
import GenreSelect from "./components/GenreSelect/GenreSelect";
import SearchForm from "./components/SearchForm/SearchForm"

function App() {
  const handleSearch = (query: string): void => {
    if (!query.trim()) {
      return;
    }
    console.log('Search query:', query);
  };

  const handleSelectGenres = (updatedGenres: string[]): void => {
    setSelectedGenres(updatedGenres);
    console.log('Selected genres:', updatedGenres);
  };

  const genres = ['Crime', 'Documentary', 'Horror', 'Comedy'];
  const [selectedGenres, setSelectedGenres] = useState<string[]>(['Crime','Horror']);

  return (
    <>
      <Counter initialValue={0} />
      <SearchForm initialQuery="" onSearch={handleSearch} />
      <GenreSelect genres={genres} selectedGenres={selectedGenres} onSelect={handleSelectGenres}/>
    </>
  )
}

export default App
