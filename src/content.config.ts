import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    // note: a few paragraphs after a work session. recap: a medium post every few weeks.
    // deep: a full write-up. Posts without a kind are deep dives.
    kind: z.enum(["note", "recap", "deep"]).default("deep"),
  }),
});

export const collections = { blog };
