/**
 * Team collection – one file per locale per member (de/{slug}.md, en/{slug}.md).
 * Entry id is "de/huseyin-tabak" or "en/huseyin-tabak". Images via getTeamImage(slug).
 */
import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const teamSchema = z.object({
  name: z.string(),
  role: z.string(),
  email: z.string().optional(),
  bio: z.string().optional(),
  /** Newline-separated blocks; each block "year\\ntitle\\ndetails" or "---" between entries. */
  filmography: z.string().optional(),
  imageWidth: z.number(),
  imageHeight: z.number(),
});

export const teamCollection = defineCollection({
  loader: glob({
    base: "src/features/team/content",
    pattern: "**/*.md",
  }),
  schema: teamSchema,
});
