/**
 * Translated routes: canonical route keys (English) map to locale-specific URL segments.
 * DE uses "filme" for films; EN uses "films". Other routes stay the same.
 */
import type { Locale } from "../i18n";

/** Canonical route key -> translated path segment per locale. */
export const routes: Record<Locale, Record<string, string>> = {
  de: {
    films: "filme",
    workshops: "workshops",
    team: "team",
    "production-service": "production-service",
    uber_uns: "ueber-uns",
    kontakt: "kontakt",
    impressum: "impressum",
    datenschutzerklaerung: "datenschutzerklaerung",
  },
  en: {
    films: "films",
    workshops: "workshops",
    team: "team",
    "production-service": "production-service",
    uber_uns: "about-us",
    kontakt: "kontakt",
    impressum: "imprint",
    datenschutzerklaerung: "privacy",
  },
};

/**
 * Returns a function that builds a full URL path for the given locale:
 * - Translates the first path segment using the route map (e.g. /films -> /filme for DE).
 * - For EN, prepends /en; for DE (default), no prefix.
 */
export function useTranslatedPath(locale: Locale): (path: string) => string {
  const base = locale === "en" ? "/en" : "";
  return (path: string) => {
    const p = path.startsWith("/") ? path : `/${path}`;
    const trimmed = p.replace(/\/$/, "") || "/";
    const segments = trimmed === "/" ? [] : trimmed.slice(1).split("/");
    const firstSegment = segments[0];
    const translatedFirst =
      firstSegment && routes[locale][firstSegment] !== undefined
        ? routes[locale][firstSegment]
        : firstSegment;
    const rest = segments.slice(1);
    const pathSegments = translatedFirst ? [translatedFirst, ...rest] : rest;
    const pathPart = pathSegments.length ? `/${pathSegments.join("/")}` : "/";
    return base ? `${base}${pathPart}` : pathPart;
  };
}

/**
 * Reverse lookup: given a URL path segment (e.g. "filme" or "films"), return the canonical route key.
 * Used by the language switcher to build the same page in the other locale.
 */
export function getCanonicalRouteFromSegment(segment: string, locale: Locale): string | undefined {
  const map = routes[locale];
  for (const [canonical, translated] of Object.entries(map)) {
    if (translated === segment) return canonical;
  }
  return undefined;
}

/**
 * Convert a path (possibly with translated segment, e.g. /filme/ganz-unten) to canonical form
 * (e.g. /films/ganz-unten) using the given locale. Use when building language-switcher links.
 */
export function toCanonicalPath(path: string, locale: Locale): string {
  const p = path.startsWith("/") ? path : `/${path}`;
  const trimmed = p.replace(/\/$/, "") || "/";
  if (trimmed === "/") return "/";
  const segments = trimmed.slice(1).split("/");
  const firstSegment = segments[0];
  if (!firstSegment) return p;
  const canonicalFirst = getCanonicalRouteFromSegment(firstSegment, locale) ?? firstSegment;
  const rest = segments.slice(1);
  return canonicalFirst ? `/${canonicalFirst}${rest.length ? `/${rest.join("/")}` : ""}` : p;
}
