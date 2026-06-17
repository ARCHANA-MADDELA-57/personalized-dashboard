import { useState } from "react";
import { useSelector } from "react-redux";

import Sidebar from "./Sidebar";
import Header from "./Header";

function Layout({ children }) {
  const darkMode = useSelector(
    (state) => state.theme.darkMode
  );

  const [sidebarOpen, setSidebarOpen] =
    useState(false);

  return (
    <div
      className={`min-h-screen ${
        darkMode
          ? "bg-gray-900 text-white"
          : "bg-gray-100 text-black"
      }`}
    >
      <Sidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      <div className="lg:ml-64">
        <Header
          setSidebarOpen={setSidebarOpen}
        />

        <main className="p-4 md:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}

export default Layout;