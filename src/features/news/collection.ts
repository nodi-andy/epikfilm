/**
 * News collection – one file per locale per item under content/{lang}/{slug}.md.
 * Entry id format: de/eurimages-the-postman, en/eurimages-the-postman.
 * Images of an item are registered by slug in ./images.ts; their alt texts and
 * the photo credit live here because they are translated.
 * `link` is a canonical path of this site (e.g. /workshops): the title and the
 * banner link to it and `linkLabel` is shown as a link below the item.
 */

import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const newsSchema = z.object({
  pubDate: z.coerce.date(),
  title: z.string().optional(),
  body: z.string(),
  photoAlt: z.string().optional(),
  photoCredit: z.string().optional(),
  coverAlt: z.string().optional(),
  bannerAlt: z.string().optional(),
  link: z.string().startsWith("/").optional(),
  linkLabel: z.string().optional(),
});

export const newsCollection = defineCollection({
  loader: glob({
    base: "src/features/news/content",
    pattern: "**/*.md",
  }),
  schema: newsSchema,
});
