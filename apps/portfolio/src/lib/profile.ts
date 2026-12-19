import { getImage } from "astro:assets";
import portrait from "@assets/portrait.jpg";
import { type Language, languageTags } from "@i18n/ui.ts";
import { translate } from "@i18n/utils.ts";
import { experiences } from "@lib/experience.ts";

export const profileUrls = {
  github: "https://github.com/fredericbahr",
  linkedin: "https://www.linkedin.com/in/frederic-bahr-446925251/",
};

/** schema.org data that tells search engines who the home page is about. */
export async function getProfileSchema(lang: Language, url: URL) {
  const image = await getImage({ src: portrait, width: 640 });
  const currentJob = experiences.find((experience) => experience.endDate === "present");

  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: url.href,
    inLanguage: languageTags[lang],
    mainEntity: {
      "@type": "Person",
      // The same in every language, so search engines see one person.
      "@id": new URL("/#person", url).href,
      name: "Frederic Bahr",
      url: new URL("/", url).href,
      image: new URL(image.src, url).href,
      address: { "@type": "PostalAddress", addressLocality: "Leipzig", addressCountry: "DE" },
      sameAs: Object.values(profileUrls),
      ...(currentJob && {
        jobTitle: translate(currentJob.title, lang),
        worksFor: { "@type": "Organization", name: currentJob.company, url: currentJob.companyUrl },
        knowsAbout: currentJob.skills.map((skill) => translate(skill, lang)),
      }),
    },
  };
}
