import { useEffect, useRef } from "react";

import Layout from "../components/Layout";
import Feed from "../components/Feed";

import { useDispatch, useSelector } from "react-redux";

import { fetchNews } from "../redux/slices/newsSlice";
import { fetchMovies } from "../redux/slices/movieSlice";

function Dashboard() {
  const dispatch = useDispatch();

  const categories =
    useSelector((state) => state.preferences.categories) || ["technology"];

  // ✅ stabilize category changes
  const categoryKey = categories.join(",");

  // ✅ prevent duplicate API calls
  const prevKeyRef = useRef("");

  useEffect(() => {
    const validCategories =
      Array.isArray(categories) ? categories : ["technology"];
  
    dispatch(fetchNews([...validCategories])); // 👈 clone array
    dispatch(fetchMovies());
  }, [categoryKey]);

  return (
    <Layout>
      <Feed />
    </Layout>
  );
}

export default Dashboard;