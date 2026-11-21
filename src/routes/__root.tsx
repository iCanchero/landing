import {
  HeadContent,
  Scripts,
  createRootRouteWithContext,
} from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { TanStackDevtools } from '@tanstack/react-devtools'

import TanStackQueryDevtools from '../integrations/tanstack-query/devtools'
import { AnalyticsPageViews, CookieNotice } from '#/components/analytics'
import { gtagBootstrapScript, measurementId } from '#/lib/analytics'

import appCss from '../tailwind.css?url'

import type { QueryClient } from '@tanstack/react-query'

interface MyRouterContext {
  queryClient: QueryClient
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'iCanchero | Reserva canchas deportivas',
      },
      {
        name: 'description',
        content:
          'Encuentra y reserva canchas deportivas en minutos con iCanchero.',
      },
      {
        name: 'theme-color',
        content: '#191B35',
      },
    ],
    links: [
      {
        rel: 'stylesheet',
        href: appCss,
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <HeadContent />
        {measurementId ? (
          <script
            // Runs before hydration; see src/lib/analytics.ts.
            dangerouslySetInnerHTML={{
              __html: gtagBootstrapScript(measurementId),
            }}
          />
        ) : null}
      </head>
      <body>
        {children}
        <AnalyticsPageViews />
        <CookieNotice />
        <TanStackDevtools
          config={{
            position: 'bottom-right',
          }}
          plugins={[
            {
              name: 'Tanstack Router',
              render: <TanStackRouterDevtoolsPanel />,
            },
            TanStackQueryDevtools,
          ]}
        />
        <Scripts />
      </body>
    </html>
  )
}
