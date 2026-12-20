import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
  loader: glob({ base: "./src/content/blog", pattern: "**/*.{md,mdx}" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      heroImage: image().optional(),
      publishedOn: z.coerce.date(),
      updatedOn: z.coerce.date().optional(),
      tags: z.array(
        z.enum([
          "ai",
          "api",
          "animation",
          "coding",
          "death",
          "documentation",
          "html",
          "internet",
          "javascript",
          "json schema",
          "learning",
          "life",
          "mongodb",
          "programming",
          "rest api",
          "remix",
          "software engineering",
          "speaking",
          "tailwindcss",
          "typescript",
          "web",
          "writing",
          "youtube",
          "zod",
        ]),
      ),
    }),
});

const notes = defineCollection({
  loader: glob({ base: "./src/content/notes", pattern: "**/*.md" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishedOn: z.coerce.date(),
    updatedOn: z.coerce.date().optional(),
  }),
});

const fym = defineCollection({
  loader: glob({ base: "./src/content/fym", pattern: "**/*.{md,mdx}" }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    publishedOn: z.coerce.date(),
    updatedOn: z.coerce.date().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog, notes, fym };
