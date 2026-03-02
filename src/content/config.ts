import { defineCollection, z } from 'astro:content'

const blog = defineCollection({
  schema: z.object({
    title: z.string(),
    titleEs: z.string(),
    description: z.string(),
    descEs: z.string(),
    date: z.date(),
    tags: z.array(z.string()),
    readTime: z.number(),
    draft: z.boolean().default(false),
  }),
})

export const collections = { blog }
