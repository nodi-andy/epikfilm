/**
 * Helpers to load content by locale. Entry id format is {lang}/{slug} (e.g. de/ganz-unten).
 */
import { getCollection, getEntry } from "astro:content";
import type { Locale } from "./i18n";

type CollectionName = "films" | "news" | "team";

/**
 * Load a single entry by collection, locale, and slug.
 * Returns undefined if the entry does not exist.
 */
export async function getLocalizedEntry<K extends CollectionName>(
  collection: K,
  lang: Locale,
  slug: string,
) {
  const id = `${lang}/${slug}`;
  return getEntry(collection, id);
}

/**
 * Load all entries for a collection in the given locale.
 * Entry ids are filtered by lang prefix (e.g. de/... or en/...).
 */
export async function getLocalizedCollection<K extends CollectionName>(
  collection: K,
  lang: Locale,
) {
  const all = await getCollection(collection);
  const prefix = `${lang}/`;
  return all.filter((entry) => entry.id.startsWith(prefix));
}

/**
 * Extract slug from a localized entry id (e.g. "de/ganz-unten" -> "ganz-unten").
 */
export function slugFromEntryId(entryId: string): string {
  const idx = entryId.indexOf("/");
  return idx >= 0 ? entryId.slice(idx + 1) : entryId;
}
