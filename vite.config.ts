import { defineConfig, type Plugin } from "vite";

/** GoatCounter page counting, added to production builds only (as on john.hartnup.uk). */
const goatcounter: Plugin = {
  name: "goatcounter",
  apply: "build",
  transformIndexHtml: () => [
    {
      tag: "script",
      attrs: { "data-goatcounter": "https://ukslim.goatcounter.com/count", async: true, src: "//gc.zgo.at/count.js" },
      injectTo: "head",
    },
  ],
};

export default defineConfig({
  // Relative asset paths, so the build works at any address,
  // including GitHub Pages' /advent-2026/ subpath.
  base: "./",
  plugins: [goatcounter],
});
