/**
 * Content layer – exposes films collection for Astro usage.
 * Imports from the films feature only; no duplicated data.
 */
export { getFilms, getFilmBySlug, type Film } from "@features/filme/collection";
