// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'

const PLAY = 'https://play.google.com/store/apps/details?id=com.icanchero.app'

afterEach(() => {
  cleanup()
  vi.unstubAllEnvs()
  sessionStorage.clear()
  delete (window as unknown as { gtag?: unknown }).gtag
})

describe('StoreButtons', () => {
  it('tracks store_click and carries the visitor campaign into the Play link', async () => {
    vi.resetModules()
    vi.stubEnv('VITE_GA_MEASUREMENT_ID', 'G-TEST123456')
    vi.stubEnv('VITE_GOOGLE_PLAY_URL', PLAY)
    vi.stubEnv('VITE_APP_STORE_URL', '')
    const gtag = vi.fn()
    Object.assign(window, { gtag })
    window.history.replaceState(
      null,
      '',
      '/?utm_source=facebook&utm_medium=paid',
    )
    const { StoreButtons } = await import('./store-buttons')

    render(<StoreButtons location="hero" />)
    expect(screen.queryByLabelText(/App Store/)).toBe(null)
    const link = screen.getByLabelText<HTMLAnchorElement>(/Google Play/)
    // Prerendered href uses the generic landing campaign.
    expect(link.href).toContain('utm_source%3Dicanchero.com')

    link.addEventListener('click', (event) => event.preventDefault())
    fireEvent.click(link)
    expect(gtag).toHaveBeenCalledWith('event', 'store_click', {
      store: 'google_play',
      cta_location: 'hero',
    })
    const referrer = new URL(link.href).searchParams.get('referrer')!
    expect(referrer).toContain('utm_source=facebook')
    expect(referrer).toContain('utm_medium=paid')
    expect(referrer).toContain('utm_content=hero')
  })

  it('renders nothing without store URLs', async () => {
    vi.resetModules()
    vi.stubEnv('VITE_GOOGLE_PLAY_URL', '')
    vi.stubEnv('VITE_APP_STORE_URL', '')
    const { StoreButtons } = await import('./store-buttons')
    const { container } = render(<StoreButtons location="footer" />)
    expect(container.innerHTML).toBe('')
  })
})
