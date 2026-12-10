import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const base = 'src/content';

const work = defineCollection({
  loader: glob({ pattern: '*.json', base: `${base}/work` }),
  schema: z.object({
    title: z.string(),
    order: z.number().default(1),
    visible: z.boolean().default(true),
    summary: z.string(),
    points: z.array(z.string()).default([]),
    panel: z.enum(['variance', 'calendar', 'consolidate', 'none']).default('none'),
    tags: z.array(z.string()).default([]),
  }),
});

const experience = defineCollection({
  loader: glob({ pattern: '*.json', base: `${base}/experience` }),
  schema: z.object({
    role: z.string(),
    org: z.string(),
    place: z.string().default(''),
    from: z.string(),
    to: z.string(),
    order: z.number().default(1),
    visible: z.boolean().default(true),
    kind: z.enum(['job', 'apprenticeship', 'break']).default('job'),
    points: z.array(z.string()).default([]),
  }),
});

const toolkit = defineCollection({
  loader: glob({ pattern: '*.json', base: `${base}/toolkit` }),
  schema: z.object({
    group: z.string(),
    order: z.number().default(1),
    visible: z.boolean().default(true),
    items: z.array(z.object({ name: z.string(), core: z.boolean().default(false) })).default([]),
  }),
});

const credentials = defineCollection({
  loader: glob({ pattern: '*.json', base: `${base}/credentials` }),
  schema: z.object({
    title: z.string(),
    issuer: z.string(),
    when: z.string(),
    order: z.number().default(1),
    visible: z.boolean().default(true),
  }),
});

export const collections = { work, experience, toolkit, credentials };
