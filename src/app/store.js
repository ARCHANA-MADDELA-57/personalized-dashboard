import { configureStore } from "@reduxjs/toolkit";

import themeReducer from "../redux/slices/themeSlice";
import favoritesReducer from "../redux/slices/favoritesSlice";
import newsReducer from "../redux/slices/newsSlice";
import movieReducer from "../redux/slices/movieSlice";
import socialReducer from "../redux/slices/socialSlice";
import searchReducer from "../redux/slices/searchSlice";
import preferencesReducer from "../redux/slices/preferencesSlice";

export const store = configureStore({
  reducer: {
    theme: themeReducer,
    favorites: favoritesReducer,
    news: newsReducer,
    movies: movieReducer,
    social: socialReducer,
    search: searchReducer,
    preferences: preferencesReducer,
  },
});