import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: ({ image }) => {
    // One image/video slot. Leave src/video empty to show a gray placeholder with the label.
    const media = z.object({
      label: z.string(),
      file: z.string().optional(), // file name to look for, when it differs from the label
      src: image().optional(),
      video: z.string().optional(), // path in /public, e.g. /video/meridian-01.mp4
      alt: z.string().optional(),
      text: z.string().optional(), // stack only: description shown under the frame, with the label as its title
    });
    const collapse = z.object({ show: z.number(), noun: z.string() }).optional();
    const block = z.object({
      p: z.string().optional(),
      sub: z.string().optional(),
      index: z.string().optional(), // short label for the contents index
      quote: z.string().optional(),
      stats: z.array(z.object({ value: z.string(), label: z.string() })).optional(),
      tint: z.string().optional(), // stats only: hex colour; bubbles at 50%, 75%, 100%, popping in left to right
      sources: z.string().optional(),
      list: z.array(z.object({ label: z.string(), text: z.string(), icons: z.array(z.string()).optional() })).optional(), // icons: files in public/legend/
      takeaways: z.array(z.object({ title: z.string(), text: z.string() })).optional(),
      bullets: z.array(z.string()).optional(),
      media: z.array(media).optional(),
      stack: z.array(media).optional(), // one Full 16:9 frame, flipped with arrows (swipe on phones)
      ratio: z.enum(['16/9', '4/3']).optional(), // stack frame shape (default 16/9)
      size: z.enum(['sm', 'lg']).optional(), // sub: 'lg' = 17px; stack: 'sm' = 15px names
      film: z.boolean().optional(),
      collapse, // mobile only: show the first N, then "Show all"
    });
    return z.object({
      title: z.string(),
      order: z.number(),
      kicker: z.string(),
      award: z.string().optional(),
      tags: z.array(z.string()),
      role: z.array(z.string()),
      timeline: z.array(z.string()),
      tools: z.array(z.string()),
      teamSize: z.number(),
      cover: image().optional(), // or just drop cover.jpg into the project folder
      coverAlt: z.string(),
      preview: z.string().optional(), // or drop preview.mp4 into the project folder
      filmUrl: z.string().url().optional(),
      glance: z.object({ problem: z.string(), role: z.string(), outcome: z.string() }),
      sections: z.array(z.object({ title: z.string(), blocks: z.array(block) })),
    });
  },
});

export const collections = { projects };
