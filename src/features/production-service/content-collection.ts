/**
 * Concluded projects collection – one markdown file per project.
 * Frontmatter holds both DE and EN (titleDe, titleEn, countryDe, countryEn, premiereDe, premiereEn).
 */

import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const concludedProjectSchema = z.object({
  titleDe: z.string(),
  titleEn: z.string(),
  year: z.string(),
  length: z.string().optional(),
  countryDe: z.string(),
  countryEn: z.string(),
  director: z.string(),
  production: z.string(),
  premiereDe: z.string(),
  premiereEn: z.string(),
  order: z.number().optional(),
});

export const concludedProjectsCollection = defineCollection({
  loader: glob({
    base: "src/features/production-service/content/concluded",
    pattern: "**/*.md",
  }),
  schema: concludedProjectSchema,
});
