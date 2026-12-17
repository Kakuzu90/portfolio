import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    summary: z.string(),
    stack: z.array(z.string()),
    featured: z.boolean(),
    order: z.number(),
    flow: z.array(z.object({ label: z.string(), note: z.string() })).optional(),
  }),
})

export const collections = { projects }
