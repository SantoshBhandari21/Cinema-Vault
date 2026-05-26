import { useState, useEffect } from "react";
import { movieApi } from "../api/tmdb";
import MovieCard from "../components/ui/MovieCard";
import FilterSidebar from "../components/movies/FilterSidebar";
import Loader from "../components/ui/Loader";
import styles from "./MoviesPage.module.css";

const MoviesPage = () => {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({ genres: [], year: 2024, rating: 0 });

  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true);
      try {
        const params = {
          page,
          with_genres: filters.genres.join(","),
          primary_release_year: filters.year,
          "vote_average.gte": filters.rating,
        };
        const { data } = await movieApi.discover(params);
        setMovies((prev) =>
          page === 1 ? data.results : [...prev, ...data.results],
        );
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchMovies();
  }, [page, filters]);

  return (
    <div className={styles.pageLayout}>
      <FilterSidebar
        filters={filters}
        setFilters={(f) => {
          setFilters(f);
          setPage(1);
        }}
      />
      <section className={styles.content}>
        <div className={styles.movieGrid}>
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
        {loading && <Loader />}
        {!loading && (
          <button
            className={styles.loadMore}
            onClick={() => setPage((p) => p + 1)}
          >
            Load More
          </button>
        )}
      </section>
    </div>
  );
};

export default MoviesPage;
