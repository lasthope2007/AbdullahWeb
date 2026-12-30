import { unified } from '@astrojs/markdown-remark'
import { defineConfig } from 'astro/config'
import sitemap from '@astrojs/sitemap'
import { existsSync, readFileSync } from 'node:fs'

const domain = existsSync('./CNAME') ? readFileSync('./CNAME', 'utf8').trim() : ''
const base = process.env.SITE_BASE ?? (domain ? '/' : '/AbdullahWeb/')
const site = process.env.SITE_ORIGIN ?? (domain ? 'https://' + domain : 'https://lasthope2007.github.io')

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (url) => !url.endsWith('/404/') })],
  devToolbar: { enabled: false },
  markdown: {
    processor: unified({
      rehypePlugins: [
        () => (tree) => {
          function visit(node) {
            const props = node.properties
            if (props)
              for (const key of ['src', 'href']) {
                const url = props[key]
                if (typeof url !== 'string') continue
                if (/^\/(?!\/)/.test(url)) props[key] = base.replace(/\/$/, '') + url
                if (/^(javascript|data|vbscript):/i.test(url.trim())) delete props[key]
              }
            node.children?.forEach(visit)
          }
          visit(tree)
        },
      ],
    }),
  },
})
