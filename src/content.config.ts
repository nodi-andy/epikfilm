/**
 * Astro content collections – registers film, news, team and concluded-projects collections from feature folders.
 */

import { filmsCollection } from "./features/films/content-collection";
import { newsCollection } from "./features/news/collection";
import { concludedProjectsCollection } from "./features/production-service/content-collection";
import { teamCollection } from "./features/team/content-collection";

export const collections = {
  concludedProjects: concludedProjectsCollection,
  films: filmsCollection,
  news: newsCollection,
  team: teamCollection,
};
