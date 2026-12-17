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

const de = {
  "nav.about": "Über mich",
  "nav.experience": "Erfahrung",
  "nav.projects": "Projekte",
  "nav.contact": "Kontakt",

  "hero.intro": "Hey, ich bin",
  "hero.description":
    "Ich entwickle leidenschaftlich innovative Lösungen zur Optimierung von Arbeitsabläufen und Steigerung der Produktivität der Nutzer durch benutzerfreundliche Webanwendungen.",
  "hero.contact": "Kontakt",

  "about.heading": "Über mich",
  "about.sectionOne":
    "Ich bin Frederic Bahr, ein leidenschaftlicher Softwareentwickler aus Leipzig, Deutschland. Seit meiner ersten Berührung im Jahr 2017 während eines Schulprojektes entdeckte ich meine Leidenschaft für die Webentwicklung. Seither verbessere und vertiefe ich kontinuierlich meine Fähigkeiten und Kenntnisse. Darüberhinaus bietet mir ein akademischer Hintergrund in Medieninformatik ein solides Fundament und untermauert meine Expertise.",
  "about.sectionTwo":
    "Besonders fasziniert bin ich von der Entwicklung hochwertiger User Interfaces, die durch eine intuitive Benutzeroberfläche Prozesse für Nutzer vereinfachen. Meine Begeisterung für dieses Feld treibt mich dazu an, stets neue Technologien und Frameworks zu erforschen und mich weiterzuentwickeln. Dabei lege ich großen Wert auf eine saubere und strukturierte Codebasis, die eine Wartbarkeit und Skalierbarkeit gewährleistet.",
  "about.sectionThree":
    "Neben meiner beruflichen Tätigkeit entwickel ich in meiner Freizeit eine cloudbasierte Anwendung zur Verwaltung von Terminen für kleine Vereine in meiner Heimat.",
  "about.sectionFour":
    "Mit einem klaren Fokus auf Qualität und Benutzerfreundlichkeit strebe ich danach, innovative Lösungen zu entwickeln, die einen echten Mehrwert bieten. Dafür verwende ich meistens:",

  "experience.heading": "Erfahrung",
  "experience.subheading": "Mein bisheriger Werdegang",
  "experience.cv": "Lebenslauf",

  "projects.heading": "Projekte",
  "projects.tab": "Auswahl",
  "projects.tooltip.website": "Webseite",
  "projects.tooltip.github": "GitHub",
  "projects.breadcrumb.home": "Start",
  "projects.detail.time-range": "Zeitraum",
  "projects.detail.focus": "Fokus",
  "projects.detail.goal": "Ziel",
  "projects.detail.implementation": "Umsetzung",
  "projects.detail.technologies": "Technologien",
  "projects.detail.screenshots": "Screenshots",

  "footer.developedBy": " Entwickelt von Frederic Bahr mit ",
  "footer.rights": ". Alle Rechte vorbehalten. ",

  "theme.light": "Helles Design",
  "theme.dark": "Dunkles Design",
  "theme.system": "System",

  "meta.title": "Portfolio | Frederic Bahr",
  "meta.description":
    "Portfolio von Frederic Bahr - Software Developer für skalierbare Design Systeme und innovative Anwendungen, die Nutzerprobleme lösen und Prozesse vereinfachen.",

  "nav.menu": "Menü",

  "hero.portraitAlt": "Portrait von Frederic Bahr.",

  "experience.cvFile": "/lebenslauf.pdf",
  "experience.present": "Heute",

  "contact.heading": "Komm mit mir ins Gespräch - Ich bin nur eine Nachricht entfernt!",
  "contact.intro":
    "Für eine gute Unterhaltung bin ich immer zu haben, sei es über ein Projekt, ein Jobangebot oder einfach nur, um Hallo zu sagen. Zögere nicht, mich über das Kontaktformular oder direkt per E-Mail zu erreichen.",
  "contact.prompt": "Schreib mir eine Nachricht!",
  "contact.name": "Name",
  "contact.email": "E-Mail",
  "contact.message": "Nachricht",
  "contact.send": "Senden",
  "contact.sending": "Wird gesendet …",
  "contact.success": "Danke für deine Nachricht! Ich melde mich so bald wie möglich bei dir.",
  "contact.error":
    "Deine Nachricht konnte nicht gesendet werden. Versuch es bitte später noch einmal oder schreib mir direkt eine E-Mail.",
  "contact.required": "Bitte fülle dieses Feld aus.",
  "contact.invalidEmail": "Bitte gib eine gültige E-Mail-Adresse ein.",
  "contact.honeypot": "Dieses Feld leer lassen",

  "og.role": "Softwareentwickler aus Leipzig",
  "og.project": "Projekt",

  "notFound.heading": "Seite nicht gefunden",
  "notFound.text":
    "Diese Seite gibt es nicht oder nicht mehr. Vielleicht hat sich ein Tippfehler in die Adresse geschlichen.",
  "notFound.home": "Zur Startseite",

  "footer.binaryAlt": "Binär",
  "footer.impressum": "Impressum",
  "footer.datenschutz": "Datenschutz",
  "footer.legal": "Rechtliches",

  "theme.select": "Design auswählen",

  "language.select": "Sprache auswählen",
  "language.suggestion": "Diese Seite gibt es auch auf Deutsch.",
  "language.switch": "Auf Deutsch lesen",
  "language.dismiss": "Hinweis schließen",
};

export type UiKey = keyof typeof de;

/** Every language must define every key that German defines. */
export const ui: Record<Language, Record<UiKey, string>> = {
  de,
  en: {
    "nav.about": "About me",
    "nav.experience": "Experience",
    "nav.projects": "Projects",
    "nav.contact": "Contact",

    "hero.intro": "Hey, I am",
    "hero.description":
      "I specialize in creating innovative solutions designed to streamline processes, drive digital transformation, and enhance the customer experience.",
    "hero.contact": "Contact me",

    "about.heading": "About me",
    "about.sectionOne":
      "I'm Frederic Bahr, an enthusiastic software developer hailing from Leipzig, Germany. My journey into the world of web development began with a school project back in 2017, igniting a passion that has only grown since. Over time, I've honed and expanded my skills, delving deeper into the intricacies of the field. Moreover, my academic background in media informatics not only lays a strong foundation but also reinforces my expertise in the domain.",
    "about.sectionTwo":
      "I'm particularly fascinated by the development of high-quality user interfaces that streamline processes for users through an intuitive interface. My enthusiasm for this field drives me to constantly explore new technologies and frameworks and to continue evolving. I place great emphasis on maintaining a clean and structured codebase that ensures maintainability and scalability.",
    "about.sectionThree":
      "In addition to my professional work, I develop a cloud-based application in my free time for managing appointments for small local clubs based in my hometown.",
    "about.sectionFour":
      "With a clear focus on quality and user-friendliness, I strive to develop innovative solutions that provide real value. For this, I mainly use:",

    "experience.heading": "Experience",
    "experience.subheading": "My professional journey",
    "experience.cv": "Curriculum Vitae",

    "projects.heading": "Projects",
    "projects.tab": "Featured",
    "projects.tooltip.website": "Website",
    "projects.tooltip.github": "GitHub",
    "projects.breadcrumb.home": "Home",
    "projects.detail.time-range": "Time range",
    "projects.detail.focus": "Focus",
    "projects.detail.goal": "Goals",
    "projects.detail.implementation": "Implementation",
    "projects.detail.technologies": "Technologies",
    "projects.detail.screenshots": "Screenshots",

    "footer.developedBy": " Developed by Frederic Bahr with ",
    "footer.rights": ". All rights reserved. ",

    "theme.light": "Light theme",
    "theme.dark": "Dark theme",
    "theme.system": "System",

    "meta.title": "Portfolio | Frederic Bahr",
    "meta.description":
      "Portfolio of Frederic Bahr - software developer building scalable design systems and innovative applications that solve user problems and simplify processes.",

    "nav.menu": "Menu",

    "hero.portraitAlt": "Portrait of Frederic Bahr.",

    "experience.cvFile": "/cv.pdf",
    "experience.present": "Present",

    "contact.heading": "Let's talk - I'm just a message away!",
    "contact.intro":
      "I'm always up for a good conversation, whether it's about a project, a job offer or just to say hello. Don't hesitate to reach out through the contact form or directly by email.",
    "contact.prompt": "Send me a message!",
    "contact.name": "Name",
    "contact.email": "Email",
    "contact.message": "Message",
    "contact.send": "Send",
    "contact.sending": "Sending …",
    "contact.success": "Thanks for your message! I'll get back to you as soon as I can.",
    "contact.error": "Your message couldn't be sent. Please try again later or email me directly.",
    "contact.required": "Please fill in this field.",
    "contact.invalidEmail": "Please enter a valid email address.",
    "contact.honeypot": "Leave this field empty",

    "og.role": "Software developer from Leipzig",
    "og.project": "Project",

    "notFound.heading": "Page not found",
    "notFound.text": "This page doesn't exist, or not anymore. Maybe a typo slipped into the address.",
    "notFound.home": "Back to the home page",

    "footer.binaryAlt": "Binary",
    "footer.impressum": "Legal notice",
    "footer.datenschutz": "Privacy",
    "footer.legal": "Legal",

    "theme.select": "Select theme",

    "language.select": "Select language",
    "language.suggestion": "This page is also available in English.",
    "language.switch": "Read in English",
    "language.dismiss": "Dismiss notice",
  },
};

/** sessionStorage key: set once the visitor dismissed the language suggestion or picked a language. */
export const languageChoiceStorageKey = "language-choice-made";
