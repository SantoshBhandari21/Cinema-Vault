import { useUserData } from "../context/UserDataContext";
import MovieCard from "../components/ui/MovieCard";
import styles from "./WatchlistPage.module.css";
import { Link } from "react-router-dom";

const WatchlistPage = () => {
  const { watchlist } = useUserData();

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>My Watchlist</h1>
        <p>
          {watchlist.length} {watchlist.length === 1 ? "Movie" : "Movies"} Saved
        </p>
      </header>

      {watchlist.length > 0 ? (
        <div className={styles.grid}>
          {watchlist.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <div className={styles.emptyState}>
          <div className={styles.icon}>🎬</div>
          <h2>Your watchlist is empty</h2>
          <p>Explore movies and click the heart icon to save them here!</p>
          <Link to="/movies" className={styles.exploreBtn}>
            Browse Movies
          </Link>
        </div>
      )}
    </div>
  );
};

export default WatchlistPage;
