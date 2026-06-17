import {
    createSlice,
    createAsyncThunk,
  } from "@reduxjs/toolkit";
  
  import {
    fetchMoviesAPI,
  } from "../../services/movieApi";
  
  export const fetchMovies =
    createAsyncThunk(
      "movies/fetchMovies",
  
      async () => {
        return await fetchMoviesAPI();
      }
    );
  
  const movieSlice = createSlice({
    name: "movies",
  
    initialState: {
      data: [],
      loading: false,
      error: null,
    },
  
    extraReducers: (builder) => {
      builder
  
        .addCase(
          fetchMovies.pending,
          (state) => {
            state.loading = true;
          }
        )
  
        .addCase(
          fetchMovies.fulfilled,
          (state, action) => {
            state.loading = false;
            state.data = action.payload;
          }
        )
  
        .addCase(
          fetchMovies.rejected,
          (state, action) => {
            state.loading = false;
            state.error =
              action.error.message;
          }
        );
    },
  });
  
  export default movieSlice.reducer;