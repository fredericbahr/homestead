// Relative imports: the OG endpoint runs this at build time; keep it free of browser-only code.
import { type Language, locales } from "../i18n/ui.ts";
import { getLangFromUrl, getPathWithoutLang, getTranslations, translate } from "../i18n/utils.ts";
import { type Project, projects } from "./projects.ts";

export const ogImageSize = { width: 1200, height: 630 };

/** What one share image shows. */
export interface OgImage {
  eyebrow: string;
  lang: Language;
  /** File name without extension: `index`, `contact` or a project slug. */
  slug: string;
  subtitle: string;
  title: string;
}

const name = "Frederic Bahr";
const slashes = /^\/+|\/+$/g;

const realProjects = projects.filter((project): project is Project => project !== null);
const projectSlug = (project: Project) => project.url.replace(slashes, "");

/** Every share image the site has: home, contact and each project, per language. */
export function getOgImages(): OgImage[] {
  return locales.flatMap((lang) => {
    const t = getTranslations(lang);
    const profile = { lang, title: name, subtitle: t("og.role") };

    return [
      { ...profile, slug: "index", eyebrow: "Portfolio" },
      { ...profile, slug: "contact", eyebrow: t("nav.contact") },
      ...realProjects.map((project) => ({
        lang,
        slug: projectSlug(project),
        eyebrow: t("og.project"),
        title: translate(project.title, lang),
        subtitle: name,
      })),
    ];
  });
}

/** The share image for a page. Pages without their own image (legal, 404) use the home image. */
export function getOgImagePath(url: URL): string {
  const lang = getLangFromUrl(url);
  const path = getPathWithoutLang(url.pathname).replace(slashes, "");
  const hasOwnImage = path === "contact" || realProjects.some((project) => projectSlug(project) === path);

  return `/og/${lang}/${hasOwnImage ? path : "index"}.png`;
}
