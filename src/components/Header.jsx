import {
  useDispatch,
  useSelector,
} from "react-redux";

import {
  useEffect,
  useState,
} from "react";

import {
  FaBars,
} from "react-icons/fa";

import {
  toggleTheme,
} from "../redux/slices/themeSlice";

import {
  setQuery,
} from "../redux/slices/searchSlice";

import {
  toggleCategory,
} from "../redux/slices/preferencesSlice";

function Header({
  setSidebarOpen,
}) {
  const dispatch = useDispatch();

  const darkMode = useSelector(
    (state) => state.theme.darkMode
  );

  const selectedCategories =
    useSelector(
      (state) =>
        state.preferences.categories
    ) || [];

  const [search, setSearch] =
    useState("");

  const categories = [
    "technology",
    "sports",
    "business",
    "health",
    "science",
    "entertainment",
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(setQuery(search));
    }, 500);

    return () =>
      clearTimeout(timer);
  }, [search, dispatch]);

  return (
    <header
      className={`
        sticky
        top-0
        z-30
        shadow
        p-4
        ${
          darkMode
            ? "bg-gray-800 text-white"
            : "bg-white text-black"
        }
      `}
    >
      {/* Top Row */}

      <div className="flex items-center gap-3 mb-4">

        {/* Hamburger */}

        <button
          className="lg:hidden flex-shrink-0"
          onClick={() =>
            setSidebarOpen(true)
          }
        >
          <FaBars size={22} />
        </button>

        {/* Search */}

        <input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className={`
            flex-1
            border
            p-3
            rounded-lg
            min-w-0
            ${
              darkMode
                ? "bg-gray-700 text-white border-gray-600"
                : "bg-white border-gray-300"
            }
          `}
        />

        {/* Theme Toggle */}

        <button
          onClick={() =>
            dispatch(toggleTheme())
          }
          className="
            bg-black
            text-white
            rounded-lg
            px-3
            py-3
            flex
            items-center
            justify-center
            flex-shrink-0
          "
        >
          {/* Mobile */}

          <span className="md:hidden text-lg">
            {darkMode
              ? "☀️"
              : "🌙"}
          </span>

          {/* Desktop */}

          <span className="hidden md:block">
            {darkMode
              ? "☀️ Light Mode"
              : "🌙 Dark Mode"}
          </span>
        </button>

      </div>

      {/* Categories */}

      <div
        className="
          grid
          grid-cols-2
          sm:grid-cols-3
          lg:grid-cols-6
          gap-2
        "
      >
        {categories.map(
          (category) => (
            <button
              key={category}
              onClick={() =>
                dispatch(
                  toggleCategory(
                    category
                  )
                )
              }
              className={`
                px-3
                py-2
                rounded-lg
                text-sm
                capitalize
                transition
                ${
                  selectedCategories.includes(
                    category
                  )
                    ? "bg-blue-500 text-white"
                    : darkMode
                    ? "bg-gray-700 text-white"
                    : "bg-gray-200 text-black"
                }
              `}
            >
              {category}
            </button>
          )
        )}
      </div>
    </header>
  );
}

export default Header;