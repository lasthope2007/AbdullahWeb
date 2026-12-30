import { defineCollection } from 'astro:content'
import { globSync } from 'node:fs'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

const text = z.string().trim().min(1)
const date = z.coerce.date()
const optionalDate = z.preprocess((v) => v || undefined, date.optional())
const slug = text.regex(/^[a-z0-9]+(-[a-z0-9]+)*$/)
const tech = z.array(text).default([])
const visible = z.boolean().default(true)
const featured = z.boolean().default(false)
const url = z
  .url()
  .regex(/^https?:\/\//)
  .or(z.literal(''))
  .optional()
const cover = z.string().optional()
const alt = z.string().optional()
const common = { title: text, slug, summary: text, cover, alt, category: text, featured }
// These folders may be empty until an editor adds the first entry.
function loader(name: string) {
  const base = './src/content/' + name
  if (!globSync(base + '/*.json').length) return async () => []
  return glob({ base, pattern: '*.json' })
}
export const collections = {
  projects: defineCollection({
    loader: loader('projects'),
    schema: z.object({
      ...common,
      kind: z.enum(['shop','web','app','menu']).default('web'),
      icon: cover,
      en: z.object({title:text,summary:text,description:text,category:text,status:text}).optional(),
      visible,
      description: text,
      technologies: tech,
      status: z.string().optional(),
      start: optionalDate,
      end: optionalDate,
      github: url,
      live: url,
      order: z.number().default(100),
      gallery: z.array(z.object({ image: text, alt: text })).default([]),
    }),
  }),
  experience: defineCollection({
    loader: loader('experience'),
    schema: z.object({
      visible,
      organization: text,
      position: text,
      description: text,
      start: date,
      end: optionalDate,
      current: z.boolean().default(false),
      technologies: tech,
    }),
  }),
  achievements: defineCollection({
    loader: loader('achievements'),
    schema: z.object({
      visible,
      title: text,
      description: text,
      date,
      category: text,
      cover,
      alt,
      certificate: url,
    }),
  }),
  posts: defineCollection({
    loader: glob({ base: './src/content/posts', pattern: '*.md' }),
    schema: z.object({
      ...common,
      date,
      updated: optionalDate,
      tags: tech,
      minutes: z.number().positive().optional(),
      draft: z.boolean().default(true),
      seo: z.string().optional(),
    }),
  }),
}
