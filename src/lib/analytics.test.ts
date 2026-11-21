// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const ID = 'G-TEST123456'

async function load(env: Record<string, string> = {}) {
  vi.resetModules()
  for (const [key, value] of Object.entries(env)) vi.stubEnv(key, value)
  return import('./analytics')
}

// Node 22+ shadows jsdom's localStorage with its own (disabled) one.
function memoryStorage(): Storage {
  const data = new Map<string, string>()
  return {
    get length() {
      return data.size
    },
    clear: () => data.clear(),
    getItem: (key) => data.get(key) ?? null,
    key: (index) => [...data.keys()][index] ?? null,
    removeItem: (key) => void data.delete(key),
    setItem: (key, value) => void data.set(key, String(value)),
  }
}

beforeEach(() => {
  vi.stubGlobal('localStorage', memoryStorage())
  sessionStorage.clear()
  window.history.replaceState(null, '', '/')
  delete (window as unknown as { gtag?: unknown }).gtag
})
afterEach(() => {
  vi.unstubAllEnvs()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe('analytics configuration', () => {
  it('is off when the measurement id is unset or invalid', async () => {
    expect((await load({ VITE_GA_MEASUREMENT_ID: '' })).analyticsEnabled).toBe(
      false,
    )
    expect(
      (await load({ VITE_GA_MEASUREMENT_ID: 'UA-123' })).analyticsEnabled,
    ).toBe(false)
    const gtag = vi.fn()
    Object.assign(window, { gtag })
    const analytics = await load({ VITE_GA_MEASUREMENT_ID: '' })
    analytics.trackPageView()
    analytics.trackEvent('store_click', {
      store: 'google_play',
      cta_location: 'hero',
    })
    expect(gtag).not.toHaveBeenCalled()
  })

  it('bootstraps gtag with ads denied, no automatic page view and no signals', async () => {
    const { gtagBootstrapScript } = await load({ VITE_GA_MEASUREMENT_ID: ID })
    const script = gtagBootstrapScript(ID)
    expect(script).toContain('"ad_storage":"denied"')
    expect(script).toContain('"ad_user_data":"denied"')
    expect(script).toContain('"ad_personalization":"denied"')
    expect(script).toContain("gtag('set',{send_page_view:false});")
    expect(script.indexOf("gtag('set',{send_page_view:false})")).toBeLessThan(
      script.indexOf("gtag('config'"),
    )
    expect(script).toContain('"allow_google_signals":false')
    expect(script).toContain('"region":["AT"')
    expect(script).toContain(`gtag/js?id='+"${ID}"`)

    // Executing it with a stored opt-out must not load gtag.js.
    localStorage.setItem('icanchero.analytics-consent', 'denied')
    new Function(script)()
    expect(document.querySelector('script[src*="googletagmanager"]')).toBe(null)
    expect(
      (window as unknown as Record<string, unknown>)[`ga-disable-${ID}`],
    ).toBe(true)
  })
})

describe('page views', () => {
  it('sends one page_view per path and query, keeping UTM parameters', async () => {
    const gtag = vi.fn()
    Object.assign(window, { gtag })
    const { trackPageView } = await load({ VITE_GA_MEASUREMENT_ID: ID })

    window.history.replaceState(null, '', '/?utm_source=instagram#top')
    trackPageView()
    trackPageView()
    window.history.replaceState(null, '', '/?utm_source=instagram#other')
    trackPageView()
    window.history.pushState(null, '', '/privacy')
    trackPageView()

    expect(gtag).toHaveBeenCalledTimes(2)
    expect(gtag.mock.calls[0]).toEqual([
      'event',
      'page_view',
      expect.objectContaining({
        page_location: 'http://localhost:3000/?utm_source=instagram',
      }),
    ])
    expect(gtag.mock.calls[0][2]).not.toHaveProperty('page_referrer')
    expect(gtag.mock.calls[1][2]).toMatchObject({
      page_location: 'http://localhost:3000/privacy',
      page_referrer: 'http://localhost:3000/?utm_source=instagram',
    })
  })
})

describe('consent', () => {
  it('opting out updates consent, disables GA and stops forwarding campaigns', async () => {
    const gtag = vi.fn()
    Object.assign(window, { gtag })
    const analytics = await load({ VITE_GA_MEASUREMENT_ID: ID })
    window.history.replaceState(
      null,
      '',
      '/?utm_source=TikTok&utm_campaign=Lanzamiento 1',
    )
    analytics.captureAttribution()
    expect(analytics.getAttribution()).toEqual({
      source: 'tiktok',
      medium: 'referral',
      campaign: 'lanzamiento_1',
    })

    analytics.setConsent('denied')
    expect(gtag).toHaveBeenCalledWith('consent', 'update', {
      analytics_storage: 'denied',
    })
    expect(analytics.readConsent()).toBe('denied')
    expect(analytics.getAttribution()).toEqual(analytics.DEFAULT_ATTRIBUTION)
  })
})
