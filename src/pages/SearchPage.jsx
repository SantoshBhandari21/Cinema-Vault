import { useState, useEffect } from "react";
import { movieApi } from "../api/tmdb";
import { useDebounce } from "../hooks/useDebounce";
import MovieCard from "../components/ui/MovieCard";
import styles from "./SearchPage.module.css";

const SearchPage = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const debouncedQuery = useDebounce(query, 500);

  useEffect(() => {
    if (debouncedQuery) {
      movieApi
        .search(debouncedQuery)
        .then((res) => setResults(res.data.results));
    }
  }, [debouncedQuery]);

  return (
    <div className={styles.searchWrapper}>
      <input
        className={styles.searchBar}
        placeholder="Search movies..."
        onChange={(e) => setQuery(e.target.value)}
      />
      <div className={styles.grid}>
        {results.map((m) => (
          <MovieCard key={m.id} movie={m} />
        ))}
      </div>
    </div>
  );
};

export default SearchPage;
