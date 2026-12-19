// Relative imports: astro.config.mjs loads this module, where the tsconfig path aliases do not resolve.
import { getPathWithoutLang } from "../i18n/utils.ts";
import { isLegalPath } from "./legal.ts";

const trailingSlash = /\/$/;

/** Legal pages and 404 pages are noindex, so they stay out of the sitemap too. */
export function isInSitemap(pathname: string): boolean {
  const isNotFound = getPathWithoutLang(pathname).replace(trailingSlash, "") === "/404";
  return !(isNotFound || isLegalPath(pathname));
}
