import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const link = z.string().url();
const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: z.object({
    title: z.string(), organization: z.string(), category: z.string(),
    summary: z.string(), role: z.string(), evidence: z.array(z.object({ label: z.string(), url: link })),
    draft: z.boolean().default(false),
  }),
});
const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({ title: z.string(), platform: z.string(), url: link, date: z.string().optional(), topic: z.string(), summary: z.string(), draft: z.boolean().default(false) }),
});
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({ title: z.string(), status: z.string(), url: link, summary: z.string(), draft: z.boolean().default(false) }),
});
export const collections = { work, articles, projects };
