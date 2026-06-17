import Layout from "../components/Layout";

import { useDispatch, useSelector } from "react-redux";

import { toggleCategory } from "../redux/slices/preferencesSlice";

import { clearFavorites } from "../redux/slices/favoritesSlice";

import { toggleTheme } from "../redux/slices/themeSlice";

function Settings() {
  const dispatch = useDispatch();

  const darkMode = useSelector((state) => state.theme.darkMode);

  const favorites = useSelector((state) => state.favorites);

  const categories = useSelector((state) => state.preferences.categories) || [];

  const uniqueCategories = [...new Set(categories)];

  const allCategories = [
    "technology",
    "sports",
    "business",
    "health",
    "science",
    "entertainment",
  ];

  const handleCategoryChange = (category) => {
    dispatch(toggleCategory(category));
  };

  const cardClass = `
    rounded-xl shadow p-6 mb-6
    ${darkMode ? "bg-gray-800 text-white" : "bg-white text-black"}
  `;

  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        <h1
          className={`text-3xl font-bold mb-8 ${
            darkMode ? "text-white" : "text-black"
          }`}
        >
          ⚙️ Settings
        </h1>

        {/* Theme */}

        <div className={cardClass}>
          <h2 className="text-xl font-semibold mb-4">Theme</h2>

          <button
            onClick={() => dispatch(toggleTheme())}
            className="bg-black text-white px-5 py-2 rounded hover:opacity-90"
          >
            {darkMode ? "☀️ Switch to Light Mode" : "🌙 Switch to Dark Mode"}
          </button>
        </div>

        {/* Categories */}

        <div className={cardClass}>
          <h2 className="text-xl font-semibold mb-4">News Categories</h2>

          <div className="flex flex-wrap gap-3">
            {allCategories.map((category) => (
              <button
                key={category}
                onClick={() => handleCategoryChange(category)}
                className={`px-4 py-2 rounded-lg transition ${
                  uniqueCategories.includes(category)
                    ? "bg-blue-500 text-white"
                    : darkMode
                    ? "bg-gray-700 text-white"
                    : "bg-gray-200 text-black"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Favorites */}

        <div className={cardClass}>
          <h2 className="text-xl font-semibold mb-4">Favorites</h2>

          <p className="mb-4">Total Favorites: {favorites.length}</p>

          <button
            onClick={() => dispatch(clearFavorites())}
            className="bg-red-500 text-white px-5 py-2 rounded hover:bg-red-600"
          >
            Clear Favorites
          </button>
        </div>

        {/* Statistics */}

        <div className={cardClass}>
          <h2 className="text-xl font-semibold mb-4">Dashboard Statistics</h2>

          <ul className="space-y-3">
            <li>⭐ Favorites Saved: {favorites.length}</li>

            <li>📰 Categories Selected: {uniqueCategories.length}</li>

            <li>📂 Active Categories: {uniqueCategories.join(", ")}</li>

            <li>🎨 Theme: {darkMode ? "Dark" : "Light"}</li>
          </ul>
        </div>
      </div>
    </Layout>
  );
}

export default Settings;
