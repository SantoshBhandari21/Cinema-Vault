import { useState, useEffect } from "react";
import {
  getPopularMovies,
  getNowPlayingMovies,
  getTopRatedMovies,
  getUpcomingMovies,
} from "../api/tmdb";

export const useMovies = (endpoint = "popular", page = 1) => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [totalPages, setTotalPages] = useState(0);

  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true);
      try {
        let response;
        switch (endpoint) {
          case "popular":
            response = await getPopularMovies(page);
            break;
          case "nowPlaying":
            response = await getNowPlayingMovies(page);
            break;
          case "topRated":
            response = await getTopRatedMovies(page);
            break;
          case "upcoming":
            response = await getUpcomingMovies(page);
            break;
          default:
            response = await getPopularMovies(page);
        }
        setMovies(response.data.results);
        setTotalPages(response.data.total_pages);
        setError(null);
      } catch (err) {
        setError(err.message);
        setMovies([]);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [endpoint, page]);

  return { movies, loading, error, totalPages };
};
