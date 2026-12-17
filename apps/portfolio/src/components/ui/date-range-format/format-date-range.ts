import type { Language } from "@i18n/ui.ts";
import { getTranslations } from "@i18n/utils.ts";
import { format, type Locale } from "date-fns";
import { de, enUS } from "date-fns/locale";

const dateLocales: Record<Language, Locale> = { de, en: enUS };

/** Formats `startDate - endDate`; an end date of "present" is shown as the translated word. */
export function formatDateRange(startDate: string, endDate: string, pattern: string, lang: Language): string {
  const locale = dateLocales[lang];
  const end =
    endDate === "present"
      ? getTranslations(lang)("experience.present")
      : format(new Date(endDate), pattern, { locale });

  return `${format(new Date(startDate), pattern, { locale })} - ${end}`;
}
