// @ts-check

import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import swup from "@swup/astro";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, envField, fontProviders } from "astro/config";
import compressor from "astro-compressor";
import robotsTxt from "astro-robots-txt";
import { defaultLang, languageTags, locales } from "./src/i18n/ui.ts";
import { isInSitemap } from "./src/lib/sitemap.ts";

// https://astro.build/config
export default defineConfig({
  site: "https://fredericbahr.github.io",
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
  env: {
    // Optional so local builds work without a .env. The contact form shows its
    // error message when they are missing.
    schema: {
      PUBLIC_EMAILJS_PUBLIC_KEY: envField.string({ context: "client", access: "public", optional: true }),
      PUBLIC_EMAILJS_SERVICE_ID: envField.string({ context: "client", access: "public", optional: true }),
      PUBLIC_EMAILJS_TEMPLATE_ID: envField.string({ context: "client", access: "public", optional: true }),
    },
  },
  vite: {
    // Astro scans every .tsx file for client dependencies, including the
    // server-only og-image.tsx. resvg is a native binary that Vite can't bundle.
    optimizeDeps: { exclude: ["@resvg/resvg-js"] },
    plugins: [tailwindcss()],
  },
  integrations: [
    react(),
    sitemap({
      i18n: { defaultLocale: defaultLang, locales: languageTags },
      filter: (page) => isInSitemap(new URL(page).pathname),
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
