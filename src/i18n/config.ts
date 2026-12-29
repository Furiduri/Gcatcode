// Single source of truth for the site locales. Consumed by astro.config.mjs
// (i18n routing and sitemap) and by the i18n utils.

// hreflang value emitted for each locale (alternate links and sitemap).
export const hreflangByLocale = {
  en: "en",
  es: "es",
} as const;

export type Locale = keyof typeof hreflangByLocale;

// Open Graph locale (language_TERRITORY) for each locale.
export const ogLocaleByLocale: Record<Locale, string> = {
  en: "en_US",
  es: "es_MX",
};

// BCP 47 tag that formats dates and units in each locale.
export const intlLocaleByLocale: Record<Locale, string> = {
  en: "en-US",
  es: "es-MX",
};

export const locales = Object.keys(hreflangByLocale) as Locale[];

export const defaultLocale: Locale = "es";
