import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const notes = (folder: string) =>
  defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: `./src/content/${folder}` }),
    schema: z.object({
      title: z.string(),
      description: z.string().optional(),
      date: z.coerce.date(),
      links: z.array(z.object({ title: z.string(), url: z.string() })).default([]),
    }),
  });

export const collections = { blog: notes('blog'), docs: notes('docs') };
