/**
 * GA4 through plain gtag.js. This is the only module that talks to Google
 * Analytics. See ANALYTICS.md for the event catalog and privacy rules.
 *
 * Every function is a no-op on the server (prerender) and when
 * VITE_GA_MEASUREMENT_ID is unset, which is the default for `bun run dev`,
 * local builds and any build without the GitHub Actions variable.
 */

const rawMeasurementId = (import.meta.env.VITE_GA_MEASUREMENT_ID ?? '').trim()

/** The GA4 measurement id, or null when analytics is off for this build. */
export const measurementId: string | null = /^G-[A-Z0-9]{4,20}$/.test(
  rawMeasurementId,
)
  ? rawMeasurementId
  : null

export const analyticsEnabled = measurementId !== null

export const CONSENT_STORAGE_KEY = 'icanchero.analytics-consent'
const ATTRIBUTION_STORAGE_KEY = 'icanchero.attribution'

export type ConsentChoice = 'granted' | 'denied'

/**
 * Countries whose law requires opt-in consent before analytics cookies
 * (EEA, United Kingdom, Switzerland). Visitors there start with
 * analytics_storage denied until they accept the notice. Mexico (LFPDPPP)
 * and everywhere else start granted, with a visible notice and an opt-out.
 */
const OPT_IN_REGIONS = [
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR',
  'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK',
  'SI', 'ES', 'SE', 'IS', 'LI', 'NO', 'GB', 'CH',
] // prettier-ignore

/**
 * Inline script placed in <head> of every prerendered page. It runs before
 * hydration so the very first page view keeps its UTM parameters and
 * referrer. It sets Consent Mode v2 defaults (ads always denied), honours a
 * stored opt-out by not loading gtag.js at all, and configures gtag with
 * automatic page views off: AnalyticsPageViews sends exactly one page_view
 * per route instead.
 */
export function gtagBootstrapScript(id: string): string {
  const ads = {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  }
  return [
    'window.dataLayer=window.dataLayer||[];',
    'function gtag(){dataLayer.push(arguments);}',
    `gtag('consent','default',${JSON.stringify({ ...ads, analytics_storage: 'denied', region: OPT_IN_REGIONS })});`,
    `gtag('consent','default',${JSON.stringify({ ...ads, analytics_storage: 'granted' })});`,
    "gtag('set','ads_data_redaction',true);",
    'var c=null;',
    `try{c=localStorage.getItem(${JSON.stringify(CONSENT_STORAGE_KEY)});}catch(e){}`,
    `if(c==='denied'){window[${JSON.stringify(`ga-disable-${id}`)}]=true;}else{`,
    "if(c==='granted'){gtag('consent','update',{analytics_storage:'granted'});}",
    // send_page_view:false inside config alone is ignored by current
    // gtag.js (verified 2026-11-21): it must also be set globally.
    "gtag('set',{send_page_view:false});",
    "gtag('js',new Date());",
    `gtag('config',${JSON.stringify(id)},${JSON.stringify({ send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false })});`,
    "var s=document.createElement('script');s.async=true;",
    `s.src='https://www.googletagmanager.com/gtag/js?id='+${JSON.stringify(encodeURIComponent(id))};`,
    'document.head.appendChild(s);}',
  ].join('')
}

type Gtag = (...args: Array<unknown>) => void

function gtag(): Gtag | null {
  if (!measurementId || typeof window === 'undefined') return null
  const fn = (window as unknown as { gtag?: Gtag }).gtag
  return typeof fn === 'function' ? fn : null
}

function safe(run: () => void) {
  try {
    run()
  } catch {
    // Analytics must never break the page.
  }
}

/** Typed catalog of landing events. Never add personal data here. */
export type AnalyticsEvents = {
  store_click: {
    store: Store
    cta_location: CtaLocation
  }
}

export type Store = 'app_store' | 'google_play'
export type CtaLocation = 'hero' | 'footer'

export function trackEvent<TName extends keyof AnalyticsEvents>(
  name: TName,
  params: AnalyticsEvents[TName],
) {
  safe(() => gtag()?.('event', name, params))
}

let lastPageKey: string | null = null
let lastPageLocation: string | null = null

/**
 * Sends one page_view for the current URL. Repeated calls for the same
 * path and query (re-renders, React Strict Mode, hash changes) are ignored.
 */
export function trackPageView() {
  safe(() => {
    const send = gtag()
    if (!send) return
    const { origin, pathname, search } = window.location
    const key = pathname + search
    if (key === lastPageKey) return
    const pageLocation = origin + key
    send('event', 'page_view', {
      page_location: pageLocation,
      page_title: document.title,
      // The first view keeps gtag's default (document.referrer) so the
      // session source is the external referrer, not the landing itself.
      ...(lastPageLocation ? { page_referrer: lastPageLocation } : {}),
    })
    lastPageKey = key
    lastPageLocation = pageLocation
  })
}

export function readConsent(): ConsentChoice | null {
  try {
    const value = window.localStorage.getItem(CONSENT_STORAGE_KEY)
    return value === 'granted' || value === 'denied' ? value : null
  } catch {
    return null
  }
}

export function setConsent(choice: ConsentChoice) {
  safe(() => window.localStorage.setItem(CONSENT_STORAGE_KEY, choice))
  if (!measurementId || typeof window === 'undefined') return
  const flag = `ga-disable-${measurementId}`
  safe(() => {
    if (choice === 'denied') {
      gtag()?.('consent', 'update', { analytics_storage: 'denied' })
      ;(window as unknown as Record<string, unknown>)[flag] = true
      deleteGaCookies()
    } else {
      // Opt-in after an earlier opt-out: gtag.js was not loaded on this
      // page, so the next page load starts measuring.
      ;(window as unknown as Record<string, unknown>)[flag] = false
      gtag()?.('consent', 'update', { analytics_storage: 'granted' })
    }
  })
}

function deleteGaCookies() {
  const names = document.cookie
    .split(';')
    .map((part) => part.split('=')[0].trim())
    .filter((name) => name === '_ga' || name.startsWith('_ga_'))
  const labels = window.location.hostname.split('.')
  for (const name of names) {
    // gtag sets its cookies on the top-level domain it can write to.
    for (let i = 0; i < labels.length; i++) {
      const domain = labels.slice(i).join('.')
      document.cookie = `${name}=; Max-Age=0; path=/; domain=${domain}`
    }
    document.cookie = `${name}=; Max-Age=0; path=/`
  }
}

/** Campaign data forwarded to store links. No personal data. */
export type Attribution = {
  source: string
  medium: string
  campaign: string
}

export const DEFAULT_ATTRIBUTION: Attribution = {
  source: 'icanchero.com',
  medium: 'landing',
  campaign: 'landing',
}

function clean(value: string | null | undefined): string | null {
  if (!value) return null
  const cleaned = value
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 40)
  return cleaned || null
}

function referrerHost(): string | null {
  try {
    if (!document.referrer) return null
    const host = new URL(document.referrer).hostname.replace(/^www\./, '')
    return host && host !== window.location.hostname.replace(/^www\./, '')
      ? host
      : null
  } catch {
    return null
  }
}

/**
 * Remembers the first-touch campaign of this browser session (utm_source,
 * utm_medium, utm_campaign or an external referrer host) so store links can
 * carry it into the Play install referrer and App Store campaign token.
 * Call it once, as early as possible on the client.
 */
export function captureAttribution() {
  safe(() => {
    const stored = window.sessionStorage.getItem(ATTRIBUTION_STORAGE_KEY)
    if (stored) return
    const params = new URLSearchParams(window.location.search)
    const utmSource = clean(params.get('utm_source'))
    const host = clean(referrerHost())
    const attribution: Attribution = utmSource
      ? {
          source: utmSource,
          medium: clean(params.get('utm_medium')) ?? 'referral',
          campaign: clean(params.get('utm_campaign')) ?? 'landing',
        }
      : host
        ? { source: host, medium: 'referral', campaign: 'landing' }
        : DEFAULT_ATTRIBUTION
    window.sessionStorage.setItem(
      ATTRIBUTION_STORAGE_KEY,
      JSON.stringify(attribution),
    )
  })
}

/**
 * The campaign to forward to the stores. Falls back to the generic landing
 * campaign when nothing was captured or the visitor opted out of analytics.
 */
export function getAttribution(): Attribution {
  try {
    if (readConsent() === 'denied') return DEFAULT_ATTRIBUTION
    const stored = window.sessionStorage.getItem(ATTRIBUTION_STORAGE_KEY)
    if (!stored) return DEFAULT_ATTRIBUTION
    const parsed = JSON.parse(stored) as Partial<Attribution>
    return {
      source: clean(parsed.source) ?? DEFAULT_ATTRIBUTION.source,
      medium: clean(parsed.medium) ?? DEFAULT_ATTRIBUTION.medium,
      campaign: clean(parsed.campaign) ?? DEFAULT_ATTRIBUTION.campaign,
    }
  } catch {
    return DEFAULT_ATTRIBUTION
  }
}

/** Test helper. */
export function resetAnalyticsStateForTests() {
  lastPageKey = null
  lastPageLocation = null
}
