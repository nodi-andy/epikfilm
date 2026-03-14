/**
 * Main navigation and legal links. Labels come from i18n (t("nav.projekte", locale)).
 * Paths are canonical (English); hrefs are built via pathForLocale() using translated routes.
 */
import type { Locale } from "./i18n";
import { useTranslatedPath } from "./i18n/routes";

export const mainNavKeys = [
  { key: "nav.projekte" as const, path: "/films" },
  { key: "nav.productionService" as const, path: "/production-service" },
  { key: "nav.news" as const, path: "/news" },
  { key: "nav.uberUns" as const, path: "/uber_uns" },
  { key: "nav.team" as const, path: "/team" },
  { key: "nav.kontakt" as const, path: "/kontakt" },
] as const;

export const legalNavKeys = [
  { key: "legal.impressum" as const, path: "/impressum" },
  { key: "legal.datenschutz" as const, path: "/datenschutzerklaerung" },
] as const;

/** Base path for locale: "" for de, "/en" for en. */
export function basePathForLocale(locale: Locale): string {
  return locale === "en" ? "/en" : "";
}

const translatedPathByLocale: Record<Locale, (path: string) => string> = {
  de: useTranslatedPath("de"),
  en: useTranslatedPath("en"),
};

/** Full path for a page with translated route segment (e.g. /filme for DE, /en/films for EN). */
export function pathForLocale(path: string, locale: Locale): string {
  return translatedPathByLocale[locale](path);
}
