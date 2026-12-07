import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const work = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/work' }),
  schema: z.object({
    order: z.number().int(),
    archived: z.boolean().default(false),
    tools: z.array(z.string()).optional(),
    artifact: z.object({
      src: z.string(),
      alt: z.string(),
      width: z.number().int().positive(),
      height: z.number().int().positive(),
      caption: z.string(),
    }).optional(),
    name: z.string(),
    title: z.string(),
    description: z.string(),
    category: z.string(),
    role: z.string(),
    stage: z.string(),
    period: z.string().optional(),
    motif: z.enum(['platform', 'marketplace', 'prototype', 'analytics', 'research', 'operations']),
    evidence: z.object({ label: z.string(), href: z.union([z.url(), z.string().regex(/^\/(?!\/)/)]) }).optional(),
  }),
});

export const collections = { work };
