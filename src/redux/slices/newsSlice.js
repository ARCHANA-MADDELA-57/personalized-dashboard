import {
  createSlice,
  createAsyncThunk,
} from "@reduxjs/toolkit";

import { fetchNewsAPI } from "../../services/newsApi";

// ✅ FIXED THUNK (important change)
export const fetchNews = createAsyncThunk(
  "news/fetchNews",
  async (categories) => {
    return await fetchNewsAPI(categories);
  }
);

const newsSlice = createSlice({
  name: "news",

  initialState: {
    data: [],
    loading: false,
    error: null,
  },

  extraReducers: (builder) => {
    builder

      .addCase(fetchNews.pending, (state) => {
        state.loading = true;
      })

      .addCase(fetchNews.fulfilled, (state, action) => {
        state.loading = false;

        // ✅ structured category-wise data
        state.data = action.payload.flatMap((section) =>
          (section.articles || []).map((item) => ({
            ...item,
            category: section.category,
          }))
        );
      })

      .addCase(fetchNews.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default newsSlice.reducer;