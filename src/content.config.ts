import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Content schemas.
 *
 * Bilingual strategy:
 *  - Projects / Apps / Timeline / Releases: ONE file per item with `fa` + `en`
 *    sub-objects (language-neutral data such as technologies, URLs and images
 *    is stored once). Managed as single entries in Pages CMS.
 *  - Blog posts: one Markdown file per language under `src/content/posts/<lang>/`
 *    (long-form body text belongs to a language, not a shared file).
 */

const localeString = z.object({ fa: z.string(), en: z.string() });
const localeText = z.object({ fa: z.string(), en: z.string() });
const localeList = z.object({ fa: z.array(z.string()).default([]), en: z.array(z.string()).default([]) });

const projectCategories = ['web', 'software', 'ai', 'tool', 'business'] as const;
const projectStatuses = ['released', 'in-development', 'beta', 'planned', 'archived'] as const;

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    slug: z.string().regex(/^[a-z0-9-]+$/),
    title: localeString,
    tagline: localeString,
    summary: localeString,
    overview: localeText.optional(),
    problem: localeText.optional(),
    solution: localeText.optional(),
    architecture: localeText.optional(),
    features: localeList.optional(),
    category: z.enum(projectCategories),
    status: z.enum(projectStatuses),
    year: z.number().int().min(1990).max(2100),
    technologies: z.array(z.string()).default([]),
    cover: z.string().optional(),
    gallery: z.array(z.string()).default([]),
    demoUrl: z.string().optional(),
    repoUrl: z.string().optional(),
    featured: z.boolean().default(false),
    /** Marked `true` for seeded demonstration content; shows a visible badge. */
    demo: z.boolean().default(true),
    order: z.number().default(99),
  }),
});

const appCategories = ['web', 'software', 'ai', 'tool', 'business'] as const;
const appPlatforms = ['android', 'ios', 'windows', 'macos', 'linux', 'web'] as const;
const appStatuses = ['active', 'beta', 'coming-soon', 'archived'] as const;

const apps = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/apps' }),
  schema: z.object({
    slug: z.string().regex(/^[a-z0-9-]+$/),
    name: z.string(),
    tagline: localeString,
    summary: localeString,
    description: localeText.optional(),
    icon: z.string().optional(),
    screenshots: z.array(z.string()).default([]),
    category: z.enum(appCategories).default('software'),
    platforms: z.array(z.enum(appPlatforms)).default([]),
    status: z.enum(appStatuses).default('active'),
    version: z.string().default('1.0.0'),
    releaseDate: z.coerce.date().optional(),
    fileSize: z.string().optional(),
    installInstructions: localeText.optional(),
    /** External URL (e.g. GitHub Releases). Never ship binaries inside the repo. */
    downloadUrl: z.string().optional(),
    sourceUrl: z.string().optional(),
    featured: z.boolean().default(false),
    demo: z.boolean().default(true),
    order: z.number().default(99),
  }),
});

const posts = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/posts',
    // fa/<slug>.md and en/<slug>.md share slugs — prefix the id with the language
    generateId: ({ data }) => `${data.lang}-${data.slug}`,
  }),
  schema: z.object({
    slug: z.string().regex(/^[a-z0-9-]+$/),
    lang: z.enum(['fa', 'en']),
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    category: z.string(),
    tags: z.array(z.string()).default([]),
    cover: z.string().optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    /** Some Pages CMS configurations store rich-text here instead of the file body. */
    body: z.string().optional(),
  }),
});

const timelineTypes = ['education', 'work', 'learning', 'milestone', 'open-source'] as const;

const timeline = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/timeline' }),
  schema: z.object({
    slug: z.string().regex(/^[a-z0-9-]+$/),
    when: z.string(),
    title: localeString,
    description: localeString,
    type: z.enum(timelineTypes).default('milestone'),
    url: z.string().optional(),
    order: z.number().default(99),
    demo: z.boolean().default(true),
  }),
});

const releases = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/releases' }),
  schema: z.object({
    slug: z.string().regex(/^[a-z0-9-]+$/),
    app: z.string(),
    version: z.string(),
    date: z.coerce.date(),
    notes: z.array(z.string()).default([]),
    demo: z.boolean().default(true),
  }),
});

export const collections = { projects, apps, posts, timeline, releases };
