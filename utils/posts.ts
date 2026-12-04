import { marked } from 'marked'

export interface Post {
  slug: string
  title: string
  description: string
  date: string
  draft: boolean
  html: string
}

const files = import.meta.glob('~/content/blog/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>

// Frontmatter is simple `key: value` lines between --- fences
function parse(path: string, raw: string): Post {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
  if (!match) throw new Error(`Missing frontmatter in ${path}`)
  const meta: Record<string, string> = {}
  for (const line of match[1].split('\n')) {
    const i = line.indexOf(':')
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^["']|["']$/g, '')
  }
  for (const key of ['title', 'description', 'date']) {
    if (!meta[key]) throw new Error(`Missing "${key}" in ${path}`)
  }
  return {
    slug: path.split('/').pop()!.replace(/\.md$/, ''),
    title: meta.title,
    description: meta.description,
    date: meta.date,
    draft: meta.draft === 'true',
    html: marked.parse(match[2], { async: false }) as string,
  }
}

export const posts: Post[] = Object.entries(files)
  .map(([path, raw]) => parse(path, raw))
  .filter((p) => !p.draft)
  .sort((a, b) => b.date.localeCompare(a.date))

export function formatDate(date: string) {
  return new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}
