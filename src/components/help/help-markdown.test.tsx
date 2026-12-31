import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { HelpMarkdown } from './help-markdown'

describe('HelpMarkdown', () => {
  it('gives headings ids and hides the {#id} marker', () => {
    const { container } = render(
      <HelpMarkdown>
        {'## Aparta **los** horarios {#horarios}\n\n### ¿Qué pasa?'}
      </HelpMarkdown>,
    )
    const h2 = container.querySelector('h2')
    expect(h2?.id).toBe('horarios')
    expect(h2?.textContent).toBe('Aparta los horarios')
    expect(container.querySelector('h3')?.id).toBe('que-pasa')
  })

  it('wraps tables so they scroll on small screens', () => {
    const { container } = render(
      <HelpMarkdown>{'| A | B |\n| --- | --- |\n| 1 | 2 |'}</HelpMarkdown>,
    )
    expect(container.querySelector('.help-table > table')).not.toBeNull()
  })

  it('does not render raw HTML', () => {
    const { container } = render(
      <HelpMarkdown>{'Hola <script>alert(1)</script>'}</HelpMarkdown>,
    )
    expect(container.querySelector('script')).toBeNull()
  })
})
