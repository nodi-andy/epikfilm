/**
 * Astro content collections – registers film and news collections from feature folders.
 */
import { filmsCollection } from "./features/filme/content-collection";
import { newsCollection } from "./features/news/collection";
import { teamCollection } from "./features/team/content-collection";

export const collections = {
  films: filmsCollection,
  news: newsCollection,
  team: teamCollection,
};
