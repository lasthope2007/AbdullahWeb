import { getCollection, type CollectionEntry } from 'astro:content'
import rawSite from '../data/site.json'
import rawProfile from '../data/profile.json'
import rawHome from '../data/home.json'
import rawSkills from '../data/skills.json'
// Pages CMS can omit empty optional fields on save.
const site = Object.assign({ footer: '', share: '' }, rawSite)
const profile = Object.assign(
  {
    location: '',
    photo: '',
    email: '',
    focus: '',
    learning: '',
    interests: '',
    bio: [] as string[],
    social: [] as { label: string; icon: string; url: string }[],
  },
  rawProfile,
)
const home = Object.assign(
  { headline: '', subtitle: '', greeting: '', primaryUrl: '', secondaryUrl: '' },
  rawHome,
)
const skills = rawSkills as { groups?: { title: string; items: string[] }[] }
export { site, profile, home }
export const base = import.meta.env.BASE_URL.replace(/\/$/, '') + '/'
export function href(path: string) {
  if (/^https?:\/\//.test(path)) return new URL(path).href
  if (/^mailto:[^\s@]+@[^\s@]+$/.test(path)) return path
  if (/^(?:\/\/|.*:|.*\\)/.test(path)) throw Error('نشانی نامعتبر ' + path)
  return base + path.replace(/^\//, '')
}
export const fa = (n: number) => n.toLocaleString('fa-IR')
export const format = (date: Date) =>
  date.toLocaleDateString('fa-IR', { dateStyle: 'long', timeZone: 'UTC' })
export const minutes = (post: CollectionEntry<'posts'>) =>
  fa(post.data.minutes || Math.max(1, Math.ceil((post.body || '').split(/\s+/).length / 200)))
export const groups = (skills.groups || []).filter((g) => g.items?.length)
export const socials = [
  ...(profile.social || []),
  ...(profile.email ? [{ label: 'ایمیل', url: 'mailto:' + profile.email, icon: 'mail' }] : []),
]
export const sections = [
  'about',
  'projects',
  'skills',
  'experience',
  'posts',
  'achievements',
  'contact',
] as const
export type Section = (typeof sections)[number]
export async function portfolio() {
  const [projects, posts, experience, achievements] = await Promise.all([
    getCollection('projects', ({ data: d }) => d.visible && home.projects.visible),
    getCollection('posts', ({ data: d }) => !d.draft && home.posts.visible),
    home.experience.visible ? getCollection('experience', ({ data: d }) => d.visible) : [],
    home.achievements.visible ? getCollection('achievements', ({ data: d }) => d.visible) : [],
  ])
  projects.sort(
    (a, b) => Number(b.data.featured) - Number(a.data.featured) || a.data.order - b.data.order,
  )
  posts.sort((a, b) => Number(b.data.featured) - Number(a.data.featured) || +b.data.date - +a.data.date)
  experience.sort((a, b) => +b.data.start - +a.data.start)
  achievements.sort((a, b) => +b.data.date - +a.data.date)
  const counts = {
    about: profile.bio?.length,
    projects: projects.length,
    skills: groups.length,
    posts: posts.length,
    experience: experience.length,
    achievements: achievements.length,
    contact: socials.length,
  }
  const nav = sections.filter((s) => home[s].visible && counts[s])
  return { nav, projects, posts, experience, achievements }
}
