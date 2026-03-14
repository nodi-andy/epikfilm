/**
 * Translation helper: returns string for key in given locale.
 * Keys are dot-path (e.g. "nav.projekte", "ui.readMore").
 * Translation data is assembled in src/i18n.config.ts from feature modules; this module is helper-only for reuse (e.g. example/other projects).
 */
import { dictionaries } from "../i18n.config";

export type Locale = "de" | "en";

const dicts: Record<Locale, Record<string, string | Record<string, string>>> = {
  de: dictionaries.de as Record<string, string | Record<string, string>>,
  en: dictionaries.en as Record<string, string | Record<string, string>>,
};

export function t(key: string, locale: Locale = "de"): string {
  const dict = dicts[locale] ?? dicts.de;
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
