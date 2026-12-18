/*
 * COPYRIGHT (C) 2026 Frederic Bahr
 *
 * The PROGRAM is protected by national and international copyright laws and conventions.
 * The copyright lies with Frederic Bahr, unless expressly stated otherwise.
 * All rights reserved.
 * Especially the reproduction and distribution of the PROGRAM without written permission of
 * the copyright owner is prohibited.
 *
 * See LICENSE for licensing information.
 */

import eaFlowShopHero from "@assets/projects/ea-flow-shop/flow-shop-hero.jpg";
import eaFlowShopScreenshot from "@assets/projects/ea-flow-shop/screenshot-1.png";
import kirmizeAppointmentsDark from "@assets/projects/kirmize/appointments-dark-bordeaux.jpg";
import kirmizeAppointmentsLight from "@assets/projects/kirmize/appointments-light-bordeaux.jpg";
import kirmizeHeroDark from "@assets/projects/kirmize/hero-dark-bordeaux.jpg";
import kirmizeHeroLight from "@assets/projects/kirmize/hero-light-bordeaux.jpg";
import kirmizeHero from "@assets/projects/kirmize/heroImage.png";
import kirmizePhotosDark from "@assets/projects/kirmize/photos-dark-bordeaux.jpg";
import kirmizePhotosLight from "@assets/projects/kirmize/photos-light-bordeaux.jpg";
import kirmizeSurveysDark from "@assets/projects/kirmize/surveys-dark-bordeaux.jpg";
import kirmizeSurveysLight from "@assets/projects/kirmize/surveys-light-bordeaux.jpg";
import mmdbHero from "@assets/projects/mmdb-veteran/mmdb-veteran-hero.jpg";
import mmdbScreenshot1 from "@assets/projects/mmdb-veteran/screenshot-1.png";
import mmdbScreenshot2 from "@assets/projects/mmdb-veteran/screenshot-2.png";
import mmdbScreenshot3 from "@assets/projects/mmdb-veteran/screenshot-3.png";
import mmdbScreenshot4 from "@assets/projects/mmdb-veteran/screenshot-4.png";
import mmdbScreenshot5 from "@assets/projects/mmdb-veteran/screenshot-5.png";
import mmdbScreenshot6 from "@assets/projects/mmdb-veteran/screenshot-6.png";
import portfolioHero from "@assets/projects/portfolio/portfolio-hero.jpg";
import qrSightLandingPage from "@assets/projects/qr-sight/landing-page.png";
import qrSightStudioEditor from "@assets/projects/qr-sight/studio-editor.png";
import qrSightStudioHome from "@assets/projects/qr-sight/studio-home.webp";
import qrSightStudioOverview from "@assets/projects/qr-sight/studio-overview.png";
import qrSightStudioStatistics from "@assets/projects/qr-sight/studio-statistics.png";
import qrSightViewer from "@assets/projects/qr-sight/viewer-sauerbrunnen.png";
import weatherScreenshot1 from "@assets/projects/weather-data/screenshot-1.png";
import weatherScreenshot2 from "@assets/projects/weather-data/screenshot-2.png";
import weatherScreenshot3 from "@assets/projects/weather-data/screenshot-3.png";
import weatherHero from "@assets/projects/weather-data/weather-data-hero.jpg";
import type { Localized, Translatable } from "@i18n/ui.ts";
import type { ImageMetadata } from "astro";

export type ProjectBackgroundType = "none" | "lines" | "contour";

export interface ProjectLinks {
  github?: string;
  website?: string;
}

export interface ProjectImage {
  alt: Localized;
  image: ImageMetadata;
}

export interface Screenshot extends ProjectImage {
  /** Shown instead of `image` in the dark theme. */
  darkImage?: ImageMetadata;
}

export interface Project {
  backgroundType?: ProjectBackgroundType;
  description: Localized;
  focus: Localized;
  goal: Localized;
  /** Wide image at the top of the project page. */
  hero?: ProjectImage;
  links?: ProjectLinks;
  period: Localized;
  realization: Localized;
  screenshots?: Screenshot[];
  technologies: string[];
  title: Translatable;
  /** path of the project page without language prefix, also used as its slug */
  url: string;
}

/**
 * Project data to be displayed in the projects section
 * Null indicates a placeholder for the layout
 */
export const projects: (Project | null)[] = [
  {
    title: "QR-Sight",
    description: {
      de: "Erstelle digitale Infotafeln für Sehenswürdigkeiten und verbreite diese per QR-Code.",
      en: "Create digital information boards for points of interest and share them via QR code.",
    },
    url: "/qr-sight",
    hero: {
      image: qrSightLandingPage,
      alt: {
        de: "Die QR-Sight-Startseite: „Jede Sehenswürdigkeit hat eine Geschichte – machen Sie sie digital erlebbar.“ neben einem Smartphone mit einer Infoseite.",
        en: "The QR-Sight landing page, with a German headline saying that every sight has a story, next to a smartphone showing an information page.",
      },
    },
    backgroundType: "contour",
    period: {
      de: "Jul. 22 - Heute",
      en: "Jul 22 - Present",
    },
    goal: {
      de: "Die QR-Sight-Anwendung wurde entwickelt, um Sehenswürdigkeiten, Denkmäler und besondere Orte in Gemeinden digital erlebbar zu machen. Ziel war es, eine Plattform zu schaffen, mit der unkompliziert digitale Infotafeln erstellt werden können. Besucher können über QR-Codes auf individuelle Landingpages zugreifen, die weiterführende Informationen, Bilder und Dokumente zu einem Ort bereitstellen. Die Anwendung soll Gemeinden dabei unterstützen, kulturelle und historische Inhalte modern, informativ und leicht zugänglich zu präsentieren.",
      en: "The QR-Sight application was built to make points of interest, monuments and special places in municipalities digitally accessible. The goal was a platform for creating digital information boards with ease. Visitors scan a QR code to open an individual landing page with further information, images and documents about a place. The application helps municipalities present cultural and historical content in a modern, informative and accessible way.",
    },
    realization: {
      de: "Die QR-Sight-Anwendung wurde mit React und Mantine für das Frontend sowie Node.js und Express für das Backend entwickelt. Zur Authentifizierung und Autorisierung der Nutzer kommt Better-Auth zum Einsatz. Die Datenhaltung erfolgt in einer MongoDB-Datenbank, deren Zugriff über Prisma ORM abstrahiert wird. Die Plattform ist in zwei Bereiche unterteilt: das Studio zur Erstellung und Verwaltung von digitalen Infotafeln sowie den Viewer zur öffentlichen Anzeige der Inhalte. Der Viewer wurde mit Astro umgesetzt, um besonders schnelle Ladezeiten und eine optimale Nutzererfahrung auf mobilen Geräten zu gewährleisten. Zur Analyse des Nutzerverhaltens und zur Optimierung der Anwendung wird PostHog integriert.",
      en: "The QR-Sight application was built with React and Mantine for the frontend and Node.js and Express for the backend. Better-Auth handles user authentication and authorization. Data is stored in a MongoDB database, accessed through Prisma ORM. The platform consists of two parts: the Studio for creating and managing digital information boards, and the Viewer for displaying the content publicly. The Viewer was built with Astro to ensure particularly fast load times and an optimal experience on mobile devices. PostHog is integrated to analyze user behavior and improve the application.",
    },
    focus: {
      de: "Webentwicklung",
      en: "Web Development",
    },
    technologies: ["TypeScript", "React", "Astro", "Mantine", "Tailwind CSS", "Express", "Prisma", "MongoDB"],
    links: {
      website: "https://qr-sight.de",
    },
    screenshots: [
      {
        image: qrSightViewer,
        alt: {
          de: "Viewer: die öffentliche Infotafel zum Sauerbrunnen in Lütter mit Beschreibung, Text und Foto.",
          en: "Viewer: the public information board for the Sauerbrunnen spring in Lütter, with a summary, text and a photo.",
        },
      },
      {
        image: qrSightStudioHome,
        alt: {
          de: "Studio: Startseite mit den zuletzt bearbeiteten und neu erstellten Seiten.",
          en: "Studio: home page with recently edited and newly created pages.",
        },
      },
      {
        image: qrSightStudioOverview,
        alt: {
          de: "Studio: Übersicht der veröffentlichten Seiten der Sammlung Lütter, mit Suche, Filtern und Sortierung.",
          en: "Studio: overview of the published pages in the Lütter collection, with search, filters and sorting.",
        },
      },
      {
        image: qrSightStudioEditor,
        alt: {
          de: "Studio: eine Seite bearbeiten, mit Titel, Slug, Sammlung, Zusammenfassung und Rich-Text-Editor.",
          en: "Studio: editing a page, with title, slug, collection, summary and a rich-text editor.",
        },
      },
      {
        image: qrSightStudioStatistics,
        alt: {
          de: "Studio: Statistiken einer Seite mit Besuchern, Aufrufen, Ladezeit und einem Besucherverlauf der letzten 90 Tage.",
          en: "Studio: statistics for a page, with visitors, views, load time and a visitor chart for the last 90 days.",
        },
      },
    ],
  },
  {
    title: "Kirmize",
    description: {
      de: "Die mobile Webanwendung für die Kirmes zur Planung von Terminen.",
      en: "The mobile web app for planning events of the local fair.",
    },
    url: "/kirmize",
    hero: {
      image: kirmizeHero,
      alt: {
        de: "Die Kirmize-Startseite: „Organisiere deine Kirmes-Saison in einer einzigen App!“ neben einem Smartphone mit dem Terminkalender.",
        en: "The Kirmize landing page: “Organise your fair season in a single app!” next to a phone showing the calendar.",
      },
    },
    screenshots: [
      {
        image: kirmizeHeroLight,
        darkImage: kirmizeHeroDark,
        alt: {
          de: "Termine: Kalender für Februar 2024 und die nächsten Termine mit Zu- und Absagen.",
          en: "Appointments: the February 2024 calendar and upcoming appointments with acceptances and declines.",
        },
      },
      {
        image: kirmizeAppointmentsLight,
        darkImage: kirmizeAppointmentsDark,
        alt: {
          de: "Terminübersicht der Kirmes Neuhof mit Ort, Zeit, Fahrer und Teilnehmern.",
          en: "Appointment details for the Neuhof fair with place, time, drivers and participants.",
        },
      },
      {
        image: kirmizePhotosLight,
        darkImage: kirmizePhotosDark,
        alt: {
          de: "Fotos: Sammlungen wie „Kirmesfahrt 2023“ und die neuesten Fotos.",
          en: "Photos: collections such as “Kirmesfahrt 2023” and the latest photos.",
        },
      },
      {
        image: kirmizeSurveysLight,
        darkImage: kirmizeSurveysDark,
        alt: {
          de: "Umfrageübersicht: „Soll nach Weyhers ein Bus fahren?“ mit dem Ergebnis der Abstimmung.",
          en: "Survey details: “Should a bus go to Weyhers?” with the voting result.",
        },
      },
    ],
    backgroundType: "lines",
    period: {
      de: "Apr. 22 - Heute",
      en: "Apr 22 - Present",
    },
    realization: {
      de: "Die Kirmize-App wurde mit React und ChakraUI entwickelt. Die Anwendung wurde als Progressive Web App (PWA) konzipiert, um eine optimale Performance und Benutzererfahrung auf verschiedenen Geräten zu gewährleisten. Die Implementierung erfolgte in enger Zusammenarbeit mit einem lokalen Vereinen, um die Anforderungen und Wünsche der Nutzer zu berücksichtigen. Zur Datenhaltung wird eine MongoDB-Datenbank verwendet, dessen Zugriff mittels Prisma ORM abstrahiert wird. Die Business-Logik der Anwedung wird in einem Express-Backend realisiert, welches die Kommunikation mit der Datenbank und die Bereitstellung der Daten für die Frontend-Anwendung übernimmt. Die Authentifizierung und Autorisierung der Nutzer erfolgt über JSON Web Tokens (JWT).",
      en: "The Kirmize app was built with React and Chakra UI. It was designed as a progressive web app (PWA) to deliver optimal performance and user experience across devices. It was implemented in close collaboration with a local club to reflect the users' requirements and wishes. Data is stored in a MongoDB database, accessed through Prisma ORM. The business logic lives in an Express backend, which communicates with the database and serves data to the frontend. Users are authenticated and authorized via JSON Web Tokens (JWT).",
    },
    goal: {
      de: "Die Kirmize-App wurde entwickelt, um die Organisation und Planung von Terminen von lokalen Vereinen zu erleichtern. Das Ziel war es, eine benutzerfreundliche und intuitive Anwendung zu schaffen, die es den Nutzern ermöglicht, sich über die verschiedenen Veranstaltungen zu informieren und ihre Teilnahme an den Terminen zu planen. Die App sollte eine klare Struktur und ein ansprechendes Design aufweisen, um die Nutzererfahrung zu verbessern und die Interaktion mit der Anwendung zu erleichtern. Darüber hinaus sollte die Anwendung es ermöglichen Fotos und Videos von den Veranstaltungen hochzuladen und zu teilen. Zusätzlich sollen Umfragen und Abstimmungen duchgeführt werden können, um die Meinung der Nutzer zu verschiedenen Themen zu erfassen.",
      en: "The Kirmize app was built to make organizing and planning events of local clubs easier. The goal was a user-friendly, intuitive application that lets users find out about events and plan their attendance. The app should have a clear structure and an appealing design to improve the user experience. It should also let users upload and share photos and videos of events, and run polls to capture members' opinions on various topics.",
    },
    focus: {
      de: "Webentwicklung",
      en: "Web Development",
    },
    technologies: ["TypeScript", "React", "Chakra UI", "Express", "Prisma", "MongoDB"],
    links: {
      website: "https://kirmize.de",
    },
  },
  {
    title: "Portfolio",
    description: {
      de: "Implementierung meiner persönlichen Portfolio-Webseite.",
      en: "Implementation of my personal portfolio website.",
    },
    url: "/personal-portfolio",
    hero: {
      image: portfolioHero,
      alt: {
        de: "Eine Ausstellungshalle mit großformatigen Bildern an weißen Wänden.",
        en: "An exhibition hall with large pictures on white walls.",
      },
    },
    backgroundType: "none",
    period: {
      de: "Mar. 24 - Heute",
      en: "Mar 24 - Present",
    },
    goal: {
      de: "Das Ziel der Entwicklung meines eigenen Portfolios war es, meine bisherigen Projekte und Erfahrungen hervorzuheben, um so meine Fähigkeiten und Kenntnisse zu präsentieren. Zusätzlich diente es als Übung, um meine Fähigkeiten in Bereichen wie Design und Animation zu verbessern. Schließlich erhöht ein Portfolio die Online-Präsenz und erleichtert die Kontaktaufnahme mit potenziellen Arbeitgebern oder Kunden.",
      en: "The goal of building my own portfolio was to highlight my projects and experience and thereby present my skills and knowledge. It also served as practice for improving my skills in areas such as design and animation. Finally, a portfolio increases my online presence and makes it easier for potential employers or clients to get in touch.",
    },
    realization: {
      de: "Zunächst habe ich recherchiert, welche Merkmale ein gutes Portfolio erfüllt, und dazu Inspirationen gesammelt. Anschließend habe ich die Struktur meiner Webseite geplant und ein Konzept erstellt. Die erste Version des Portfolios habe ich mit React, ChakraUI und Framer Motion umgesetzt und über GitHub Pages bereitgestellt. Für eine bessere Performance habe ich das Portfolio später zu Astro und Tailwind CSS migriert: Astro liefert die Seiten als statisches HTML aus und lädt JavaScript nur für die wenigen interaktiven Komponenten, die weiterhin mit React umgesetzt sind.",
      en: "First, I researched what makes a good portfolio and collected inspiration. Then I planned the structure of the website and created a concept. I built the first version of the portfolio with React, Chakra UI and Framer Motion and deployed it via GitHub Pages. For better performance, I later migrated the portfolio to Astro and Tailwind CSS: Astro serves the pages as static HTML and loads JavaScript only for the few interactive components, which are still built with React.",
    },
    focus: {
      de: "Webentwicklung",
      en: "Web Development",
    },
    technologies: ["TypeScript", "Astro", "Tailwind CSS"],
    links: {
      github: "https://github.com/fredericbahr/homestead/tree/main/apps/portfolio",
    },
  },
  {
    title: "QUAtsCh Chatbot ´22",
    description: {
      de: "Ein Projekt zur Entwicklung eines Chatbots für die Landesanstalt für Umwelt Baden-Württemberg.",
      en: "A project to develop a chatbot for the State Institute for the Environment Baden-Württemberg.",
    },
    url: "/quatsch-chatbot-2022",
    backgroundType: "contour",
    period: {
      de: "Jan. 23 - Mar. 23",
      en: "Jan 23 - Mar 23",
    },
    goal: {
      de: "Die Landesanstalt für Umwelt Baden-Württemberg erfasst in einem Netz aus Messstationen Umweltdaten. Aus diesen Daten können Beobachtungen abgeleitet werden, um Aussagen über den Zustand der Ökosysteme zu treffen. Der öffentliche Zugang ermöglicht sowohl Forscher:innen als auch Privatpersonen eine Exploration der beobachteten Biotope. Die Menge und Komplexität der erfassten Daten erfordert neben einem vereinfachten Zugang für die diversen Benutzergruppen auch eine nachvollziehbare Aufbereitung der Informationen. Das Ziel dieses Projekts war es, die Umweltdaten über ein Frage-Antwort-System zugänglich zu machen und die korrekte Eingabe mithilfe von Chatbot-Funktionen zu stützen. Wesentlich hierbei war die Erzeugung eines Kontexts, in welchem eine Frage gestellt werden kann, sodass sie den Anforderungen der Datenquellen entspricht. Des Weiteren war eine Präzisierung der Frage, die Verarbeitung der Datensätze und dessen Darstellung relevant, um die Zugänglichkeit für den jeweiligen Benutzer zu gewährleisten.",
      en: "The State Institute for the Environment Baden-Württemberg collects environmental data through a network of measuring stations. Observations derived from this data allow statements about the state of ecosystems. Public access lets both researchers and private individuals explore the observed biotopes. The volume and complexity of the data call for simplified access for the various user groups as well as a comprehensible presentation of the information. The goal of this project was to make the environmental data accessible through a question answering system and to support correct input with chatbot features. Key to this was creating a context in which a question can be asked so that it meets the requirements of the data sources. Refining the question, processing the data sets and presenting them were also essential to ensure accessibility for each user.",
    },
    realization: {
      de: "Um die Projektziele zu erfüllen, wurde eine webbasierte Anwendung entwickelt, welche die jeweiligen Anforderungen bedienen kann. Zur Bearbeitung der Chatbot-Funktionalität wurde der Rasa-Technologie-Stack* benutzt, welcher sowohl die Eingabe in einer webbasierten Oberflächen, die Zuweisung von natürlichsprachigen Anfragen zu Computer-Befehlen als auch die Ausführung der Befehle möglich macht. Das Frage-Antwort-System wurde mithilfe des Qanary-Technologie-Stack** umgesetzt. Diese Technologie ermöglicht es, einzelne Wissensfragmente aus der an das System gestellten Frage zu extrahieren und den Kontext der Frage herzustellen, sodass die Datenquellen abgefragt werden können. Die Präzisierung der Frage, die Verarbeitung und Darstellung der Datensätze konnte ebenfalls über diesen Mechanismus integriert werden.\n\n* Der Rasa-Technologie-Stack besteht aus Rasa-Chat, Rasa Open Source und Rasa Action Server: Rasa\n\n** Der Qanary-Technologie-Stack besteht aus einer Referenzimplementierung zur Erstellung von Fragebeantwortunssystemen nach der Qanary-Methodik: Qanary",
      en: "To meet the project goals, a web application was developed that serves the respective requirements. The chatbot functionality was built on the Rasa technology stack*, which enables input through a web interface, mapping natural-language requests to computer commands, and executing those commands. The question answering system was implemented with the Qanary technology stack**. This technology extracts individual knowledge fragments from the question posed to the system and establishes its context, so that the data sources can be queried. Refining the question and processing and presenting the data sets were integrated through the same mechanism.\n\n* The Rasa technology stack consists of Rasa Chat, Rasa Open Source and the Rasa Action Server: Rasa\n\n** The Qanary technology stack consists of a reference implementation for building question answering systems following the Qanary methodology: Qanary",
    },
    focus: {
      de: "Question Answering Systeme",
      en: "Question Answering Systems",
    },
    technologies: ["TypeScript", "Qanary", "Rasa", "RDF", "Docker"],
    links: {
      github: "https://github.com/fredericbahr/quatsch-project-22",
    },
  },
  {
    title: {
      de: "Multimedia Datenbank Tierarztpraxis",
      en: "Multimedia Database Veterinary Practice",
    },
    description: {
      de: "Eine Implementierung einer Software zur Verwendung einer Multimedia Datenbank in einer Tierartztpraxis.",
      en: "Software that uses a multimedia database in a veterinary practice.",
    },
    url: "/multimedia-database-veterinary-practice",
    hero: {
      image: mmdbHero,
      alt: {
        de: "Ein Tierarzt untersucht einen Hund, dessen Besitzerin danebensteht.",
        en: "A vet examines a dog while its owner stands beside it.",
      },
    },
    screenshots: [
      {
        image: mmdbScreenshot1,
        alt: {
          de: "Behandlungen: Liste mit Datum, Diagnose, Kosten, Kunde und Tier.",
          en: "Treatments: a list with date, diagnosis, costs, customer and animal.",
        },
      },
      {
        image: mmdbScreenshot2,
        alt: {
          de: "Behandlung suchen: verknüpfte Filter nach Datum, Diagnose, Kosten und Kunde.",
          en: "Search treatments: combined filters for date, diagnosis, costs and customer.",
        },
      },
      {
        image: mmdbScreenshot3,
        alt: {
          de: "Behandlung suchen per Bild: ein hochgeladenes Hundefoto mit einstellbarer Ähnlichkeit.",
          en: "Search treatments by image: an uploaded dog photo with an adjustable similarity.",
        },
      },
      {
        image: mmdbScreenshot4,
        alt: {
          de: "Tier anlegen: Schritt 1 von 4, Tierdaten mit Name, Geburtsdatum und Gewicht.",
          en: "Add an animal: step 1 of 4, animal data with name, date of birth and weight.",
        },
      },
      {
        image: mmdbScreenshot5,
        alt: {
          de: "Medikamentensuche mit Stichwörtern und den Suchergebnissen Permethrin und Angocin.",
          en: "Medication search with keywords and the results Permethrin and Angocin.",
        },
      },
      {
        image: mmdbScreenshot6,
        alt: {
          de: "Besitzer anlegen: Formular mit Name, Adresse und Telefonnummer.",
          en: "Add an owner: a form with name, address and phone number.",
        },
      },
    ],
    backgroundType: "none",
    period: {
      de: "Mai. 22 - Jul. 22",
      en: "May 22 - Jul 22",
    },
    goal: {
      de: "Das Ziel dieses Universitätsprojekts war es, die Verwendung einer Multimediadatenbank, insbesondere PostgreSQL, in einem nahezu realen Kontext zu präsentieren und zu erlernen. Letztendlich sollte eine erweiterte Suchfunktionalität basierend auf einem der vielfältigen Medientypen implementiert werden. Das Projekt wurde von einem Team aus zwei Studenten durchgeführt und von einem Professor betreut. Es war Teil des Kurses Multimediadatenbanksysteme und wurde in etwa 6 Wochen umgesetzt.",
      en: "The goal of this university project was to learn and demonstrate the use of a multimedia database, specifically PostgreSQL, in a near-real-world context. Ultimately, an advanced search feature based on one of the many media types was to be implemented. The project was carried out by a team of two students and supervised by a professor. It was part of the Multimedia Database Systems course and was completed in about six weeks.",
    },
    realization: {
      de: "Um das definierte Ziel zu erreichen, wurde ein auf die Bedürfnisse von Tierarztpraxen zugeschnittenes System entwickelt, das die Speicherung von Kunden-, Tier- und Medikamentendaten ermöglicht. Die Implementierung verschiedene Suchtechniken bezieht sich auf eine erweiterte Filterung von Medikamentendaten, eine datenbankbasierte Volltextsuche und das Finden von Tieren auf Basis von Bildvergleichen. Die Einführung dieser Suchtechniken soll die Benutzerfreundlichkeit und Funktionalität des Systems im veterinärmedizinischen Bereich verbessern. In diesem Projekt lernten wir erste praktische Erfahrungen in der Datenbankgestaltung und -implementierung sowie der Nutzung von Multimediadaten in spezialisierten Anwendungen sammeln.",
      en: "To reach this goal, we developed a system tailored to the needs of veterinary practices that stores customer, animal and medication data. The implemented search techniques cover advanced filtering of medication data, a database-backed full-text search, and finding animals by image comparison. These search techniques are meant to improve the usability and functionality of the system in the veterinary field. In this project, we gained our first practical experience in database design and implementation, and in using multimedia data in specialized applications.",
    },
    focus: {
      de: "Multimedia Datenbanken, Fortgeschrittene Suchalgorithmen",
      en: "Multimedia Databases, Advanced Search Algorithms",
    },
    technologies: ["TypeScript", "React", "Chakra UI", "Express", "Prisma", "Postgres"],
    links: {
      github: "https://github.com/fredericbahr/mmdba_tierarztpraxis",
    },
  },
  {
    title: {
      de: "EA Flow Shop Optimierung",
      en: "EA Flow Shop Optimization",
    },
    description: {
      de: "Ein evolutionärer Algorithmus (GA) zur Optimierung von Flow-Shop Problemen.",
      en: "An evolutionary algorithm (GA) for optimizing flow shop problems.",
    },
    url: "/ea-flow-shop-optimizer",
    hero: {
      image: eaFlowShopHero,
      alt: {
        de: "Eine Werkhalle mit Maschinen und einem Arbeiter.",
        en: "A workshop with machines and a worker.",
      },
    },
    screenshots: [
      {
        image: eaFlowShopScreenshot,
        alt: {
          de: "Der genetische Algorithmus im Editor, daneben das Diagramm der besten Lösung je Generation.",
          en: "The genetic algorithm in the editor, next to a chart of the best solution per generation.",
        },
      },
    ],
    backgroundType: "contour",
    period: {
      de: "Jun. 22 - Jul. 22",
      en: "Jun 22 - Jul 22",
    },
    goal: {
      de: "Das Fließbandproblem ist eine klassische Optimierungsherausforderung in Operations Research und Fertigung, bei der eine Reihe von Aufgaben über eine Folge von Maschinen geplant werden müssen, wobei die Gesamtfertigstellungszeit minimiert wird. In diesem Universitätsprojekt bin ich dieses Problem angegangen, indem ich evolutionäre Algorithmen, vorrangig den Hillclimber und den genetischen Algorithmus, eingesetzt habe, um ihre Wirksamkeit bei der Suche nach optimalen Lösungen zu untersuchen. Das Projekt hatte zusätzlich zum Ziel, einen Rahmen für das Testen verschiedener Methoden evolutionärer Algorithmen zu schaffen.",
      en: "The flow shop problem is a classic optimization challenge in operations research and manufacturing: a set of jobs has to be scheduled across a sequence of machines while minimizing the total completion time. In this university project, I tackled the problem with evolutionary algorithms, primarily hill climbing and a genetic algorithm, to examine how effectively they find optimal solutions. The project also aimed to provide a framework for testing different evolutionary algorithm methods.",
    },
    realization: {
      de: "Die Algorithmen habe ich in TypeScript umgesetzt. Eine Lösung wird als Genotyp dargestellt, der die Reihenfolge der Arbeitsschritte auf den Maschinen kodiert. Als Fitness dient der Kehrwert des Makespans, also der Gesamtfertigstellungszeit des daraus entstehenden Ablaufplans. Der Hillclimber startet mit einer zufälligen Lösung, verändert sie in jeder Iteration durch eine Verschiebemutation und übernimmt die Veränderung, sobald sie mindestens gleich gut ist. Der genetische Algorithmus entwickelt dagegen eine ganze Population weiter: In jeder Generation werden Lösungen rekombiniert, ungültige Nachkommen repariert, Individuen mutiert und die besten Individuen für die nächste Generation selektiert. Zum Vergleich der Verfahren gibt das Programm die beste gefundene Lösung mit ihrem Makespan aus und stellt den Verlauf des Makespans über die Iterationen grafisch dar. Eine lauffähige Version steht auf StackBlitz zur Verfügung.",
      en: "I implemented the algorithms in TypeScript. A solution is represented as a genotype that encodes the order of the operations on the machines. Its fitness is the inverse of the makespan, the total completion time of the resulting schedule. The hill climber starts from a random solution, modifies it with a shift mutation in each iteration and keeps the change whenever it is at least as good. The genetic algorithm instead evolves a whole population: in each generation, solutions are recombined, invalid offspring are repaired, individuals are mutated, and the best individuals are selected for the next generation. To compare the approaches, the program outputs the best solution found with its makespan and plots the makespan over the iterations. A runnable version is available on StackBlitz.",
    },
    focus: {
      de: "Optimierung, Evolutionäre Algorithmen",
      en: "Optimization, Evolutionary Algorithms",
    },
    technologies: ["TypeScript"],
    links: {
      github: "https://github.com/fredericbahr/ea-flow-shop",
      website: "https://stackblitz.com/edit/node-fvbjbs",
    },
  },
  {
    title: {
      de: "XML Wetterdaten Visualisierung",
      en: "XML Weather Data Visualization",
    },
    description: {
      de: "Projekt zur Visualisierung von Wetterdaten aus einer XML-Datei.",
      en: "A project for visualizing weather data from an XML file.",
    },
    url: "/xml-weather-visualization",
    hero: {
      image: weatherHero,
      alt: {
        de: "Ein Gewitter mit Blitzen über einem See bei Sonnenuntergang.",
        en: "A thunderstorm with lightning over a lake at sunset.",
      },
    },
    screenshots: [
      {
        image: weatherScreenshot1,
        alt: {
          de: "Auswertung Wetterdaten 2018: Stationsdaten, Extremwerte und Diagramme zu Temperatur, Sonnenstrahlung und Niederschlag.",
          en: "Weather data 2018: station data, extremes and charts for temperature, solar radiation and precipitation.",
        },
      },
      {
        image: weatherScreenshot2,
        alt: {
          de: "Mobile Ansicht: Stationsdaten und Extremwerte.",
          en: "Mobile view: station data and extremes.",
        },
      },
      {
        image: weatherScreenshot3,
        alt: {
          de: "Mobile Ansicht: Diagramme zu Temperatur, Niederschlag und Sonnenstrahlung.",
          en: "Mobile view: charts for temperature, precipitation and solar radiation.",
        },
      },
    ],
    backgroundType: "lines",
    period: {
      de: "-",
      en: "-",
    },
    goal: {
      de: "Das Hauptziel dieses Universitätsprojekts bestand darin, ein visuelles Verarbeitungssystem für Wetterdaten zu entwickeln, die aus XML-Dateien stammen. Dabei sollten Techniken von Dokumentenbeschreibungssprachen wie XML-Schema-Definition und XSL-Transformation verwendet werden.",
      en: "The main goal of this university project was to build a visual processing system for weather data from XML files, using document description techniques such as XML Schema Definition and XSL Transformations.",
    },
    realization: {
      de: "Das definierte Ziel wurde erreicht, indem ein XML-Schema mit XML-Schema-Definition etabliert wurde, um die Daten effektiv zu strukturieren. Anschließend habe ich die XML-Daten mithilfe eigener XSL-Transformationen transformiert, um eine HTML-Struktur zur Darstellung der Daten zu generieren. Unter Nutzung von D3.js, einer leistungsfähigen JavaScript-Bibliothek für Datenvisualisierung, habe ich eine interaktive Website erstellt, um die verarbeiteten Wetterdaten anzuzeigen. Dieses Projekt demonstrierte nicht nur die Integration von XML-Technologien zur Datenstrukturierung und Transformation, sondern zeigte auch die Fähigkeiten von D3.js bei der Erstellung dynamischer und informativer Visualisierungen im Web.",
      en: "I reached the goal by defining an XML schema with XML Schema Definition to structure the data effectively. I then transformed the XML data with custom XSL transformations to generate an HTML structure for presenting it. Using D3.js, a powerful JavaScript library for data visualization, I built an interactive website that displays the processed weather data. The project demonstrated not only how XML technologies integrate for structuring and transforming data, but also what D3.js can do for dynamic, informative visualizations on the web.",
    },
    focus: {
      de: "Data Visualization",
      en: "Data Visualization",
    },
    technologies: ["XML", "XML Schema Definition", "XSL Transformations", "D3.js"],
    links: {
      github: "https://github.com/fredericbahr/dbs_weatherdata",
    },
  },
  null,
];

/** Every project, without the layout placeholders. */
export const presentedProjects = projects.filter((project): project is Project => project !== null);

const slashes = /^\/+|\/+$/g;

/** The project page's slug, the same in every language. */
export function projectSlug(project: Project): string {
  return project.url.replace(slashes, "");
}

/** Static paths for the project detail pages. */
export function getProjectStaticPaths() {
  return presentedProjects.map((project) => ({ params: { pageSlug: projectSlug(project) }, props: { project } }));
}
