import type { Localized, Translatable } from "@i18n/ui.ts";
import { getPathWithoutLang } from "@i18n/utils.ts";
import { isLegalPath } from "@lib/legal.ts";

export interface ChatLink {
  label: Translatable;
  /** A page of this site, without a language prefix. */
  path: string;
}

export interface ChatAnswer {
  /** Shows the CV as a download below the text. */
  cv?: boolean;
  link?: ChatLink;
  text: Localized;
}

export interface ChatTopic {
  answers: ChatAnswer[];
  id: string;
  question: Localized;
}

export const greeting: ChatAnswer[] = [
  { text: { de: "Hi, ich bin Frederics Chatbot 🤖", en: "Hi, I'm Frederic's chatbot 🤖" } },
  { text: { de: "Was möchtest du wissen?", en: "What would you like to know?" } },
];

export const contactLink: ChatLink = {
  label: { de: "Zum Kontaktformular", en: "Contact form" },
  path: "/contact",
};

/** The questions a visitor can pick, in the order they are offered. */
export const topics: ChatTopic[] = [
  {
    id: "current-work",
    question: { de: "Woran arbeitet Frederic gerade?", en: "What is Frederic working on?" },
    answers: [
      {
        text: {
          de: "Bei ipoque entwickelt er das interne Designsystem in leitender Rolle weiter, von Migrationen bis zum API-Design der Komponenten.",
          en: "At ipoque, he has a lead role in developing the internal design system, from migrations to component API design.",
        },
        link: { label: { de: "Zur Erfahrung", en: "See experience" }, path: "/#experience" },
      },
    ],
  },
  {
    id: "projects",
    question: {
      de: "Welches Projekt soll ich mir zuerst ansehen?",
      en: "Which project should I look at first?",
    },
    answers: [
      {
        text: {
          de: "QR-Sight: Damit erstellen Kommunen digitale Infotafeln für ihre Sehenswürdigkeiten.",
          en: "QR-Sight: municipalities use it to create digital information boards for their sights.",
        },
        link: { label: "QR-Sight", path: "/qr-sight" },
      },
      {
        text: {
          de: "Oder Kirmize: Damit planen Vereine aus seiner Heimat ihre Termine und Veranstaltungen.",
          en: "Or Kirmize: clubs from his home region use it to plan their appointments and events.",
        },
        link: { label: "Kirmize", path: "/kirmize" },
      },
    ],
  },
  {
    id: "ai",
    question: { de: "Wie nutzt Frederic KI?", en: "How does Frederic use AI?" },
    answers: [
      {
        text: {
          de: "Er nutzt Matt Pococks Workflow und Skills, um durch gezielte Grilling Sessions ein gemeinsames Verständnis zu schaffen. Aufgezeichnete Sessions und ein selbstlernender Regelprozess sichern kontinuierlich die Codequalität.",
          en: "He applies Matt Pocock’s workflows and skills to establish shared understanding through structured grilling sessions. Recorded sessions and a self-learning rule system continuously enforce code quality.",
        },
      },
      {
        text: {
          de: "Ich bin übrigens keine KI, nur ein gut vorbereitetes Skript.",
          en: "I'm not an AI, by the way, just a well-prepared script.",
        },
      },
    ],
  },
  {
    id: "cv",
    question: { de: "Zeig mir den Lebenslauf.", en: "Show me the CV." },
    answers: [{ text: { de: "Gerne, hier ist er:", en: "Sure, here it is:" }, cv: true }],
  },
  {
    id: "contact",
    question: {
      de: "Ich möchte lieber mit Frederic persönlich reden.",
      en: "I'd rather talk to Frederic directly.",
    },
    answers: [
      {
        text: {
          de: "Schade, aber ich respektiere deine Entscheidung.",
          en: "Sad times, but I respect your decision.",
        },
      },
      {
        text: {
          de: "Schreib meinem Schöpfer, er antwortet so schnell wie möglich!",
          en: "Send my creator a message and he'll reply as soon as he can!",
        },
        link: contactLink,
      },
    ],
  },
  {
    id: "hello",
    question: { de: "Ich wollte nur Hallo sagen.", en: "I just wanted to say hello." },
    answers: [
      { text: { de: "Hey, schön dich kennenzulernen! 👋", en: "Well hello there, nice to meet you! 👋" } },
      {
        text: {
          de: "Danke, dass du dir Frederics Portfolio ansiehst.",
          en: "Thanks for looking at Frederic's portfolio.",
        },
      },
    ],
  },
];

const trailingSlash = /\/$/;

/** The contact and legal pages have no chatbot. */
export function hasChatbot(pathname: string): boolean {
  const isContact = getPathWithoutLang(pathname).replace(trailingSlash, "") === contactLink.path;

  return !(isContact || isLegalPath(pathname));
}
