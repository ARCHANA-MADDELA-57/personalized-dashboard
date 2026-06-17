import { createSlice } from "@reduxjs/toolkit";

const savedFavorites =
  typeof window !== "undefined"
    ? JSON.parse(
        localStorage.getItem("favorites")
      ) || []
    : [];

const favoritesSlice = createSlice({
  name: "favorites",

  initialState: savedFavorites,

  reducers: {
    toggleFavorite: (
      state,
      action
    ) => {
      const exists = state.find(
        (item) =>
          item.id ===
          action.payload.id
      );

      let newState;

      if (exists) {
        newState = state.filter(
          (item) =>
            item.id !==
            action.payload.id
        );
      } else {
        newState = [
          ...state,
          action.payload,
        ];
      }

      localStorage.setItem(
        "favorites",
        JSON.stringify(
          newState
        )
      );

      return newState;
    },

    clearFavorites: () => {
      localStorage.removeItem(
        "favorites"
      );

      return [];
    },
  },
});

export const {
  toggleFavorite,
  clearFavorites,
} = favoritesSlice.actions;

export default favoritesSlice.reducer;