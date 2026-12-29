// Locale-independent data of the Academy sites: the learning sites GCatcode
// builds to study a topic. They are not client work, so they live apart from
// `projects.ts`. Copy lives in the dictionaries under `academy.sites.<id>`.
// The order is the display order (newest first).
import type { ImageMetadata } from "astro";
import fdeAcademyDesktop from "../assets/academy/fde-academy-desktop.jpg";
import fdeAcademyMobile from "../assets/academy/fde-academy-mobile.jpg";

export interface AcademySiteData {
  name: string;
  url: string;
  // Language the site is written in (BCP 47).
  language: string;
  stack: readonly string[];
  screenshots: { desktop: ImageMetadata; mobile: ImageMetadata };
}

export const academySites = {
  fdeAcademy: {
    name: "FDE Academy",
    url: "https://fde-academy.gcatcode.com/",
    language: "es-MX",
    stack: ["Astro", "Vue", "Tailwind CSS"],
    screenshots: { desktop: fdeAcademyDesktop, mobile: fdeAcademyMobile },
  },
} satisfies Record<string, AcademySiteData>;

export type AcademySiteId = keyof typeof academySites;

export const academySiteIds = Object.keys(academySites) as AcademySiteId[];
