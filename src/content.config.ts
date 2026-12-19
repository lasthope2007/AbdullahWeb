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
const optionalText = z.string().trim().optional()
const https = z.url({ protocol: /^https$/ }).regex(/^https:\/\/[^\s]+$/)
const release = z.object({
  version: text.regex(/^[a-zA-Z0-9][a-zA-Z0-9.+_-]{0,47}$/),
  date: z.iso.date().transform((value) => new Date(value)),
  status: z.enum(['stable', 'beta']),
  source: https.optional(),
  notes: optionalText,
  files: z
    .array(
      z.object({
        format: text.regex(/^[a-zA-Z0-9][a-zA-Z0-9.-]{0,15}$/),
        platform: text,
        description: optionalText,
        url: https,
        bytes: z.number().int().positive().optional(),
        sha256: z
          .string()
          .regex(/^[a-fA-F0-9]{64}$/)
          .optional(),
      }),
    )
    .min(1),
})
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
      visible,
      name: optionalText,
      icon: cover,
      platforms: tech,
      productType: z.enum(['mobile', 'web', 'software', 'experiment', 'open-source']).optional(),
      product: z.boolean().default(false),
      featuredProduct: featured,
      repository: z.boolean().default(false),
      repositoryStatus: optionalText,
      language: optionalText,
      building: z.boolean().default(false),
      progress: optionalText,
      documentation: url,
      website: url,
      video: url,
      overview: z
        .object({
          problem: optionalText,
          purpose: optionalText,
          audience: optionalText,
          difference: optionalText,
        })
        .optional(),
      features: z
        .array(
          z
            .object({ title: text, description: optionalText, icon: optionalText, image: cover, alt })
            .refine((f) => !f.image || !!f.alt?.trim(), 'برای تصویر ویژگی، توضیح لازم است.'),
        )
        .default([]),
      architecture: z.array(z.object({ title: text, value: text })).default([]),
      story: z.array(z.object({ title: text, description: text })).default([]),
      relatedProjects: z.array(slug).default([]),
      releases: z
        .array(release)
        .default([])
        .refine(
          (rows) => new Set(rows.map((r) => r.version)).size === rows.length,
          'شمارهٔ نسخه تکراری است.',
        )
        .transform((rows) => rows.sort((a, b) => +b.date - +a.date)),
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
