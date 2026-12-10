import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { researchLoader } from './research/loader.mjs';

const work = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/work' }),
  schema: z.object({
    order: z.number().int(),
    quickLink: z.object({ label: z.string(), heading: z.string() }).optional(),
    evidenceSummary: z.object({
      contribution: z.string(),
      observed: z.string(),
    }).optional(),
    archived: z.boolean().default(false),
    lab: z.boolean().default(false),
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

const articles = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    category: z.enum(['AI Product', 'Market Intelligence', 'Product Strategy', 'Positioning']),
    published: z.coerce.date(),
    updated: z.coerce.date().optional(),
    status: z.enum(['draft', 'published']).default('draft'),
    sources: z.array(z.object({ label: z.string(), href: z.url() })).min(1),
    related: z.array(z.string()).default([]),
  }),
});

const research = defineCollection({
  loader: researchLoader(),
  schema: z.object({ publication: z.string() }),
});

export const collections = { work, articles, research };
