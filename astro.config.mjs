import { satteri } from "@astrojs/markdown-satteri";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import expressiveCode from "astro-expressive-code";
import { defineConfig } from "astro/config";

import { accessibleEmojis } from "./plugins/accessible-emojis.js";
import { autolinkHeadings } from "./plugins/autolink-headings.js";

// https://astro.build/config
export default defineConfig({
  site: "https://udohjeremiah.com",
  integrations: [expressiveCode(), mdx(), sitemap()],
  markdown: {
    processor: satteri({
      hastPlugins: [accessibleEmojis(), autolinkHeadings()],
    }),
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
