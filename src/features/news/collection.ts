/**
 * News collection – file-based Astro content, loaded from feature folder.
 */
import { z } from "astro/zod";
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";

const newsSchema = z.object({
  pubDate: z.coerce.date(),
  titleDe: z.string().optional(),
  titleEn: z.string().optional(),
  bodyDe: z.string(),
  bodyEn: z.string(),
});

export const newsCollection = defineCollection({
  loader: glob({
    base: "src/features/news/content",
    pattern: "**/*.md",
  }),
  schema: newsSchema,
});
