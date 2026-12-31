import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { parseHeading } from '#/lib/help'

interface HastText {
  type: 'text'
  value: string
}
interface HastElement {
  type: 'element'
  tagName: string
  properties: Record<string, unknown>
  children: HastNode[]
}
type HastNode = HastText | HastElement | { type: string; children?: HastNode[] }

const isElement = (node: HastNode): node is HastElement =>
  node.type === 'element'

const explicitId = /\s*\{#[a-z0-9-]+\}\s*$/

/**
 * Gives h2/h3 headings an id: the explicit `{#id}` at the end of the heading
 * (removed from the text), or a slug of the text.
 */
function rehypeHeadingIds() {
  const textOf = (node: HastNode): string =>
    node.type === 'text'
      ? (node as HastText).value
      : 'children' in node && node.children
        ? node.children.map(textOf).join('')
        : ''
  const visit = (node: HastNode) => {
    if (isElement(node) && (node.tagName === 'h2' || node.tagName === 'h3')) {
      // The explicit id is in the last text node; the heading text may also
      // contain emphasis or code before it.
      const last = node.children.at(-1)
      if (last?.type === 'text' && explicitId.test((last as HastText).value)) {
        const text = last as HastText
        node.properties.id = parseHeading(text.value).id
        text.value = text.value.replace(explicitId, '')
      } else {
        node.properties.id = parseHeading(textOf(node)).id
      }
      return
    }
    if ('children' in node && node.children) node.children.forEach(visit)
  }
  return (tree: HastNode) => visit(tree)
}

export function HelpMarkdown({ children }: { children: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      rehypePlugins={[rehypeHeadingIds]}
      skipHtml
      components={{
        table: ({ node: _node, ...props }) => (
          <div className="help-table">
            <table {...props} />
          </div>
        ),
      }}
    >
      {children}
    </ReactMarkdown>
  )
}
