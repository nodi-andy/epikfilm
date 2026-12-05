/**
 * News image assets – map news slug to ImageMetadata for use with Astro Image.
 * `photo` is shown above the text of a news item, `cover` (small) and `banner`
 * (full width) below it.
 */
import type { ImageMetadata } from "astro";
import { workshopPosters } from "../workshops/images";
import imgMamaBuch from "./images/mama-bitte-lern-deutsch-buch.png";
import imgMamaSet from "./images/mama-bitte-lern-deutsch-set.png";

interface NewsImages {
  photo?: ImageMetadata;
  cover?: ImageMetadata;
  banner?: ImageMetadata;
}

const NEWS_IMAGES: Record<string, NewsImages> = {
  "mama-bitte-lern-deutsch-casting": { photo: imgMamaSet, cover: imgMamaBuch },
  "workshop-e-casting": { banner: workshopPosters },
};

export function getNewsImages(slug: string): NewsImages {
  return NEWS_IMAGES[slug] ?? {};
}
