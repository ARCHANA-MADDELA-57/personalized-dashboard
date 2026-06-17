import { useEffect } from "react";

import Layout from "../components/Layout";
import Feed from "../components/Feed";

import {
  useDispatch,
  useSelector,
} from "react-redux";

import {
  fetchNews,
} from "../redux/slices/newsSlice";

import {
  fetchMovies,
} from "../redux/slices/movieSlice";

function Dashboard() {
  const dispatch = useDispatch();

  const categories =
    useSelector(
      (state) =>
        state.preferences.categories
    ) || ["technology"];

  useEffect(() => {
    if (
      !Array.isArray(categories)
    )
      return;

    dispatch(
      fetchNews(categories)
    );

    dispatch(fetchMovies());
  }, [
    dispatch,
    categories,
  ]);

  return (
    <Layout>
      <Feed />
    </Layout>
  );
}

export default Dashboard;