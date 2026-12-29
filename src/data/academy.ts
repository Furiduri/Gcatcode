// Locale-independent data of the Academy sites: the learning sites GCatcode
// builds to study a topic. They are not client work, so they live apart from
// `projects.ts` and are presented by what they teach, not as case studies.
// Copy lives in the dictionaries under `academy.sites.<id>`. The order is the
// display order (newest first).
import type { ImageMetadata } from "astro";
import fdeAcademyImage from "../assets/academy/fde-academy.png";

export interface AcademySiteData {
  name: string;
  url: string;
  // Language the site is written in (BCP 47).
  language: string;
  // The social share image (og:image, 1200x630) of the site home, copied here so
  // it is served first-party (ADR-0019). Copy it again when the site changes it.
  image: ImageMetadata;
  // The few questions the catalog shows, each linked to the page that answers
  // it; paths are relative to `url`. Three keep the cards even.
  questions: readonly { id: string; path: string }[];
}

export const academySites = {
  fdeAcademy: {
    name: "FDE Academy",
    url: "https://fde-academy.gcatcode.com/",
    language: "es-MX",
    image: fdeAcademyImage,
    questions: [
      { id: "role", path: "rol-fde/" },
      { id: "meddpicc", path: "meddpicc/" },
      { id: "pilot", path: "del-piloto-al-contrato/" },
    ],
  },
} as const satisfies Record<string, AcademySiteData>;

export type AcademySiteId = keyof typeof academySites;
export type AcademyQuestionId<Id extends AcademySiteId> = (typeof academySites)[Id]["questions"][number]["id"];

export const academySiteIds = Object.keys(academySites) as AcademySiteId[];
