import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      order: z.number(),            // position on the homepage
      kicker: z.string(),           // e.g. "Narration and Game Design"
      tags: z.array(z.string()),    // homepage pills
      award: z.string().optional(),
      role: z.array(z.string()),
      timeline: z.string(),
      tools: z.array(z.string()),
      teamSize: z.number(),         // shown as "Team of N"
      cover: image(),
      coverAlt: z.string(),
      filmUrl: z.string().url().optional(),
    }),
});

export const collections = { projects };
