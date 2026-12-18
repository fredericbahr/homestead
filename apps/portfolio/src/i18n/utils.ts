import type { UiKey } from "./translations.ts";
import { defaultLang, type Language, type Localized, locales, showDefaultLang, type Translatable, ui } from "./ui.ts";

function isLanguage(value: string | undefined): value is Language {
  return value !== undefined && (locales as string[]).includes(value);
}

export function getLangFromUrl(url: URL): Language {
  const [, lang] = url.pathname.split("/");

  return isLanguage(lang) ? lang : defaultLang;
}

export function getTranslations(lang: Language) {
  return function t(key: UiKey): string {
    return ui[lang][key];
  };
}

export function getTranslatedPath(lang: Language) {
  return function translatePath(path: string, l: Language = lang): string {
    return !showDefaultLang && l === defaultLang ? path : `/${l}${path}`;
  };
}

/** Picks the value for `lang`. Plain strings are the same in every language. */
export function localize<T>(value: T | Localized<T>, lang: Language): T {
  if (typeof value === "object" && value !== null && !Array.isArray(value) && defaultLang in value) {
    return (value as Localized<T>)[lang];
  }

  return value as T;
}

export function translate(value: Translatable, lang: Language): string {
  return localize<string>(value, lang);
}

/** Strips the language prefix: `/en/contact` becomes `/contact`. */
export function getPathWithoutLang(pathname: string): string {
  const [, first, ...rest] = pathname.split("/");

  if (isLanguage(first)) {
    return `/${rest.join("/")}`;
  }

  return pathname;
}

/** The path of the current page in every language. */
export function getAlternatePaths(url: URL): Localized {
  const path = getPathWithoutLang(url.pathname);
  const translatePath = getTranslatedPath(defaultLang);

  return Object.fromEntries(locales.map((l) => [l, translatePath(path, l)])) as Localized;
}
