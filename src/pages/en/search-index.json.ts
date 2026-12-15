import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { localizePath } from '../../utils/site';

export const GET: APIRoute = async () => {
  const lang = 'en' as const;

  const projects = (await getCollection('projects')).map((p) => ({
    type: 'project',
    title: p.data.title[lang],
    text: [p.data.tagline[lang], p.data.summary[lang], p.data.overview?.[lang] ?? ''].join(' ').slice(0, 400),
    tags: [...p.data.technologies, p.data.category],
    category: p.data.title[lang],
    url: localizePath(`/projects/${p.data.slug}/`, lang),
  }));

  const apps = (await getCollection('apps')).map((a) => ({
    type: 'app',
    title: a.data.name,
    text: [a.data.tagline[lang], a.data.summary[lang]].join(' ').slice(0, 300),
    tags: a.data.platforms,
    category: a.data.name,
    url: localizePath(`/apps/${a.data.slug}/`, lang),
  }));

  const posts = (
    await getCollection('posts', (e) => e.data.lang === lang && !e.data.draft)
  ).map((p) => ({
    type: 'article',
    title: p.data.title,
    text: p.data.description.slice(0, 300),
    tags: p.data.tags,
    category: p.data.category,
    url: localizePath(`/blog/${p.data.slug}/`, lang),
  }));

  const body = JSON.stringify({ lang, items: [...projects, ...apps, ...posts] });
  return new Response(body, {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
