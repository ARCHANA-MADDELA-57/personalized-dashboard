import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],

  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: "./src/tests/setup.js",

    exclude: [
      "tests/**",
      "node_modules/**",
    ],
  },
  server: {
    proxy: {
      "/api": "http://localhost:5000",
    },
  },
});