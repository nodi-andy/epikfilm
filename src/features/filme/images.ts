/**
 * Film image assets – map film slug to ImageMetadata for use with Astro Image.
 * Used by film pages that load film content from the content collection.
 */
import type { ImageMetadata } from "astro";

import imgMorgenWarKrieg from "./images/morgen-war-krieg.jpeg";
import imgThePostman from "./images/the-postman.jpg";
import imgHydra from "./images/hydra.png";
import imgZeitDerDrachen from "./images/zeit-der-drachen.jpg";
import imgSchwarzeRose from "./images/schwarze-rose.png";
import imgVandals from "./images/vandals.jpeg";
import imgGanzUnten from "./images/ganz-unten.png";
import imgLuziferJunior from "./images/luzifer-junior.jpeg";
import imgRoterWein from "./images/roter-wein.png";

const FILM_IMAGES: Record<string, ImageMetadata> = {
  "morgen-war-krieg": imgMorgenWarKrieg,
  "the-postman": imgThePostman,
  hydra: imgHydra,
  "zeit-der-drachen": imgZeitDerDrachen,
  "schwarze-rose": imgSchwarzeRose,
  vandals: imgVandals,
  "ganz-unten": imgGanzUnten,
  "luzifer-junior": imgLuziferJunior,
  "roter-wein": imgRoterWein,
};

export function getFilmImage(slug: string): ImageMetadata | undefined {
  return FILM_IMAGES[slug];
}
