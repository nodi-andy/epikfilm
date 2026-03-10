/**
 * Astro content collections – registers film and news collections from feature folders.
 */
import { filmsCollection } from "./features/filme/content-collection";
import { newsCollection } from "./features/news/collection";

export const collections = {
  films: filmsCollection,
  news: newsCollection,
};
