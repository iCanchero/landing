import type { Attribution, CtaLocation, Store } from '#/lib/analytics'

/**
 * Store listing URLs. A button only renders when its URL is configured, so
 * the landing can ship before the listings are public.
 */
export const storeUrls: Record<Store, string | null> = {
  app_store: validUrl(import.meta.env.VITE_APP_STORE_URL, 'apps.apple.com'),
  google_play: validUrl(
    import.meta.env.VITE_GOOGLE_PLAY_URL,
    'play.google.com',
  ),
}

/**
 * App Store Connect provider token (`pt`). Without it Apple ignores the
 * campaign token, so `ct`/`pt` are only added when it is configured.
 */
const appStoreProviderToken = (() => {
  const value = (import.meta.env.VITE_APP_STORE_PROVIDER_TOKEN ?? '').trim()
  return /^\d{1,20}$/.test(value) ? value : null
})()

function validUrl(value: string | undefined, host: string): string | null {
  try {
    if (!value) return null
    const url = new URL(value)
    return url.protocol === 'https:' && url.hostname === host
      ? url.toString()
      : null
  } catch {
    return null
  }
}

/**
 * Adds campaign parameters to a store URL:
 * - Google Play: `referrer` with utm_* (read by the Play Install Referrer
 *   API, so Firebase attributes `first_open` to the campaign).
 * - App Store: `pt` + `ct` (App Store Connect → App Analytics → Campaigns),
 *   only when the provider token is known.
 */
export function buildStoreUrl(
  store: Store,
  base: string,
  location: CtaLocation,
  attribution: Attribution,
): string {
  const url = new URL(base)
  if (store === 'google_play') {
    const referrer = new URLSearchParams({
      utm_source: attribution.source,
      utm_medium: attribution.medium,
      utm_campaign: attribution.campaign,
      utm_content: location,
    })
    url.searchParams.set('referrer', referrer.toString())
  } else if (appStoreProviderToken) {
    url.searchParams.set('pt', appStoreProviderToken)
    // Apple limits campaign tokens to 40 characters.
    url.searchParams.set('ct', `${attribution.source}-${location}`.slice(0, 40))
  }
  return url.toString()
}

export const hasStoreLinks = Object.values(storeUrls).some(Boolean)
