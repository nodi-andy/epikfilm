/**
 * Films collection – one file per locale per film under content/{lang}/{slug}.md.
 * Entry id format: de/ganz-unten, en/ganz-unten. Images via getFilmImage(slug) from ./images.ts.
 */

import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const filmSchema = z.object({
  title: z.string(),
  shortDescription: z.string(),
  description: z.string(),
  status: z.string().optional(),
  details: z.string().optional(),
  imageCredit: z.string().optional(),
  imageWidth: z.number(),
  imageHeight: z.number(),
  order: z.number(),
});

export const filmsCollection = defineCollection({
  loader: glob({
    base: "src/features/films/content",
    pattern: "**/*.md",
  }),
  schema: filmSchema,
});
