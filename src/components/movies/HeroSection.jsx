import { useNavigate } from "react-router-dom";
import { FaPlay, FaInfoCircle } from "react-icons/fa";
import { getBackdropURL } from "../../api/tmdb";
import styles from "./HeroSection.module.css";

const HeroSection = ({ movie }) => {
  const navigate = useNavigate();

  if (!movie) return <div className={styles.heroPlaceholder} />;

  return (
    <section className={styles.hero}>
      {/* Background Image */}
      <div className={styles.backdrop}>
        <img
          src={getBackdropURL(movie.backdrop_path, "w1280")}
          alt={movie.title}
          className={styles.backdropImage}
        />
        <div className={styles.overlay} />
      </div>

      {/* Content */}
      <div className={styles.content}>
        <h1 className={styles.title}>{movie.title}</h1>
        {movie.tagline && <p className={styles.tagline}>{movie.tagline}</p>}
        <p className={styles.overview}>
          {movie.overview?.length > 200
            ? `${movie.overview.substring(0, 200)}...`
            : movie.overview}
        </p>

        <div className={styles.actions}>
          <button
            className={styles.primaryBtn}
            onClick={() => navigate(`/movie/${movie.id}`)}
          >
            <FaPlay /> Watch Trailer
          </button>
          <button
            className={styles.secondaryBtn}
            onClick={() => navigate(`/movie/${movie.id}`)}
          >
            <FaInfoCircle /> More Info
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
