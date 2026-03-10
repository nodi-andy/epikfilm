/**
 * Team collection – file-based Astro content, loaded from feature folder.
 * Images are resolved via getTeamImage(slug) from ./images.ts.
 */
import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const teamSchema = z.object({
  name: z.string(),
  role: z.string(),
  roleEn: z.string().optional(),
  email: z.string().optional(),
  bio: z.string().optional(),
  bioEn: z.string().optional(),
  /** Filmography (DE): newline-separated entries, each entry "year\\ntitle\\ndetails" (3 lines). */
  filmographyDe: z.string().optional(),
  /** Filmography (EN): same format as filmographyDe. */
  filmographyEn: z.string().optional(),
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
