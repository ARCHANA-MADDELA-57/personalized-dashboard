import { render, screen } from "@testing-library/react";
import Header from "../components/Header";

import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";

import searchReducer from "../redux/slices/searchSlice";
import themeReducer from "../redux/slices/themeSlice";
import preferencesReducer from "../redux/slices/preferencesSlice";

test("renders search input", () => {
  const store = configureStore({
    reducer: {
      search: searchReducer,
      theme: themeReducer,
      preferences: preferencesReducer,
    },
  });

  render(
    <Provider store={store}>
      <Header />
    </Provider>
  );

  expect(
    screen.getByPlaceholderText(
      "Search..."
    )
  ).toBeInTheDocument();
});