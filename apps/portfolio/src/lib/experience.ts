/*
 * COPYRIGHT (C) 2024 Frederic Bahr
 *
 * The PROGRAM is protected by national and international copyright laws and conventions.
 * The copyright lies with Frederic Bahr, unless expressly stated otherwise.
 * All rights reserved.
 * Especially the reproduction and distribution of the PROGRAM without written permission of
 * the copyright owner is prohibited.
 *
 * See LICENSE for licensing information.
 */

import type { Localized, Translatable } from "@i18n/ui.ts";

const JobTitle = {
  SoftwareDeveloper: "Software Developer",
  JuniorSoftwareDeveloper: "Junior Software Developer",
  WorkingStudent: { de: "Werkstudent", en: "Working Student" },
  Intern: { de: "Praktikant", en: "Intern" },
  BachelorStudent: { de: "Bachelorand", en: "Bachelor's Thesis Student" },
  MasterStudent: { de: "Masterand", en: "Master's Thesis Student" },
} as const satisfies Record<string, Translatable>;

const leipzig: Localized = { de: "Leipzig, Deutschland", en: "Leipzig, Germany" };

/** shape of the experience data */
export interface IExperience {
  /** the company */
  company: string;
  /** the companies url */
  companyUrl: string;
  /** description items */
  description: Localized<string[]>;
  /** the end date of the experience formatted as YYYY-MM-DD or present */
  endDate: string;
  /** the location of the expereince */
  location: Translatable;
  /** aquired skills */
  skills: Translatable[];
  /** the start date of the experience formatted as YYYY-MM-DD*/
  startDate: string;
  /** the title of the position */
  title: Translatable;
}

export const experiences: IExperience[] = [
  {
    title: JobTitle.SoftwareDeveloper,
    company: "ipoque GmbH",
    companyUrl: "https://www.ipoque.com/",
    startDate: "2024-12-01",
    endDate: "present",
    location: leipzig,
    description: {
      de: [
        "Mitarbeit an einem Proof of Concept zur Umsetzung einer Agent Factory",
        "Federführende Einführung von Agentic Coding und den zugehörigen Workflows im Team",
        "Leitende Rolle in der Entwicklung des internen Designsystems: Verantwortung für Migrationsprojekte und das API-Design der Komponenten sowie Mitgestaltung der Roadmap",
        "Entwicklung von UI-Logik und Features in einer Micro Frontend Architektur",
        "Implementierung von Plugins für IDEs zur Unterstützung einer domänenspezifischen Sprache",
      ],
      en: [
        "Contribution to a proof of concept for implementing an agent factory",
        "Leading the adoption of agentic coding and its workflows within the team",
        "Lead role in the development of the internal design system, with responsibility for migration projects and component API design, and involvement in shaping its roadmap",
        "Development of UI logic and features in a micro frontend architecture",
        "Implementation of IDE plugins supporting a domain-specific language",
      ],
    },
    skills: [
      "Agentic Coding",
      "TypeScript",
      "Micro Frontends",
      "Design System",
      "Web Components",
      "Lit",
      "React",
      "Angular",
    ],
  },
  {
    title: JobTitle.JuniorSoftwareDeveloper,
    company: "ipoque GmbH",
    companyUrl: "https://www.ipoque.com/",
    startDate: "2024-02-01",
    endDate: "2024-11-30",
    location: leipzig,
    description: {
      de: [
        "Entwicklung von UI-Logik im Core-Team",
        "Implementierung und Wartung von Komponenten für ein internes Designsystem",
        "Implementierung von Features in einer Micro Frontend Architektur",
        "Implementierung von Plugins für IDEs zur Unterstützung einer domänenspezifischen Sprache",
      ],
      en: [
        "Development of UI logic in the core team",
        "Implementation and maintenance of components for an internal design system",
        "Implementation of features in a micro frontend architecture",
        "Implementation of IDE plugins supporting a domain-specific language",
      ],
    },
    skills: ["TypeScript", "Micro Frontends", "Web Components", "Lit", "React", "Angular"],
  },
  {
    title: JobTitle.WorkingStudent,
    company: "ipoque GmbH",
    companyUrl: "https://www.ipoque.com/",
    startDate: "2021-01-01",
    endDate: "2023-12-31",
    location: leipzig,
    description: {
      de: [
        "Weiterentwicklung der DSL und des dazugehörigen Compilers",
        "Implementierung von Plugins für IDEs zur Unterstützung der DSL",
        "Migration der bestehenden Frontend-Tests auf modernere Technologien (Unit- und E2E-Tests)",
        "Implementierung und Wartung von Komponenten in das interne Designsystem",
        "Implementierung und Wartung eines internen Frontend Frameworks für Micro Frontends",
        "Entwicklung von Features in einer Micro Frontend Architektur",
      ],
      en: [
        "Further development of the DSL and its compiler",
        "Implementation of IDE plugins supporting the DSL",
        "Migration of the existing frontend tests to modern technologies (unit and E2E tests)",
        "Implementation and maintenance of components in the internal design system",
        "Implementation and maintenance of an internal frontend framework for micro frontends",
        "Development of features in a micro frontend architecture",
      ],
    },
    skills: ["TypeScript", "Micro Frontends", "Web Components", "Lit", "React", "Angular"],
  },
  {
    title: JobTitle.MasterStudent,
    company: "ipoque GmbH",
    companyUrl: "https://www.ipoque.com/",
    startDate: "2023-05-15",
    endDate: "2023-11-15",
    location: leipzig,
    description: {
      de: [
        "Konzeption, Implementierung und Evaluation framework-agnostischer Lösungen für das Scoping von Web Components in Micro-Frontends zur Vermeidung von Versionskonflikten",
        "Prototypische Implementierung der Lösungen in einer Micro-Frontend-Architektur und Evaluation der Ergebnisse",
        "Untersuchung einer möglichen Lösung zum Scoping von Web Components in Micro-Frontends mit unterschiedlichen Frameworks",
      ],
      en: [
        "Design, implementation and evaluation of framework-agnostic solutions for scoping web components in micro frontends to avoid version conflicts",
        "Prototypical implementation of the solutions in a micro frontend architecture and evaluation of the results",
        "Investigation of a possible solution for scoping web components in micro frontends built with different frameworks",
      ],
    },
    skills: [
      "TypeScript",
      "Micro Frontends",
      "Web Components",
      "Lit",
      "React",
      "Angular",
      { de: "DOM-Spezifikation", en: "DOM Specification" },
    ],
  },
  {
    title: JobTitle.BachelorStudent,
    company: "ipoque GmbH",
    companyUrl: "https://www.ipoque.com/",
    startDate: "2021-07-01",
    endDate: "2021-09-30",
    location: leipzig,
    description: {
      de: [
        "Konzeption, Entwurf und Implementierung einer domänenspezifischen Sprache für die Generierung von Komponentenquellcode",
        "Entwurf und Implementierung eines Compilers für die Realisierung der domänenspezifischen Sprache",
        "Generierung von Angular-Komponentenquellcode auf Basis des definierten DSL-Modells",
      ],
      en: [
        "Conception, design and implementation of a domain-specific language for generating component source code",
        "Design and implementation of a compiler that realizes the domain-specific language",
        "Generation of Angular component source code based on the defined DSL model",
      ],
    },
    skills: ["TypeScript", "Angular", { de: "Compilerbau", en: "Compiler Construction" }, "DSL"],
  },
  {
    title: JobTitle.Intern,
    company: "ipoque GmbH",
    companyUrl: "https://www.ipoque.com/",
    startDate: "2021-01-01",
    endDate: "2021-02-28",
    location: leipzig,
    description: {
      de: [
        "Erstellung generischer Angularkomponenten zur Darstellung von UI-Komponenten in internem Showcase",
        "Automatisiertes Rendern verschiedener Formularelemente auf Grundlage einer benutzerdefinierten Konfiguration",
        "Reaktive Implementierung der Businesslogik mittels RxJS",
      ],
      en: [
        "Creation of generic Angular components for presenting UI components in an internal showcase",
        "Automated rendering of various form elements based on a user-defined configuration",
        "Reactive implementation of the business logic with RxJS",
      ],
    },
    skills: ["TypeScript", "Angular", "RxJS"],
  },
  {
    title: JobTitle.WorkingStudent,
    company: "GDMcom GmbH",
    companyUrl: "https://gdmcom.de/",
    startDate: "2019-06-01",
    endDate: "2020-12-01",
    location: leipzig,
    description: {
      de: [
        "Werkstudent in der Abteilung Service ITK",
        "Automatisierung von wiederkehrenden Aufgaben im Bereich der Microsoft Office Suite und Dateisystemen",
        "Prototypische Implementierung einer Automatisierung der Standortdatenpflege basierend auf diversen Dateien",
      ],
      en: [
        "Working student in the IT and telecommunications service department",
        "Automation of recurring tasks in the Microsoft Office suite and file systems",
        "Prototypical automation of site data maintenance based on various files",
      ],
    },
    skills: [{ de: "Shell-Scripting", en: "Shell Scripting" }, "VBA", "Microsoft Office"],
  },
];
