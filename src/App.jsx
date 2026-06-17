import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Favorites from "./pages/Favorites";
import Trending from "./pages/Trending";
import Settings from "./pages/Settings";

import { useDispatch, useSelector } from "react-redux";
import { fetchNews } from "./redux/slices/newsSlice";
import { fetchMovies } from "./redux/slices/movieSlice";
import { useEffect } from "react";

export function AppWrapper({ children }) {
  const dispatch = useDispatch();

  const categories =
    useSelector((state) => state.preferences.categories) || ["technology"];

  const categoryKey = categories.join(",");

  useEffect(() => {
    dispatch(fetchNews(categories));
    dispatch(fetchMovies());
  }, [categoryKey, dispatch]);

  return children;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<Dashboard />}
        />

        <Route
          path="/favorites"
          element={<Favorites />}
        />

        <Route
          path="/trending"
          element={<Trending />}
        />

        <Route
          path="/settings"
          element={<Settings />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;