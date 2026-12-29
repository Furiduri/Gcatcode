import type { ImageMetadata } from "astro";
import finalCta from "../assets/landing/final-cta.webp";
import hero from "../assets/landing/hero.webp";
import method from "../assets/landing/method.webp";
import problem from "../assets/landing/problem.webp";
import services from "../assets/landing/services.webp";

// Unsplash photos (Unsplash License) used on the GCatcode landing. They live in
// the repository, already cropped and saved as WebP, so the build needs no
// network and visitors never request images.unsplash.com (ADR-0019). Alt text
// lives in the dictionaries (`landing.images`); the final CTA photo is
// decorative.
//
// To replace one: save it cropped as WebP (quality 80) in src/assets/landing/
// and update its author. Astro makes the responsive sizes.
export interface LandingPhoto {
  image: ImageMetadata;
  author: string;
  authorUrl: string;
}

const referral = "?utm_source=gcatcode&utm_medium=referral";

function unsplashPhoto(image: ImageMetadata, author: string, username: string): LandingPhoto {
  return {
    image,
    author,
    authorUrl: `https://unsplash.com/@${username}${referral}`,
  };
}

export const landingPhotos = {
  hero: unsplashPhoto(hero, "Kaden Taylor", "kaden_t"),
  problem: unsplashPhoto(problem, "Nick Sorockin", "rubtsovskcat"),
  services: unsplashPhoto(services, "Patrick Tomasso", "impatrickt"),
  method: unsplashPhoto(method, "airfocus", "airfocus"),
  finalCta: unsplashPhoto(finalCta, "Sergio Rodríguez", "sergiordgz"),
} satisfies Record<string, LandingPhoto>;

export const unsplashUrl = `https://unsplash.com/${referral}`;
