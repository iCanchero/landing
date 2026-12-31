import { writeFileSync } from 'node:fs'
import { sitePages } from './site-pages'

const host = 'https://icanchero.com'
const urls = sitePages()
  .map(({ path, lastmod }) => {
    const loc = path === '/' ? `${host}/` : `${host}${path}/`
    return [
      '  <url>',
      `    <loc>${loc}</loc>`,
      ...(lastmod ? [`    <lastmod>${lastmod}</lastmod>`] : []),
      '  </url>',
    ].join('\n')
  })
  .join('\n')

writeFileSync(
  new URL('../.output/public/sitemap.xml', import.meta.url),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`,
)
console.log('Sitemap written.')
