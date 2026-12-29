import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "astro/config";

const fiHakemistoIndeksi = {
  name: "fi-hakemisto-indeksi",
  hooks: {
    "astro:build:done": ({ dir }) => {
      const juuresta = fileURLToPath(dir);
      const lahde = join(juuresta, "fi.html");
      const kohdeKansio = join(juuresta, "fi");
      if (existsSync(lahde)) {
        mkdirSync(kohdeKansio, { recursive: true });
        copyFileSync(lahde, join(kohdeKansio, "index.html"));
      }
    },
  },
};

export default defineConfig({
  site: "https://hylloo.github.io",
  trailingSlash: "never",
  build: { format: "file" },
  integrations: [fiHakemistoIndeksi],
});
