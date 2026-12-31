import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import { HelpMarkdown } from '#/components/help/help-markdown'
import { HelpShell, helpHead } from '#/components/help/help-shell'
import { formatUpdated, getHelpArticle, helpAudiences } from '#/lib/help'
import type { HelpHeading } from '#/lib/help'

export const Route = createFileRoute('/ayuda/$slug')({
  loader: ({ params }) => {
    const article = getHelpArticle(params.slug)
    if (!article) throw notFound()
    return article
  },
  head: ({ loaderData }) =>
    loaderData
      ? helpHead({
          title: `${loaderData.seoTitle} | Ayuda iCanchero`,
          description: loaderData.description,
          path: `/ayuda/${loaderData.slug}/`,
          type: 'article',
        })
      : {},
  component: HelpArticlePage,
  notFoundComponent: HelpArticleNotFound,
})

function HelpArticlePage() {
  const article = Route.useLoaderData()
  return (
    <HelpShell>
      <nav aria-label="Ruta" className="text-sm text-slate-500">
        <Link to="/ayuda" className="nav-link">
          Ayuda
        </Link>
        <span className="mx-2">/</span>
        <span>{helpAudiences[article.audience].title}</span>
      </nav>

      <header className="mt-4 flex max-w-3xl flex-col gap-3">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
          {article.seoTitle}
        </h1>
        <p className="text-lg text-slate-600">{article.description}</p>
        <p className="text-sm text-slate-500">
          Actualizado el {formatUpdated(article.updated)}
        </p>
      </header>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-10">
        <aside className="lg:sticky lg:top-6 lg:max-h-[calc(100vh-3rem)] lg:self-start lg:overflow-y-auto">
          <details className="island-shell rounded-2xl p-4 lg:hidden">
            <summary className="cursor-pointer font-semibold text-slate-900">
              En esta página
            </summary>
            <Contents headings={article.headings} />
          </details>
          <div className="hidden lg:block">
            <p className="island-kicker mb-3">En esta página</p>
            <Contents headings={article.headings} />
          </div>
        </aside>

        <article className="island-shell help-prose prose prose-slate max-w-none rounded-2xl px-5 py-6 md:px-10 md:py-8">
          <HelpMarkdown>{article.body}</HelpMarkdown>
        </article>
      </div>
    </HelpShell>
  )
}

function Contents({ headings }: { headings: HelpHeading[] }) {
  return (
    <ol className="mt-3 flex flex-col gap-2 text-sm lg:mt-0">
      {headings.map((heading) => (
        <li key={heading.id}>
          <a
            href={`#${heading.id}`}
            className="text-slate-600 no-underline hover:text-slate-900"
          >
            {heading.text}
          </a>
        </li>
      ))}
    </ol>
  )
}

function HelpArticleNotFound() {
  return (
    <HelpShell>
      <h1 className="text-3xl font-bold text-slate-900">
        No encontramos esa guía
      </h1>
      <p className="mt-3 text-slate-600">
        Puede que haya cambiado de lugar.{' '}
        <Link to="/ayuda" className="nav-link font-semibold">
          Ver todas las guías
        </Link>
      </p>
    </HelpShell>
  )
}
