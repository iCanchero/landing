import { afterEach, describe, expect, it, vi } from 'vitest'

const PLAY = 'https://play.google.com/store/apps/details?id=com.icanchero.app'
const APPLE = 'https://apps.apple.com/mx/app/icanchero/id123'
const attribution = {
  source: 'instagram',
  medium: 'social',
  campaign: 'launch',
}

async function load(env: Record<string, string>) {
  vi.resetModules()
  for (const [key, value] of Object.entries(env)) vi.stubEnv(key, value)
  return import('./store-links')
}

afterEach(() => vi.unstubAllEnvs())

describe('store links', () => {
  it('hides stores whose URL is unset or not an official store URL', async () => {
    const links = await load({
      VITE_GOOGLE_PLAY_URL: '',
      VITE_APP_STORE_URL: 'https://example.com/app',
    })
    expect(links.storeUrls).toEqual({ app_store: null, google_play: null })
    expect(links.hasStoreLinks).toBe(false)
  })

  it('adds a Play install referrer with the campaign and CTA location', async () => {
    const { buildStoreUrl } = await load({ VITE_GOOGLE_PLAY_URL: PLAY })
    const url = new URL(buildStoreUrl('google_play', PLAY, 'hero', attribution))
    expect(url.searchParams.get('id')).toBe('com.icanchero.app')
    expect(
      Object.fromEntries(
        new URLSearchParams(url.searchParams.get('referrer')!),
      ),
    ).toEqual({
      utm_source: 'instagram',
      utm_medium: 'social',
      utm_campaign: 'launch',
      utm_content: 'hero',
    })
  })

  it('adds App Store ct/pt only when the provider token is known', async () => {
    let links = await load({ VITE_APP_STORE_URL: APPLE })
    expect(links.buildStoreUrl('app_store', APPLE, 'footer', attribution)).toBe(
      APPLE,
    )
    links = await load({
      VITE_APP_STORE_URL: APPLE,
      VITE_APP_STORE_PROVIDER_TOKEN: '118000000',
    })
    const url = new URL(
      links.buildStoreUrl('app_store', APPLE, 'footer', attribution),
    )
    expect(url.searchParams.get('pt')).toBe('118000000')
    expect(url.searchParams.get('ct')).toBe('instagram-footer')
  })
})
