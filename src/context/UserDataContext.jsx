import { createContext, useContext, useState, useEffect } from "react";
import { storage } from "../utils/storage";

const UserDataContext = createContext();

export const UserDataProvider = ({ children }) => {
  const [watchlist, setWatchlist] = useState([]);
  const [ratings, setRatings] = useState([]);
  const [customLists, setCustomLists] = useState([]);

  // Load all data on first mount
  useEffect(() => {
    setWatchlist(storage.get("cinescope_watchlist"));
    setRatings(storage.get("cinescope_ratings"));
    setCustomLists(storage.get("cinescope_custom_lists"));
  }, []);

  // --- Watchlist Actions ---
  const addToWatchlist = (movie) => {
    const newList = storage.toggleWatchlist(movie);
    setWatchlist(newList);
  };

  const isWatched = (movieId) => watchlist.some((m) => m.id === movieId);

  // --- Rating Actions ---
  const addRating = (movieId, score) => {
    const newRatings = storage.saveRating(movieId, score);
    setRatings(newRatings);
  };

  // --- Custom List Actions ---
  const createNewList = (name) => {
    const updated = storage.createList(name);
    setCustomLists(updated);
  };

  const addToList = (listId, movie) => {
    const updated = storage.addMovieToList(listId, movie);
    setCustomLists(updated);
  };

  const removeList = (listId) => {
    const updated = storage.deleteList(listId);
    setCustomLists(updated);
  };

  return (
    <UserDataContext.Provider
      value={{
        watchlist,
        ratings,
        customLists,
        addToWatchlist,
        addRating,
        isWatched,
        createNewList,
        addToList,
        removeList,
      }}
    >
      {children}
    </UserDataContext.Provider>
  );
};

export const useUserData = () => useContext(UserDataContext);
