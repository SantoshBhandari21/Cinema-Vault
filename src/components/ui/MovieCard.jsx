import { Link } from "react-router-dom";
import { FaStar, FaHeart, FaRegHeart } from "react-icons/fa"; // Combined imports
import { getPosterURL } from "../../api/tmdb";
import styles from "./MovieCard.module.css";
import { useUserData } from "../../context/UserDataContext";

const MovieCard = ({ movie }) => {
  const { addToWatchlist, isWatched } = useUserData();

  const handleWatchlist = (e) => {
    e.preventDefault(); // Important: Stops the Link from triggering when clicking the heart
    addToWatchlist(movie);
  };

  return (
    <div className={styles.card}>
      <Link to={`/movie/${movie.id}`} className={styles.link}>
        <div className={styles.imageContainer}>
          <img
            src={getPosterURL(movie.poster_path, "w342")}
            alt={movie.title}
            loading="lazy"
            className={styles.poster}
          />

          <div className={styles.ratingBadge}>
            <FaStar className={styles.starIcon} />
            <span>{movie.vote_average?.toFixed(1) || "N/A"}</span>
          </div>

          <button
            className={`${styles.favoriteBtn} ${isWatched(movie.id) ? styles.active : ""}`}
            onClick={handleWatchlist}
            title={
              isWatched(movie.id) ? "Remove from Watchlist" : "Add to Watchlist"
            }
          >
            {isWatched(movie.id) ? <FaHeart color="#E50914" /> : <FaRegHeart />}
          </button>
        </div>

        <div className={styles.info}>
          <h3 className={styles.title}>{movie.title}</h3>
          <p className={styles.year}>
            {movie.release_date
              ? new Date(movie.release_date).getFullYear()
              : "N/A"}
          </p>
        </div>
      </Link>
    </div>
  );
};

export default MovieCard;
