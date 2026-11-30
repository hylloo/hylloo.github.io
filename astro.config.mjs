import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://hylloo.github.io",
  trailingSlash: "never",
  build: { format: "file" },
});
