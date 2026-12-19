import type { APIRoute } from 'astro'
export const GET: APIRoute = ({ site }) =>
  new Response(
    'User-agent: *\nAllow: /\nSitemap: ' +
      new URL(import.meta.env.BASE_URL + 'sitemap-index.xml', site) +
      '\n',
  )
