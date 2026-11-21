import type { MouseEvent, SyntheticEvent } from 'react'
import {
  DEFAULT_ATTRIBUTION,
  captureAttribution,
  getAttribution,
  trackEvent,
} from '#/lib/analytics'
import type { CtaLocation, Store } from '#/lib/analytics'
import { buildStoreUrl, storeUrls } from '#/lib/store-links'
import { cn } from '#/lib/utils'

const badges: Record<
  Store,
  {
    label: string
    src: string
    width: number
    height: number
    className: string
  }
> = {
  app_store: {
    label: 'Descargar iCanchero en App Store',
    src: '/assets/badges/app-store-es-mx.svg',
    width: 120,
    height: 40,
    className: 'h-11 w-auto',
  },
  google_play: {
    label: 'Descargar iCanchero en Google Play',
    src: '/assets/badges/google-play-es.png',
    width: 646,
    height: 250,
    // The Play badge image includes transparent padding.
    className: 'h-[66px] w-auto -my-[11px]',
  },
}

/**
 * App Store / Google Play badges. Renders nothing when no store URL is
 * configured. Each click sends `store_click` and the link carries the
 * visitor's campaign into the store (see store-links.ts).
 */
export function StoreButtons({
  location,
  className,
}: {
  location: CtaLocation
  className?: string
}) {
  const stores = (Object.keys(storeUrls) as Array<Store>).filter(
    (store) => storeUrls[store],
  )
  if (stores.length === 0) return null

  return (
    <div
      className={cn('flex flex-wrap items-center gap-3', className)}
      aria-label="Descarga la app de iCanchero"
      role="group"
    >
      {stores.map((store) => {
        const base = storeUrls[store] as string
        const badge = badges[store]
        // The prerendered href uses the generic landing campaign; it is
        // replaced with the visitor's campaign right before navigation.
        const refreshHref = (event: SyntheticEvent<HTMLAnchorElement>) => {
          captureAttribution()
          event.currentTarget.href = buildStoreUrl(
            store,
            base,
            location,
            getAttribution(),
          )
        }
        const onActivate = (event: MouseEvent<HTMLAnchorElement>) => {
          if (event.type === 'auxclick' && event.button !== 1) return
          refreshHref(event)
          trackEvent('store_click', { store, cta_location: location })
        }
        return (
          <a
            key={store}
            href={buildStoreUrl(store, base, location, DEFAULT_ATTRIBUTION)}
            aria-label={badge.label}
            data-store={store}
            className="focus-visible:ring-ring rounded-md transition-opacity outline-none hover:opacity-80 focus-visible:ring-2 focus-visible:ring-offset-2"
            target="_blank"
            rel="noopener"
            onPointerDown={refreshHref}
            onFocus={refreshHref}
            onClick={onActivate}
            onAuxClick={onActivate}
          >
            <img
              src={badge.src}
              alt=""
              aria-hidden="true"
              width={badge.width}
              height={badge.height}
              className={badge.className}
            />
          </a>
        )
      })}
    </div>
  )
}
