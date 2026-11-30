import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwind from "@astrojs/tailwind";
import { fileURLToPath } from "node:url";

export default defineConfig({
  site: "https://palmanworks.github.io",
  base: "/atelier",

  integrations: [
    mdx(),
    tailwind(),
    // sitemap(),
  ],

  vite: {
    resolve: {
      alias: {
        "@layouts": fileURLToPath(new URL("./src/layouts", import.meta.url)),
        "@components": fileURLToPath(
          new URL("./src/components", import.meta.url),
        ),
      },
    },
  },
});
