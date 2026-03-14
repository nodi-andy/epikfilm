/**
 * i18n config: aggregates all feature translations (like content.config for collections).
 * Core i18n imports dictionaries from here. Add new feature translation modules when needed.
 */

import {
  layoutTranslationsDe,
  layoutTranslationsEn,
} from "./features/layout/translations";
import {
  productionServiceTranslationsDe,
  productionServiceTranslationsEn,
} from "./features/production-service/translations";

type Dict = Record<string, string | Record<string, string>>;

const de: Dict = {
  ...layoutTranslationsDe,
  ...productionServiceTranslationsDe,
};

const en: Dict = {
  ...layoutTranslationsEn,
  ...productionServiceTranslationsEn,
};

export const dictionaries = { de, en } as const;
