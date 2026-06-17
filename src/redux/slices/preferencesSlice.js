import { createSlice } from "@reduxjs/toolkit";

const savedCategories =
  JSON.parse(
    localStorage.getItem("categories")
  ) || ["technology"];

const preferencesSlice = createSlice({
  name: "preferences",

  initialState: {
    categories: savedCategories,
  },

  reducers: {
    toggleCategory: (
      state,
      action
    ) => {
      const category =
        action.payload;

      const exists =
        state.categories.includes(
          category
        );

      if (exists) {
        state.categories =
          state.categories.filter(
            (item) =>
              item !== category
          );
      } else {
        state.categories.push(
          category
        );
      }

      if (
        state.categories.length === 0
      ) {
        state.categories = [
          "technology",
        ];
      }

      localStorage.setItem(
        "categories",
        JSON.stringify(
          state.categories
        )
      );
    },
  },
});

export const {
  toggleCategory,
} = preferencesSlice.actions;

export default preferencesSlice.reducer;