import type { CollectionEntry } from 'astro:content'
import { href } from './site'

export type Project = CollectionEntry<'projects'>['data']
export type Release = Project['releases'][number]
export const types = {
  software: 'نرم‌افزار',
  mobile: 'اپلیکیشن موبایل',
  web: 'وب‌اپلیکیشن',
  experiment: 'آزمایشی',
  'open-source': 'متن‌باز',
}
export const details = (p: Project) => href('projects/' + p.slug + '/')
export const downloadPage = (p: Project) => href('downloads/#' + p.slug)
export const latest = (p: Project) => p.releases.find((r) => r.status === 'stable') ?? p.releases[0]
export function size(bytes: number) {
  const units = ['B', 'KB', 'MB', 'GB', 'TB']
  const power = Math.min(units.length - 1, Math.floor(Math.log(bytes) / Math.log(1000)))
  return (
    (bytes / 1000 ** power).toLocaleString('en-US', { maximumFractionDigits: 2 }) + ' ' + units[power]
  )
}
export const related = (p: Project, projects: CollectionEntry<'projects'>[]) =>
  projects
    .map((row) => row.data)
    .filter(
      (other) =>
        other.slug !== p.slug &&
        (p.relatedProjects.length
          ? p.relatedProjects.includes(other.slug)
          : other.category === p.category),
    )
    .sort((a, b) => p.relatedProjects.indexOf(a.slug) - p.relatedProjects.indexOf(b.slug))
    .slice(0, 3)
