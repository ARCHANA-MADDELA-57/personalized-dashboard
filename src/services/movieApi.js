import axios from "axios";

export const fetchMoviesAPI = async () => {
  const response = await axios.get(
    "https://api.tvmaze.com/shows"
  );

  return response.data;
};