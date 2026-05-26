// LocalStorage Keys
const KEYS = {
  WATCHLIST: "cinescope_watchlist",
  RATINGS: "cinescope_ratings",
  LISTS: "cinescope_custom_lists",
  THEME: "cinescope_theme",
};

export const storage = {
  // Generic Get/Set
  get: (key) => JSON.parse(localStorage.getItem(key)) || [],
  save: (key, data) => localStorage.setItem(key, JSON.stringify(data)),

  // Watchlist Logic
  toggleWatchlist: (movie) => {
    const list = storage.get(KEYS.WATCHLIST);
    const exists = list.find((m) => m.id === movie.id);
    const newList = exists
      ? list.filter((m) => m.id !== movie.id)
      : [...list, movie];
    storage.save(KEYS.WATCHLIST, newList);
    return newList;
  },

  // Ratings Logic
  saveRating: (movieId, rating) => {
    const ratings = storage.get(KEYS.RATINGS);
    const index = ratings.findIndex((r) => r.id === movieId);
    if (index > -1) {
      ratings[index].userRating = rating;
    } else {
      ratings.push({ id: movieId, userRating: rating });
    }
    storage.save(KEYS.RATINGS, ratings);
    return ratings;
  },

  // Custom Lists Logic
  createList: (listName) => {
    const lists = storage.get(KEYS.LISTS);
    const newList = {
      id: Date.now().toString(),
      name: listName,
      movies: [],
    };
    const updatedLists = [...lists, newList];
    storage.save(KEYS.LISTS, updatedLists);
    return updatedLists;
  },

  addMovieToList: (listId, movie) => {
    const lists = storage.get(KEYS.LISTS);
    const updatedLists = lists.map((list) => {
      if (list.id === listId) {
        const exists = list.movies.find((m) => m.id === movie.id);
        return exists ? list : { ...list, movies: [...list.movies, movie] };
      }
      return list;
    });
    storage.save(KEYS.LISTS, updatedLists);
    return updatedLists;
  },

  deleteList: (listId) => {
    const lists = storage.get(KEYS.LISTS);
    const updatedLists = lists.filter((l) => l.id !== listId);
    storage.save(KEYS.LISTS, updatedLists);
    return updatedLists;
  },
};
