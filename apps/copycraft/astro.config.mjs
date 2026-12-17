import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import swup from "@swup/astro";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, fontProviders } from "astro/config";
import compressor from "astro-compressor";
import robotsTxt from "astro-robots-txt";

export default defineConfig({
  site: "https://buchstabenfeder.de",
  trailingSlash: "never",
  // Astro 7 defaults to "jsx", which strips whitespace between inline elements
  // and would glue words in the copy together. Keep the Astro 6 behavior.
  compressHTML: true,
  integrations: [
    react(),
    sitemap({ lastmod: new Date("2026-05-18") }),
    swup({ progress: true, smoothScrolling: false }),
    compressor(),
    robotsTxt(),
  ],
  vite: { plugins: [tailwindcss()] },
  server: {
    port: 3001,
    open: true,
  },
  build: {
    format: "file",
  },
  fonts: [
    {
      provider: fontProviders.google(),
      name: "Delius",
      cssVariable: "--font-hand",
      weights: [300, 400, 500, 600, 700, 800],
      fallbacks: ["serif"],
      display: "swap",
    },
    {
      provider: fontProviders.google(),
      name: "Open Sans",
      cssVariable: "--font-sans",
      weights: [300, 400, 500, 600, 700, 800],
      fallbacks: ["sans-serif"],
      display: "swap",
    },
    {
      provider: fontProviders.google(),
      name: "Marcellus",
      cssVariable: "--font-heading",
      weights: [300, 400, 500, 600, 700, 800],
      fallbacks: ["serif"],
      display: "swap",
    },
    {
      provider: fontProviders.google(),
      name: "Indie Flower",
      cssVariable: "--font-quote",
      weights: [300, 400, 500, 600, 700, 800],
      fallbacks: ["cursive"],
      display: "swap",
    },
  ],
});
