import { useEffect, useState } from "react";
import { movieApi } from "../../api/tmdb";
import styles from "./FilterSidebar.module.css";

const FilterSidebar = ({ filters, setFilters }) => {
  const [genres, setGenres] = useState([]);

  useEffect(() => {
    // Fetch genres from API
    const fetchGenres = async () => {
      try {
        const { data } = await movieApi.getGenres();
        setGenres(data.genres);
      } catch (error) {
        console.error("Failed to fetch genres", error);
      }
    };
    fetchGenres();
  }, []);

  const handleGenreChange = (genreId) => {
    const newGenres = filters.genres.includes(genreId)
      ? filters.genres.filter((id) => id !== genreId)
      : [...filters.genres, genreId];
    setFilters({ ...filters, genres: newGenres });
  };

  return (
    <aside className={styles.sidebar}>
      <h2 className={styles.sectionTitle}>Filters</h2>

      {/* Genre Checkboxes [cite: 24] */}
      <div className={styles.filterGroup}>
        <h3>Genres</h3>
        <div className={styles.genreList}>
          {genres.map((genre) => (
            <label key={genre.id} className={styles.checkboxContainer}>
              <input
                type="checkbox"
                checked={filters.genres.includes(genre.id)}
                onChange={() => handleGenreChange(genre.id)}
              />
              <span className={styles.checkmark}></span>
              {genre.name}
            </label>
          ))}
        </div>
      </div>

      {/* Year Range Slider (1990-2024) [cite: 26] */}
      <div className={styles.filterGroup}>
        <h3>Release Year ({filters.year})</h3>
        <input
          type="range"
          min="1990"
          max="2024"
          value={filters.year}
          onChange={(e) => setFilters({ ...filters, year: e.target.value })}
          className={styles.rangeInput}
        />
      </div>

      {/* Rating Filter (1-10 stars) [cite: 27] */}
      <div className={styles.filterGroup}>
        <h3>Minimum Rating ({filters.rating}+)</h3>
        <input
          type="range"
          min="1"
          max="10"
          step="0.5"
          value={filters.rating}
          onChange={(e) => setFilters({ ...filters, rating: e.target.value })}
          className={styles.rangeInput}
        />
      </div>

      <button
        className={styles.resetBtn}
        onClick={() => setFilters({ genres: [], year: 2024, rating: 0 })}
      >
        Reset Filters
      </button>
    </aside>
  );
};

export default FilterSidebar;
