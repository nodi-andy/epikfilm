/**
 * Main navigation and legal links. Labels come from i18n (t("nav.projekte", locale)).
 * hrefs are locale-prefixed via pathForLocale() where used.
 */
import type { Locale } from "./i18n";

export const mainNavKeys = [
  { key: "nav.projekte" as const, path: "/filme" },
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

/** Full path for a page (e.g. /filme, /en/filme). */
export function pathForLocale(path: string, locale: Locale): string {
  const base = basePathForLocale(locale);
  const p = path.startsWith("/") ? path : `/${path}`;
  return base ? `${base}${p}` : p;
}
