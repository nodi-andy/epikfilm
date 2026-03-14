/**
 * Team collection – one file per locale per member (de/{slug}.md, en/{slug}.md).
 * Entry id is "de/huseyin-tabak" or "en/huseyin-tabak". Images via getTeamImage(slug).
 */

import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const filmographyEntrySchema = z.union([
  z.object({ type: z.literal("header"), text: z.string() }),
  z.object({
    year: z.string(),
    title: z.string(),
    details: z.string().optional(),
  }),
]);

const teamSchema = z.object({
  name: z.string(),
  role: z.string(),
  email: z.string().optional(),
  bio: z.string().optional(),
  filmography: z.array(filmographyEntrySchema).optional(),
  imageWidth: z.number(),
  imageHeight: z.number(),
  order: z.number(),
});

export const teamCollection = defineCollection({
  loader: glob({
    base: "src/features/team/content",
    pattern: "**/*.md",
  }),
  schema: teamSchema,
});
