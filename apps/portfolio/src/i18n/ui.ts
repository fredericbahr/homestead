import { de } from "./de.ts";
import { en } from "./en.ts";
import type { Translations } from "./translations.ts";

export const languages = {
  de: "Deutsch",
  en: "English",
} as const;

export type Language = keyof typeof languages;

export const locales = Object.keys(languages) as Language[];

export const defaultLang: Language = "de";

export const showDefaultLang = false;

/** BCP 47 tags for hreflang and the sitemap. */
export const languageTags: Record<Language, string> = {
  de: "de-DE",
  en: "en-US",
};

/** Open Graph locales. */
export const ogLocales: Record<Language, string> = {
  de: "de_DE",
  en: "en_US",
};

/** A value that differs per language. */
export type Localized<T = string> = Record<Language, T>;

/** Text that is either the same in every language (names, technologies) or localized. */
export type Translatable = string | Localized;

export interface LanguageProp {
  lang: Language;
}

export const ui: Record<Language, Translations> = { de, en };

/** sessionStorage key: set once the visitor dismissed the language suggestion or picked a language. */
export const languageChoiceStorageKey = "language-choice-made";
