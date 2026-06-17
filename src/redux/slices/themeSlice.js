import { createSlice } from "@reduxjs/toolkit";

const savedTheme =
  typeof window !== "undefined"
    ? localStorage.getItem("darkMode") ===
      "true"
    : false;

const themeSlice = createSlice({
  name: "theme",

  initialState: {
    darkMode: savedTheme,
  },

  reducers: {
    toggleTheme: (state) => {
      state.darkMode = !state.darkMode;

      localStorage.setItem(
        "darkMode",
        state.darkMode
      );
    },
  },
});

export const { toggleTheme } =
  themeSlice.actions;

export default themeSlice.reducer;