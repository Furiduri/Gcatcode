/// <reference types="vitest/config" />
import { getViteConfig } from "astro/config";

// Astro's Vite config resolves `astro:*` virtual modules such as `astro:i18n`.
export default getViteConfig({
  test: {
    include: ["tests/**/*.test.ts"],
  },
});
