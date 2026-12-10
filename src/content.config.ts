import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.md' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      date: z.coerce.date(),
      endDate: z.coerce.date().optional(),
      featured: z.boolean().default(false),
      role: z.string(),
      team: z.string().optional(),
      duration: z.string().optional(),
      status: z.string().default('In progress'),
      tools: z.array(z.string()).default([]),
      tags: z.array(z.string()).default([]),
      cover: image(),
      cardCover: image().optional(),
      gallery: z.array(image()).default([]),
      links: z
        .array(
          z.object({
            label: z.string(),
            url: z.string().url(),
          }),
        )
        .default([]),
    }),
});

const feed = defineCollection({
  loader: glob({ base: './src/content/feed', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    tags: z.array(z.string()).default([]),
    project: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, feed };
