/**
 * Main navigation and legal links. Labels come from i18n (t("nav.projekte", locale)).
 * Paths are canonical (English); hrefs are built via pathForLocale() using translated routes.
 */
import type { Locale } from "./i18n";
import { useTranslatedPath } from "./i18n/routes";

interface NavItem {
  key: string;
  path: string;
  /** Other canonical paths that also mark this item as the current one. */
  activeFor?: readonly string[];
}

/** News is the start page. The team is part of "Über uns", so its pages highlight that item. */
export const mainNavKeys: readonly NavItem[] = [
  { key: "nav.news", path: "/" },
  { key: "nav.projekte", path: "/films" },
  { key: "nav.workshops", path: "/workshops" },
  { key: "nav.productionService", path: "/production-service" },
  { key: "nav.uberUns", path: "/uber_uns", activeFor: ["/team"] },
  { key: "nav.kontakt", path: "/kontakt" },
];

export const legalNavKeys = [
  { key: "legal.impressum" as const, path: "/impressum" },
  { key: "legal.datenschutz" as const, path: "/datenschutzerklaerung" },
] as const;

/** True when the page at `canonicalPath` belongs to the nav item. */
export function isNavItemActive(item: NavItem, canonicalPath: string): boolean {
  if (item.path === "/") return canonicalPath === "/";
  return [item.path, ...(item.activeFor ?? [])].some(
    (path) => canonicalPath === path || canonicalPath.startsWith(`${path}/`),
  );
}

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

/** Where the team list lives: a section of the "Über uns" page. */
export function teamPathForLocale(locale: Locale): string {
  return `${pathForLocale("/uber_uns", locale)}#team`;
}
