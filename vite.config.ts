import { defineConfig } from "vite";

export default defineConfig({
  // Relative asset paths, so the build works at any address,
  // including GitHub Pages' /advent-2026/ subpath.
  base: "./",
});
