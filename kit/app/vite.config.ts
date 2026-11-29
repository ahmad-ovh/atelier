import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// base "./" = relative asset URLs: the built folder works when dragged to
// Netlify Drop, opened from a GitHub Pages sub-path, or double-clicked.
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
  build: { outDir: "publish", emptyOutDir: true, assetsDir: "static" },
});
