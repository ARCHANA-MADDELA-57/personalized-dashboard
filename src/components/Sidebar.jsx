import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";

import {
  FaTimes,
} from "react-icons/fa";

function Sidebar({
  sidebarOpen,
  setSidebarOpen,
}) {
  const darkMode = useSelector(
    (state) => state.theme.darkMode
  );

  return (
    <>
      {/* Overlay */}

      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() =>
            setSidebarOpen(false)
          }
        />
      )}

      <aside
        className={`
          fixed
          top-0
          left-0
          h-screen
          w-64
          z-50
          transform
          transition-transform
          duration-300
          ${
            sidebarOpen
              ? "translate-x-0"
              : "-translate-x-full"
          }
          lg:translate-x-0
          ${
            darkMode
              ? "bg-gray-900 text-white"
              : "bg-white text-black border-r"
          }
        `}
      >
        <div className="p-5">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-2xl font-bold">
              Dashboard
            </h1>

            <button
              className="lg:hidden"
              onClick={() =>
                setSidebarOpen(false)
              }
            >
              <FaTimes size={22} />
            </button>
          </div>

          <nav className="flex flex-col gap-5">
            <NavLink
              to="/"
              onClick={() =>
                setSidebarOpen(false)
              }
              className={({ isActive }) =>
                isActive
                  ? "font-bold text-blue-500"
                  : ""
              }
            >
              Feed
            </NavLink>

            <NavLink
              to="/trending"
              onClick={() =>
                setSidebarOpen(false)
              }
              className={({ isActive }) =>
                isActive
                  ? "font-bold text-blue-500"
                  : ""
              }
            >
              Trending
            </NavLink>

            <NavLink
              to="/favorites"
              onClick={() =>
                setSidebarOpen(false)
              }
              className={({ isActive }) =>
                isActive
                  ? "font-bold text-blue-500"
                  : ""
              }
            >
              Favorites
            </NavLink>

            <NavLink
              to="/settings"
              onClick={() =>
                setSidebarOpen(false)
              }
              className={({ isActive }) =>
                isActive
                  ? "font-bold text-blue-500"
                  : ""
              }
            >
              Settings
            </NavLink>
          </nav>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;