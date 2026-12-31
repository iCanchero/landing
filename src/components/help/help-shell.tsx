import { Link } from '@tanstack/react-router'
import { SiteFooter } from '#/components/site-footer'
import { siteUrl } from '#/lib/help'

/** <head> tags for a help page: title, description, canonical and sharing. */
export function helpHead({
  title,
  description,
  path,
  type = 'website',
}: {
  title: string
  description: string
  /** With a trailing slash: GitHub Pages redirects /ayuda/x to /ayuda/x/. */
  path: string
  type?: 'website' | 'article'
}) {
  const url = `${siteUrl}${path}`
  return {
    meta: [
      { title },
      { name: 'description', content: description },
      { property: 'og:type', content: type },
      { property: 'og:site_name', content: 'iCanchero' },
      { property: 'og:locale', content: 'es_MX' },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: url },
      {
        property: 'og:image',
        content: `${siteUrl}/assets/images/landing-hero.jpg`,
      },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    links: [{ rel: 'canonical', href: url }],
  }
}

export function HelpShell({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen">
      <header className="border-b border-black/5 bg-white/70 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-4 md:px-6">
          <Link to="/" className="inline-flex">
            <img
              src="/assets/logos/logo-dark-horizontal.svg"
              alt="iCanchero"
              className="h-9 md:h-10"
            />
          </Link>
          <Link
            to="/ayuda"
            className="nav-link text-sm font-semibold"
            activeOptions={{ exact: true }}
            activeProps={{ className: 'is-active' }}
          >
            Centro de ayuda
          </Link>
        </div>
      </header>
      <div className="mx-auto w-full max-w-6xl px-4 py-8 md:px-6 md:py-12">
        {children}
      </div>
      <SiteFooter />
    </main>
  )
}
