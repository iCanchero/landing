import { createFileRoute, Link } from '@tanstack/react-router'
import { HelpShell, helpHead } from '#/components/help/help-shell'
import { helpArticles, helpAudiences } from '#/lib/help'
import type { HelpAudience } from '#/lib/help'

export const Route = createFileRoute('/ayuda/')({
  head: () =>
    helpHead({
      title: 'Centro de ayuda | iCanchero',
      description:
        'Guías para clubes y jugadores de iCanchero: torneos, reservas, pagos y más.',
      path: '/ayuda/',
    }),
  component: HelpIndex,
})

function HelpIndex() {
  const audiences = (Object.keys(helpAudiences) as HelpAudience[]).filter(
    (audience) => helpArticles.some((a) => a.audience === audience),
  )
  return (
    <HelpShell>
      <div className="flex max-w-3xl flex-col gap-3">
        <p className="island-kicker">Ayuda</p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
          Centro de ayuda
        </h1>
        <p className="text-lg text-slate-600">
          Guías paso a paso para sacarle provecho a iCanchero.
        </p>
      </div>

      {audiences.map((audience) => (
        <section key={audience} className="mt-10 flex flex-col gap-4">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">
              {helpAudiences[audience].title}
            </h2>
            <p className="text-slate-600">
              {helpAudiences[audience].description}
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {helpArticles
              .filter((article) => article.audience === audience)
              .map((article) => (
                <Link
                  key={article.slug}
                  to="/ayuda/$slug"
                  params={{ slug: article.slug }}
                  className="island-shell feature-card group flex flex-col gap-2 rounded-2xl p-5 no-underline"
                >
                  <span className="text-lg font-semibold text-slate-900">
                    {article.title}
                  </span>
                  <span className="text-slate-600">{article.description}</span>
                  <span className="text-sm font-semibold text-[var(--lagoon-deep)] group-hover:underline">
                    Ver guía →
                  </span>
                </Link>
              ))}
          </div>
        </section>
      ))}
    </HelpShell>
  )
}
