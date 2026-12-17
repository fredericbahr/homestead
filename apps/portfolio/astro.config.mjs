// @ts-check

import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import swup from "@swup/astro";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, fontProviders } from "astro/config";
import compressor from "astro-compressor";
import robotsTxt from "astro-robots-txt";
import { defaultLang, languageTags, locales } from "./src/i18n/ui.ts";
import { isLegalPath } from "./src/lib/legal.ts";

// https://astro.build/config
export default defineConfig({
  site: "https://fredericbahr.github.io/",
  // Astro 7 defaults to "jsx", which strips whitespace between inline elements
  // and would glue words in the copy together. Keep the Astro 6 behavior.
  compressHTML: true,
  // Orbitron is a variable font: one self-hosted file covers every weight.
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: "Orbitron",
      cssVariable: "--font-orbitron",
      weights: ["400 900"],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["system-ui", "sans-serif"],
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [
    react(),
    sitemap({
      i18n: { defaultLocale: defaultLang, locales: languageTags },
      filter: (page) => !isLegalPath(new URL(page).pathname),
    }),
    swup({ progress: true, smoothScrolling: false }),
    compressor(),
    robotsTxt(),
  ],
  i18n: {
    locales,
    defaultLocale: defaultLang,
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
