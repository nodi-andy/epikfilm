/**
 * News image assets – map news slug to ImageMetadata for use with Astro Image.
 * `photo` is shown above the text of a news item, `cover` below it.
 */
import type { ImageMetadata } from "astro";
import imgMamaBuch from "./images/mama-bitte-lern-deutsch-buch.png";
import imgMamaSet from "./images/mama-bitte-lern-deutsch-set.png";

interface NewsImages {
  photo?: ImageMetadata;
  cover?: ImageMetadata;
}

const NEWS_IMAGES: Record<string, NewsImages> = {
  "mama-bitte-lern-deutsch-casting": { photo: imgMamaSet, cover: imgMamaBuch },
};

export function getNewsImages(slug: string): NewsImages {
  return NEWS_IMAGES[slug] ?? {};
}
