import { describe, expect, it } from 'vitest'
import {
  extractHeadings,
  getHelpArticle,
  helpArticles,
  parseArticle,
  parseFrontmatter,
  parseHeading,
  slugify,
} from './help'

describe('help content helpers', () => {
  it('reads frontmatter and leaves the body', () => {
    const { data, body } = parseFrontmatter(
      '---\ntitle: Torneos\ndescription: Una guía: paso a paso\n---\n\nHola',
    )
    expect(data).toEqual({
      title: 'Torneos',
      description: 'Una guía: paso a paso',
    })
    expect(body).toBe('\nHola')
  })

  it('takes explicit heading ids and slugifies the rest', () => {
    expect(parseHeading('Aparta los horarios {#horarios}')).toEqual({
      text: 'Aparta los horarios',
      id: 'horarios',
    })
    expect(slugify('¿Qué son los mejores terceros?')).toBe(
      'que-son-los-mejores-terceros',
    )
  })

  it('lists ## headings outside code fences', () => {
    const body = '## Uno {#uno}\n\n```\n## No\n```\n\n### Tres\n\n## **Dos**'
    expect(extractHeadings(body)).toEqual([
      { id: 'uno', text: 'Uno' },
      { id: 'dos', text: 'Dos' },
    ])
  })

  it('rejects articles without the required frontmatter', () => {
    expect(() => parseArticle('x', '---\ntitle: X\n---\nHola')).toThrow(
      /description/,
    )
  })
})

describe('help articles', () => {
  it('includes the tournaments guide', () => {
    expect(getHelpArticle('torneos')?.audience).toBe('clubes')
  })

  for (const article of helpArticles) {
    describe(article.slug, () => {
      it('has a search-friendly title and description', () => {
        expect(article.seoTitle.length).toBeLessThanOrEqual(60)
        expect(article.description.length).toBeGreaterThan(50)
        expect(article.description.length).toBeLessThanOrEqual(220)
        expect(article.updated).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      })

      // Console help links point at these ids, so they must not depend on
      // the heading's wording.
      it('gives every section a stable, unique id', () => {
        const sections = article.body.match(/^## .+$/gm) ?? []
        for (const line of sections) expect(line).toMatch(/\{#[a-z0-9-]+\}$/)
        const ids = article.headings.map((heading) => heading.id)
        expect(new Set(ids).size).toBe(ids.length)
      })

      it('links only to anchors that exist', () => {
        const ids = new Set(
          (article.body.match(/^#{2,3} .+$/gm) ?? []).map(
            (line) => parseHeading(line.replace(/^#+\s+/, '')).id,
          ),
        )
        const anchors = [...article.body.matchAll(/\]\(#([^)]+)\)/g)].map(
          (match) => match[1],
        )
        expect(anchors.length).toBeGreaterThan(0)
        for (const anchor of anchors) expect(ids).toContain(anchor)
      })
    })
  }
})
