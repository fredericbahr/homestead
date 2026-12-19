// Relative import: astro.config.mjs loads this module, where the tsconfig path aliases do not resolve.
import { getPathWithoutLang } from "../i18n/utils.ts";

/** Slugs of the legal pages. Each has a Markdown file per language in `src/legal/<lang>/`. */
export const legalDocuments = ["impressum", "datenschutz"] as const;

export type LegalDocument = (typeof legalDocuments)[number];

const trailingSlash = /\/$/;

/**
 * Whether `pathname` is a legal page in any language. These pages are noindex
 * and left out of the sitemap so search engines don't list the postal address.
 */
export function isLegalPath(pathname: string): boolean {
  const path = getPathWithoutLang(pathname).replace(trailingSlash, "");

  return legalDocuments.some((document) => path === `/${document}`);
}
