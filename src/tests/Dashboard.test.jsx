import { render, screen } from "@testing-library/react";
import Dashboard from "../pages/Dashboard";

import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";

import { MemoryRouter } from "react-router-dom";

import newsReducer from "../redux/slices/newsSlice";
import movieReducer from "../redux/slices/movieSlice";
import socialReducer from "../redux/slices/socialSlice";
import favoritesReducer from "../redux/slices/favoritesSlice";
import searchReducer from "../redux/slices/searchSlice";
import themeReducer from "../redux/slices/themeSlice";
import preferencesReducer from "../redux/slices/preferencesSlice";

test("dashboard renders", () => {
  const store = configureStore({
    reducer: { 
      news: newsReducer,
      movies: movieReducer,
      social: socialReducer,
      favorites: favoritesReducer,
      search: searchReducer,
      theme: themeReducer,
      preferences: preferencesReducer,
    },
  });

  render(
    <Provider store={store}>
      <MemoryRouter>
        <Dashboard />
      </MemoryRouter>
    </Provider>
  );

  expect(
    screen.getByText(/Dashboard/i)
  ).toBeInTheDocument();
});