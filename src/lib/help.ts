/**
 * Help articles live as Markdown files in src/content/ayuda/<slug>.md and are
 * served at /ayuda/<slug>. Each file starts with a small frontmatter block:
 *
 *   ---
 *   title: Torneos                       (short name, used in lists)
 *   seoTitle: Cómo organizar un torneo   (the page's <title> and <h1>)
 *   description: One or two sentences.   (meta description and lede)
 *   audience: clubes                     (clubes | jugadores)
 *   order: 1                             (position inside its audience)
 *   updated: 2026-12-30                  (shown on the page and in the sitemap)
 *   ---
 *
 * Section headings (##) carry a stable id, `## Horarios {#horarios}`, so
 * links from the console keep working when the wording changes.
 */

export const helpAudiences = {
  clubes: {
    title: 'Para clubes',
    description: 'Cómo usar la consola de iCanchero para administrar tu club.',
  },
  jugadores: {
    title: 'Para jugadores',
    description: 'Dudas sobre la app de iCanchero.',
  },
} as const

export type HelpAudience = keyof typeof helpAudiences

export interface HelpHeading {
  id: string
  text: string
}

export interface HelpArticle {
  slug: string
  title: string
  seoTitle: string
  description: string
  audience: HelpAudience
  order: number
  updated: string
  body: string
  headings: HelpHeading[]
}

export const siteUrl = 'https://icanchero.com'

const explicitId = /\s*\{#([a-z0-9-]+)\}\s*$/

/** Splits `Texto {#id}` into its text and id; without an id, slugifies the text. */
export function parseHeading(raw: string): HelpHeading {
  const match = raw.match(explicitId)
  const text = raw.replace(explicitId, '').trim()
  return { text, id: match ? match[1] : slugify(text) }
}

export function slugify(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

/** Plain text of an inline Markdown heading: drops emphasis, code and links. */
function plainText(markdown: string): string {
  return markdown
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[*_`]/g, '')
    .trim()
}

export function parseFrontmatter(source: string): {
  data: Record<string, string>
  body: string
} {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/)
  if (!match) return { data: {}, body: source }
  const data: Record<string, string> = {}
  for (const line of match[1].split(/\r?\n/)) {
    const separator = line.indexOf(':')
    if (separator <= 0) continue
    data[line.slice(0, separator).trim()] = line.slice(separator + 1).trim()
  }
  return { data, body: source.slice(match[0].length) }
}

/** The ## headings of a Markdown body, outside code fences. */
export function extractHeadings(body: string): HelpHeading[] {
  const headings: HelpHeading[] = []
  let inFence = false
  for (const line of body.split(/\r?\n/)) {
    if (/^\s*(```|~~~)/.test(line)) inFence = !inFence
    if (inFence) continue
    const match = line.match(/^##\s+(.+)$/)
    if (match) {
      const { id, text } = parseHeading(match[1])
      headings.push({ id, text: plainText(text) })
    }
  }
  return headings
}

export function parseArticle(slug: string, source: string): HelpArticle {
  const { data, body } = parseFrontmatter(source)
  const required = ['title', 'description', 'audience', 'updated'] as const
  for (const key of required) {
    if (!data[key]) throw new Error(`Help article "${slug}" is missing ${key}.`)
  }
  if (!(data.audience in helpAudiences)) {
    throw new Error(`Help article "${slug}" has unknown audience.`)
  }
  return {
    slug,
    title: data.title,
    seoTitle: data.seoTitle || data.title,
    description: data.description,
    audience: data.audience as HelpAudience,
    order: data.order ? Number(data.order) : 99,
    updated: data.updated,
    body,
    headings: extractHeadings(body),
  }
}

const sources = import.meta.glob<string>('../content/ayuda/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

export const helpArticles: HelpArticle[] = Object.entries(sources)
  .map(([path, source]) =>
    parseArticle(path.replace(/^.*\/(.+)\.md$/, '$1'), source),
  )
  .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title, 'es'))

export function getHelpArticle(slug: string): HelpArticle | undefined {
  return helpArticles.find((article) => article.slug === slug)
}

export function formatUpdated(date: string): string {
  return new Date(`${date}T12:00:00Z`).toLocaleDateString('es-MX', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })
}
