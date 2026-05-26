export const ADMIN_PASSWORD = "admin123";

export const IMAGE_SIZES = {
  poster: {
    small: "w92",
    medium: "w185",
    large: "w342",
    xlarge: "w500",
  },
  backdrop: {
    small: "w300",
    medium: "w780",
    large: "w1280",
  },
  profile: {
    small: "w45",
    medium: "w185",
    large: "h632",
  },
};

export const GENRES = [
  { id: 28, name: "Action" },
  { id: 12, name: "Adventure" },
  { id: 16, name: "Animation" },
  { id: 35, name: "Comedy" },
  { id: 80, name: "Crime" },
  { id: 99, name: "Documentary" },
  { id: 18, name: "Drama" },
  { id: 10751, name: "Family" },
  { id: 14, name: "Fantasy" },
  { id: 36, name: "History" },
  { id: 27, name: "Horror" },
  { id: 10402, name: "Music" },
  { id: 9648, name: "Mystery" },
  { id: 10749, name: "Romance" },
  { id: 878, name: "Science Fiction" },
  { id: 10770, name: "TV Movie" },
  { id: 53, name: "Thriller" },
  { id: 10752, name: "War" },
  { id: 37, name: "Western" },
];

export const SORT_OPTIONS = [
  { label: "Popularity (High to Low)", value: "popularity.desc" },
  { label: "Popularity (Low to High)", value: "popularity.asc" },
  { label: "Rating (High to Low)", value: "vote_average.desc" },
  { label: "Rating (Low to High)", value: "vote_average.asc" },
  { label: "Release Date (New to Old)", value: "release_date.desc" },
  { label: "Release Date (Old to New)", value: "release_date.asc" },
  { label: "Title (A to Z)", value: "original_title.asc" },
  { label: "Title (Z to A)", value: "original_title.desc" },
];

export const RATING_LABELS = {
  1: "Poor",
  2: "Fair",
  3: "Good",
  4: "Very Good",
  5: "Excellent",
};
