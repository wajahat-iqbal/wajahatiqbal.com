import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const siteUrl = 'https://wajahatiqbal.com'

// Published blog slugs, read straight from content/blog (drafts and _files skipped)
function blogSlugs() {
  const dir = join(import.meta.dirname, 'content/blog')
  return readdirSync(dir)
    .filter((f) => f.endsWith('.md') && !f.startsWith('_'))
    .filter((f) => !/^draft:\s*true\s*$/m.test(readFileSync(join(dir, f), 'utf8')))
    .map((f) => f.replace(/\.md$/, ''))
}

export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  nitro: { prerender: { routes: ['/', '/blog', ...blogSlugs().map((s) => `/blog/${s}`)] } },
  hooks: {
    'nitro:build:public-assets'(nitro) {
      const paths = ['/', '/blog', ...blogSlugs().map((s) => `/blog/${s}`)]
      const urls = paths.map((p) => `  <url><loc>${siteUrl}${p === '/' ? '/' : `${p}/`}</loc></url>`).join('\n')
      writeFileSync(
        join(nitro.options.output.publicDir, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      )
    },
  },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,400;6..72,500;6..72,600&family=Inter:wght@400;500;600&display=swap' },
      ],
    },
  },
})
