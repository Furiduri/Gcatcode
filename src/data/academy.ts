// Locale-independent data of the Academy sites: the learning sites GCatcode
// builds to study a topic. They are not client work, so they live apart from
// `projects.ts` and are presented by what they teach, not as case studies.
// Copy lives in the dictionaries under `academy.sites.<id>`. The order is the
// display order (newest first).
export interface AcademySiteData {
  name: string;
  url: string;
  // Language the site is written in (BCP 47).
  language: string;
  // Modules in study order; paths are relative to `url`.
  modules: readonly { id: string; path: string }[];
  // Hands-on exercise offered as another way in.
  practicePath: string;
}

export const academySites = {
  fdeAcademy: {
    name: "FDE Academy",
    url: "https://fde-academy.gcatcode.com/",
    language: "es-MX",
    modules: [
      { id: "role", path: "rol-fde/" },
      { id: "prospecting", path: "prospeccion/" },
      { id: "revops", path: "revops/" },
      { id: "meddpicc", path: "meddpicc/" },
      { id: "pilot", path: "del-piloto-al-contrato/" },
    ],
    practicePath: "simulador/",
  },
} as const satisfies Record<string, AcademySiteData>;

export type AcademySiteId = keyof typeof academySites;
export type AcademyModuleId<Id extends AcademySiteId> = (typeof academySites)[Id]["modules"][number]["id"];

export const academySiteIds = Object.keys(academySites) as AcademySiteId[];
