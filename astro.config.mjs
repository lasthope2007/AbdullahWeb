import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/**
 * Environment-driven configuration so the same codebase can be deployed as a
 * GitHub Pages *user site* (https://<user>.github.io, base "/") or as a
 * *project site* (https://<user>.github.io/<repo>, base "/<repo>").
 *
 *   SITE_URL   – canonical origin, e.g. https://lasthope2007.github.io
 *   BASE_PATH  – "" for user sites, "/repo-name" for project sites
 */
const rawSite = (process.env.SITE_URL || 'https://lasthope2007.github.io').trim();
const rawBase = (process.env.BASE_PATH || '').trim();

const base = rawBase ? `/${rawBase.replace(/^\/+|\/+$/g, '')}` : '/';

/** Prefix internal "/..." links in Markdown bodies with the configured base path. */
function rehypeBasePrefix() {
  return (tree) => {
    const visit = (node) => {
      if (!node) return;
      if (Array.isArray(node)) return node.forEach(visit);
      if (node.type === 'element' && Array.isArray(node.children)) {
        if (node.tagName === 'img' && typeof node.properties?.src === 'string' && node.properties.src.startsWith('/') && !node.properties.src.startsWith('//')) {
          node.properties.src = base === '/' ? node.properties.src : `${base}${node.properties.src}`;
        }
        node.children.forEach(visit);
      }
    };
    visit(tree);
  };
}

export default defineConfig({
  site: rawSite,
  base,
  compressHTML: true,
  integrations: [sitemap()],
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
      wrap: true,
    },
    rehypePlugins: [rehypeBasePrefix],
  },
  build: {
    assets: '_astro-assets',
  },
});
