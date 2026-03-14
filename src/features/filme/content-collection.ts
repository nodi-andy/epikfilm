/**
 * Films collection – file-based Astro content, loaded from feature folder.
 * Images are resolved via getFilmImage(slug) from ./images.ts.
 */
import { z } from "astro/zod";
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";

const filmSchema = z.object({
  title: z.string(),
  titleEn: z.string().optional(),
  shortDescription: z.string(),
  shortDescriptionEn: z.string().optional(),
  description: z.string(),
  descriptionEn: z.string().optional(),
  status: z.string().optional(),
  statusEn: z.string().optional(),
  detailsDe: z.string().optional(),
  detailsEn: z.string().optional(),
  imageCreditDe: z.string().optional(),
  imageCreditEn: z.string().optional(),
  imageWidth: z.number(),
  imageHeight: z.number(),
});

export const filmsCollection = defineCollection({
  loader: glob({
    base: "src/features/filme/content",
    pattern: "**/*.md",
  }),
  schema: filmSchema,
});
