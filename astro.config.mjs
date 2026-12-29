// @ts-check
import { defineConfig } from "astro/config";

import sitemap from "@astrojs/sitemap";

import tailwindcss from "@tailwindcss/vite";

import { defaultLocale, hreflangByLocale, locales } from "./src/i18n/config.ts";

// https://astro.build/config
export default defineConfig({
  site: "https://gcatcode.com",

  i18n: {
    defaultLocale,
    locales,
    routing: {
      prefixDefaultLocale: false,
    },
  },

  integrations: [
    sitemap({
      i18n: { defaultLocale, locales: hreflangByLocale },
    }),
  ],

  vite: {
    // Small scripts and styles stay in their own files: the Content-Security-Policy
    // in firebase.json blocks anything inline.
    build: { assetsInlineLimit: 0 },
    plugins: [tailwindcss()],
  },
});
