/**
 * Slug translation: canonical content slug <-> locale-specific URL slug.
 * EN film URLs use English slugs (e.g. /en/films/lowest-of-the-low) while content stays keyed by canonical slug (ganz-unten).
 */
import type { Locale } from "../i18n";

/** Canonical slug -> URL slug per locale. Empty or missing = identity (use canonical in URL). */
export type SlugMap = Partial<Record<Locale, Record<string, string>>>;

/** Films: EN uses English URL slugs; DE uses canonical (no map). */
export const filmSlugMap: SlugMap = {
  en: {
    "ganz-unten": "lowest-of-the-low",
    "morgen-war-krieg": "tomorrow-was-war",
    "roter-wein": "red-wine",
    "schwarze-rose": "black-rose",
    "zeit-der-drachen": "time-of-the-dragons",
    // hydra, luzifer-junior, the-postman, vandals unchanged
  },
};

type SlugTranslatedCollection = "films";

const slugMaps: Record<SlugTranslatedCollection, SlugMap> = {
  films: filmSlugMap,
};

/**
 * Return the URL slug for a given canonical slug in the given locale.
 * If no mapping exists, returns the canonical slug (e.g. DE, or EN for unmapped films).
 */
export function getUrlSlugForEntry(
  collection: SlugTranslatedCollection,
  locale: Locale,
  canonicalSlug: string,
): string {
  const map = slugMaps[collection]?.[locale];
  return map?.[canonicalSlug] ?? canonicalSlug;
}

/**
 * Resolve a URL slug back to the canonical slug for loading content.
 * If no reverse mapping exists, returns the given slug (backward compatibility).
 */
export function getCanonicalSlugFromUrl(
  collection: SlugTranslatedCollection,
  locale: Locale,
  urlSlug: string,
): string {
  const map = slugMaps[collection]?.[locale];
  if (!map) return urlSlug;
  const entry = Object.entries(map).find(([, url]) => url === urlSlug);
  return entry ? entry[0] : urlSlug;
}
