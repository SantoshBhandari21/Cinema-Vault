import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { movieApi, getBackdropURL, getPosterURL } from "../api/tmdb";
import { FaStar, FaClock } from "react-icons/fa";
import CastList from "../components/movies/CastList";
import MovieCarousel from "../components/movies/MovieCarousel";
import styles from "./MovieDetailsPage.module.css";

const MovieDetailsPage = () => {
  const { id } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchDetails = async () => {
      const [details, credits, similar] = await Promise.all([
        movieApi.getDetails(id),
        movieApi.getCredits(id),
        movieApi.getSimilar(id),
      ]);
      setData({
        ...details.data,
        cast: credits.data.cast,
        similar: similar.data.results,
      });
      window.scrollTo(0, 0);
    };
    fetchDetails();
  }, [id]);

  if (!data) return null;

  return (
    <div className={styles.detailsPage}>
      <div
        className={styles.banner}
        style={{
          backgroundImage: `url(${getBackdropURL(data.backdrop_path)})`,
        }}
      >
        <div className={styles.overlay} />
        <div className={styles.headerContent}>
          <img
            src={getPosterURL(data.poster_path)}
            className={styles.poster}
            alt={data.title}
          />
          <div className={styles.text}>
            <h1>{data.title}</h1>
            <p className={styles.tagline}>{data.tagline}</p>
            <div className={styles.stats}>
              <span>
                <FaStar color="gold" /> {data.vote_average.toFixed(1)}
              </span>
              <span>
                <FaClock /> {data.runtime} min
              </span>
            </div>
            <p className={styles.overview}>{data.overview}</p>
          </div>
        </div>
      </div>
      <CastList cast={data.cast.slice(0, 10)} />
      <MovieCarousel title="Recommendations" movies={data.similar} />
    </div>
  );
};

export default MovieDetailsPage;
