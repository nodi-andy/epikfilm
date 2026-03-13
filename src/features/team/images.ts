/**
 * Team image assets – map member slug to ImageMetadata for use with Astro Image.
 */
import type { ImageMetadata } from "astro";
import imgAlexanderBohr from "./images/alexander-bohr.png";
import imgGamzeTabak from "./images/gamze-tabak.png";
import imgHuseyinTabak from "./images/huseyin-tabak.png";
import imgKathrinRodemeier from "./images/kathrin-rodemeier.png";
import imgMehmetAktas from "./images/mehmet-aktas.png";
import imgRojHajo from "./images/roj-hajo.png";

const TEAM_IMAGES: Record<string, ImageMetadata> = {
  "huseyin-tabak": imgHuseyinTabak,
  "mehmet-aktas": imgMehmetAktas,
  "kathrin-rodemeier": imgKathrinRodemeier,
  "roj-hajo": imgRojHajo,
  "alexander-bohr": imgAlexanderBohr,
  "gamze-tabak": imgGamzeTabak,
};

export function getTeamImage(slug: string): ImageMetadata | undefined {
  return TEAM_IMAGES[slug];
}
