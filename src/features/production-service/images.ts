/**
 * Production-service page images. Used with Astro Image for optimization.
 * Order matches original epikfilm.com production-service page.
 */
import type { ImageMetadata } from "astro";
import duhok2023 from "./images/duhok-2023.jpeg";
import duhok2025a from "./images/duhok-2025-a.jpg";
import duhok2025b from "./images/duhok-2025-b.jpg";
import kars2021a from "./images/kars-2021-a.jpg";
import kars2021b from "./images/kars-2021-b.jpg";
import production1 from "./images/production-1.jpeg";
import production2 from "./images/production-2.jpg";
import still029 from "./images/still029.jpeg";

export const productionServiceImages = {
  production1: production1 as ImageMetadata,
  production2: production2 as ImageMetadata,
  still029: still029 as ImageMetadata,
  duhok2025a: duhok2025a as ImageMetadata,
  duhok2025b: duhok2025b as ImageMetadata,
  kars2021a: kars2021a as ImageMetadata,
  kars2021b: kars2021b as ImageMetadata,
  duhok2023: duhok2023 as ImageMetadata,
} as const;

/** Ordered list for the production-service page (same order as original site). */
export const productionServiceImageList = [
  {
    key: "production1" as const,
    width: 1024,
    height: 576,
    captionDe: "",
    captionEn: "",
  },
  {
    key: "production2" as const,
    width: 1024,
    height: 576,
    captionDe: "",
    captionEn: "",
  },
  {
    key: "still029" as const,
    width: 1024,
    height: 576,
    captionDe: "",
    captionEn: "",
  },
  {
    key: "duhok2025a" as const,
    width: 1024,
    height: 682,
    captionDe: "Service Produktion in Duhok, Nordirak © Epik Filmproduktion 2025",
    captionEn: "Production service in Duhok, Northern Iraq © Epik Filmproduktion 2025",
  },
  {
    key: "duhok2025b" as const,
    width: 1024,
    height: 731,
    captionDe: "Service Produktion in Duhok, Nordirak © Epik Filmproduktion 2025",
    captionEn: "Production service in Duhok, Northern Iraq © Epik Filmproduktion 2025",
  },
  {
    key: "kars2021a" as const,
    width: 1024,
    height: 683,
    captionDe: "Service Produktion in Kars, Türkei © Epik Filmproduktion 2021",
    captionEn: "Production service in Kars, Turkey © Epik Filmproduktion 2021",
  },
  {
    key: "kars2021b" as const,
    width: 1024,
    height: 683,
    captionDe: "Service Produktion in Kars, Türkei © Epik Filmproduktion 2021",
    captionEn: "Production service in Kars, Turkey © Epik Filmproduktion 2021",
  },
  {
    key: "duhok2023" as const,
    width: 1024,
    height: 576,
    captionDe: "Service Produktion in Duhok, Nordirak © Epik Filmproduktion 2023",
    captionEn: "Production service in Duhok, Northern Iraq © Epik Filmproduktion 2023",
  },
] as const;

/** First 3 images (no captions) for the hero row. */
export const productionServiceHeroImages = productionServiceImageList.slice(0, 3);

/** Remaining 5 images (with captions) for the left-column gallery. */
export const productionServiceGalleryImages = productionServiceImageList.slice(3);
