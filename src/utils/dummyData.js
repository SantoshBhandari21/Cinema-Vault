/**
 * Dummy data for development and fallbacks
 */

export const dummyMovie = {
  id: 0,
  title: "Movie Title",
  overview: "Movie overview",
  release_date: "2024-01-01",
  poster_path: "/placeholder.png",
  backdrop_path: "/placeholder.png",
  vote_average: 7.5,
  vote_count: 1000,
  runtime: 120,
  genres: [{ id: 28, name: "Action" }],
};

export const dummyMovies = Array(6).fill(dummyMovie);

export const dummyCast = [
  {
    id: 1,
    name: "Actor Name",
    character: "Character Name",
    profile_path: "/placeholder.png",
  },
];

export const dummyVideos = [
  {
    id: "1",
    key: "dQw4w9WgXcQ",
    name: "Official Trailer",
    type: "Trailer",
  },
];
