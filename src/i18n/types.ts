import type { AnnouncementId } from "../data/announcements";
import type { EducationId } from "../data/education";
import type { ExperienceId } from "../data/experience";
import type { AcademyModuleId, AcademySiteId } from "../data/academy";
import type { ProjectId } from "../data/projects";
import type { SkillCategoryId, SkillTermId } from "../data/skills";

// Copy of one Academy learning site: an invitation to study the topic.
export interface AcademySiteCopy<ModuleId extends string = string> {
  // What the reader will learn, not the name of the site.
  title: string;
  description: string;
  startLabel: string;
  practice: { lead: string; linkLabel: string };
  // The question each module answers and what the reader takes from it.
  modules: Record<ModuleId, { question: string; answer: string }>;
}

// A legal document section: each block is a paragraph (string) or a bullet
// list (string[]). Strings may use the business `{placeholders}`.
export interface LegalSection {
  title: string;
  blocks: (string | string[])[];
}

export interface LegalDocument {
  heading: string;
  intro: string;
  sections: LegalSection[];
}

interface TitledText {
  title: string;
  text: string;
}

interface FaqItem {
  question: string;
  answer: string;
}

// Copy of a case study section, shared by every page that shows it.
export interface AnnouncementCopy {
  message: string;
  linkLabel: string;
}

export interface CaseStudyCopy {
  eyebrow: string;
  title: string;
  intro: string;
  challengeLabel: string;
  challenge: string;
  solutionLabel: string;
  solution: string;
  features: string[];
  resultLabel: string;
  result: string;
  stackLabel: string;
  linkLabel: string;
  // Alt text for the desktop and mobile screenshots.
  images: { desktop: string; mobile: string };
}

// Shape every locale dictionary must satisfy. `{years}` placeholders are
// replaced at render time with the computed years of experience.
export interface Dictionary {
  meta: {
    home: { title: string; description: string };
    // The projects page (/projects).
    projects: { title: string; description: string };
    // The Academy page (/academy).
    academy: { title: string; description: string };
    landing: { title: string; description: string };
    terms: { title: string; description: string };
    privacy: { title: string; description: string };
    // Alt text of the Open Graph images: the GCatcode one (default) and the CV banner.
    shareImageAlt: { business: string; cv: string };
  };
  nav: {
    home: string;
    projects: string;
    academy: string;
    // Link to the CV.
    about: string;
    // Burger button on small screens.
    menu: string;
    switchLanguage: string;
    // Landing navigation (also used on the legal pages).
    mainNav: string;
    brandHome: string;
    services: string;
    method: string;
    websites: string;
    faq: string;
    contactCta: string;
  };
  // GCatcode sales landing. Strings may use the business `{placeholders}`
  // from src/data/business.ts and `{years}`.
  landing: {
    whatsappMessages: { general: string; freeCall: string; advisory: string; website: string };
    newTabNote: string;
    hero: {
      eyebrow: string;
      title: string;
      subtitle: string;
      primaryCta: string;
      secondaryCta: string;
      note: string;
    };
    problem: { title: string; intro: string; items: TitledText[] };
    services: {
      title: string;
      intro: string;
      items: { web: TitledText; mobile: TitledText; desktop: TitledText; advisory: TitledText };
    };
    method: {
      title: string;
      intro: string;
      points: { cycles: TitledText; results: TitledText; flexibility: TitledText };
    };
    // Gallery of the case studies; each tile opens its project on /projects.
    projects: { title: string; intro: string; viewAll: string };
    trust: {
      title: string;
      intro: string;
      // Rendered as `text <a>linkLabel</a>`.
      privacy: TitledText & { linkLabel: string };
      review: TitledText;
      warranty: TitledText & { linkLabel: string };
    };
    websites: {
      title: string;
      intro: string;
      card: {
        title: string;
        pricePrefix: string;
        price: string;
        taxNote: string;
        includesLabel: string;
        includes: string[];
        notes: string[];
        termsLink: string;
        cta: string;
      };
    };
    freeCall: {
      title: string;
      text: string;
      badge: string;
      details: string[];
      cta: string;
      advisory: {
        title: string;
        pricePrefix: string;
        price: string;
        unit: string;
        taxNote: string;
        intro: string;
        examples: string[];
        scopeNote: string;
        cta: string;
      };
    };
    faq: {
      title: string;
      items: {
        freeCall: FaqItem;
        inPerson: FaqItem;
        advisoryPrice: FaqItem;
        websitePrice: FaqItem;
        projectPayment: FaqItem;
        warranty: FaqItem;
        ai: FaqItem;
      };
      termsLink: string;
      privacyLink: string;
    };
    finalCta: { title: string; text: string; cta: string; emailLabel: string };
    // Alt text for the landing imagery; photo sources and authors live in
    // src/data/landingPhotos.ts.
    images: {
      hero: string;
      problem: string;
      services: string;
      method: string;
    };
    // Rendered as `lead <author links> on <a>Unsplash</a>.`
    photoCredits: { lead: string; on: string };
  };
  // 404 page. One build serves every locale: the page picks the variant that
  // matches the requested path.
  notFound: {
    title: string;
    description: string;
    heading: string;
    text: string;
    homeCta: string;
    cvCta: string;
    // Link to the other language's home page, labelled in that language.
    otherLanguage: string;
    brandHome: string;
  };
  // Case studies, keyed by id; data and screenshots live in
  // src/data/caseStudies.ts.
  caseStudies: {
    juegalajara: CaseStudyCopy;
    creepyBoardDay: CaseStudyCopy;
    crotona: CaseStudyCopy;
    eclipse: CaseStudyCopy;
    giftTree: CaseStudyCopy;
  };
  announcements: Record<AnnouncementId, AnnouncementCopy>;
  legal: {
    updatedLabel: string;
    updatedDate: string;
    prevailNote: string;
    backHome: string;
    terms: LegalDocument;
    privacy: LegalDocument;
  };
  hero: {
    avatarAlt: string;
    greeting: string;
    headline: string;
    // Rendered as `lead <strong>highlight</strong> trail`.
    summary: { lead: string; highlight: string; trail: string };
    viewExperience: string;
    contact: string;
  };
  sections: {
    experience: string;
    featuredProjects: string;
    education: string;
    skills: string;
  };
  experience: Record<ExperienceId, { role: string; bullets: string[] }>;
  projects: Record<ProjectId, { description: string; tags: string[] }>;
  // Projects page (/projects): the mosaic of every project.
  projectsPage: {
    heading: string;
    intro: string;
    // Link inside an open project that returns to the mosaic.
    backToAll: string;
    // Link to a project that has no case study.
    visitLabel: string;
  };
  // Academy page (/academy): the learning sites.
  academy: {
    title: string;
    intro: string;
    sites: { [Id in AcademySiteId]: AcademySiteCopy<AcademyModuleId<Id>> };
  };
  education: {
    graduatedLabel: string;
    licenseLabel: string;
    entries: Record<EducationId, { degree: string; degreeAlt: string }>;
  };
  skills: {
    categories: Record<SkillCategoryId, string>;
    terms: Record<SkillTermId, string>;
    // Toggle of a collapsed skill row; {count} is the number of hidden skills.
    showMore: string;
    showLess: string;
  };
  footer: {
    builtWith: string;
    tagline: string;
    legalNav: string;
    home: string;
    cv: string;
    terms: string;
    privacy: string;
    whatsapp: string;
    email: string;
    rights: string;
  };
}
