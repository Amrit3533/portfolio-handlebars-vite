import { defineConfig } from "vite";
import handlebars from "vite-plugin-handlebars";
import fs from "fs";
import path from "path";

export default defineConfig({
  root: "src",
  build: {
    outDir: "../dist",
    emptyOutDir: true,
  },
  plugins: [
    handlebars({
      partialDirectory: "src/templates/partials",
    }),
  ],

  // 👇 Tell Vite explicitly to treat all .hbs files as raw assets
  assetsInclude: ["**/*.hbs"],

  // 👇 Optional: enable file watching for changes
  server: {
    open: "/index.html",
    fs: {
      allow: [".", path.resolve(__dirname, "src")],
    },
  },
});
