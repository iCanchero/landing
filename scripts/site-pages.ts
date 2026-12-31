import { readFileSync, readdirSync } from 'node:fs'

const helpDir = new URL('../src/content/ayuda/', import.meta.url)

/** One help article per Markdown file in src/content/ayuda. */
export function helpPages() {
  return readdirSync(helpDir)
    .filter((file) => file.endsWith('.md'))
    .sort()
    .map((file) => {
      const source = readFileSync(new URL(file, helpDir), 'utf8')
      return {
        path: `/ayuda/${file.slice(0, -3)}`,
        lastmod: source.match(/^updated:\s*(\S+)/m)?.[1],
      }
    })
}

/**
 * Every public, indexable page. Paths have no trailing slash (the router's
 * form); the sitemap adds one because GitHub Pages redirects /x to /x/.
 */
export function sitePages(): { path: string; lastmod?: string }[] {
  const help = helpPages()
  const helpUpdated = help
    .map((page) => page.lastmod)
    .filter(Boolean)
    .sort()
    .at(-1)
  return [
    { path: '/' },
    { path: '/ayuda', lastmod: helpUpdated },
    ...help,
    { path: '/terms' },
    { path: '/privacy' },
  ]
}
