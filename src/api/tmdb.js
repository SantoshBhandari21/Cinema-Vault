import axios from "axios";

// Get API Key from your .env file
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";
export const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/";

// Helper for image URLs
export const getPosterURL = (path, size = "w500") =>
  path
    ? `${IMAGE_BASE_URL}${size}${path}`
    : "https://via.placeholder.com/300x450?text=No+Image";

export const getBackdropURL = (path, size = "w1280") =>
  path
    ? `${IMAGE_BASE_URL}${size}${path}`
    : "https://via.placeholder.com/1280x720?text=No+Backdrop";

// Create Axios Instance
const tmdbApi = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
    language: "en-US", // Default language
  },
});

export const movieApi = {
  // --- Homepage Lists ---
  getPopular: (page = 1) => tmdbApi.get("/movie/popular", { params: { page } }),
  getTopRated: (page = 1) =>
    tmdbApi.get("/movie/top_rated", { params: { page } }),
  getUpcoming: (page = 1) =>
    tmdbApi.get("/movie/upcoming", { params: { page } }),
  getNowPlaying: (page = 1) =>
    tmdbApi.get("/movie/now_playing", { params: { page } }),

  // --- Movie Details ---
  // We use append_to_response to get credits and videos in one call if needed,
  // but keeping individual calls for your current page structure
  getDetails: (id) => tmdbApi.get(`/movie/${id}`),
  getCredits: (id) => tmdbApi.get(`/movie/${id}/credits`),
  getVideos: (id) => tmdbApi.get(`/movie/${id}/videos`),
  getSimilar: (id) => tmdbApi.get(`/movie/${id}/similar`),
  getRecommendations: (id) => tmdbApi.get(`/movie/${id}/recommendations`),

  // --- Search & Genres ---
  search: (query, page = 1) =>
    tmdbApi.get("/search/movie", {
      params: { query, page, include_adult: false },
    }),

  getGenres: () => tmdbApi.get("/genre/movie/list"),

  // --- Advanced Discovery (Used by FilterSidebar) ---
  // params should include: with_genres, primary_release_year, vote_average.gte, sort_by
  discover: (params) =>
    tmdbApi.get("/discover/movie", {
      params: {
        ...params,
        include_adult: false,
        include_video: false,
      },
    }),

  // --- Configuration (Optional: useful for getting all available languages) ---
  getLanguages: () => tmdbApi.get("/configuration/languages"),
};

export default movieApi;
