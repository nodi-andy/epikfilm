/**
 * Translation helper: returns string for key in given locale.
 * Keys are dot-path (e.g. "nav.projekte", "ui.readMore").
 */
import de from "./translations/de.json";
import en from "./translations/en.json";

export type Locale = "de" | "en";

const dictionaries: Record<
  Locale,
  Record<string, string | Record<string, string>>
> = {
  de: de as Record<string, string | Record<string, string>>,
  en: en as Record<string, string | Record<string, string>>,
};

export function t(key: string, locale: Locale = "de"): string {
  const dict = dictionaries[locale] ?? dictionaries.de;
  const parts = key.split(".");
  let value: unknown = dict;
  for (const part of parts) {
    if (value && typeof value === "object" && part in value) {
      value = (value as Record<string, unknown>)[part];
    } else {
      value = undefined;
      break;
    }
  }
  return typeof value === "string" ? value : key;
}
