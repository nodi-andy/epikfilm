/**
 * News collection – one file per locale per item under content/{lang}/{slug}.md.
 * Entry id format: de/eurimages-the-postman, en/eurimages-the-postman.
 */

import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const newsSchema = z.object({
  pubDate: z.coerce.date(),
  title: z.string().optional(),
  body: z.string(),
});

export const newsCollection = defineCollection({
  loader: glob({
    base: "src/features/news/content",
    pattern: "**/*.md",
  }),
  schema: newsSchema,
});
