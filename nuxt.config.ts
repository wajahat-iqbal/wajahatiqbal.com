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
      meta: [{ name: 'robots', content: 'index, follow, max-image-preview:large' }, { name: 'theme-color', content: '#ffffff' }],
      link: [
        { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
        { rel: 'icon', type: 'image/png', sizes: '96x96', href: '/favicon-96.png' },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/site.webmanifest' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap' },
      ],
    },
  },
})
