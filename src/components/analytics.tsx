import { useEffect, useState } from 'react'
import { Link, useRouterState } from '@tanstack/react-router'
import {
  analyticsEnabled,
  captureAttribution,
  readConsent,
  setConsent,
  trackPageView,
} from '#/lib/analytics'

/**
 * Sends one page_view per resolved route (path + query). gtag's own
 * automatic and history-based page views are off, so this is the only
 * source of page_view events.
 */
export function AnalyticsPageViews() {
  const pageKey = useRouterState({
    select: (state) =>
      state.resolvedLocation
        ? state.resolvedLocation.pathname + state.resolvedLocation.searchStr
        : null,
  })
  useEffect(() => {
    captureAttribution()
  }, [])
  useEffect(() => {
    if (pageKey !== null) trackPageView()
  }, [pageKey])
  return null
}

const OPEN_EVENT = 'icanchero:cookie-preferences'

export function openCookiePreferences() {
  window.dispatchEvent(new Event(OPEN_EVENT))
}

/**
 * Non-blocking cookie notice required by the LFPDPPP guidelines when a site
 * uses cookies: it says analytics cookies are used and how to turn them
 * off. It renders only when analytics is enabled for this build, and only
 * after hydration (the choice lives in localStorage).
 */
export function CookieNotice() {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (!analyticsEnabled) return
    if (readConsent() === null) setOpen(true)
    const reopen = () => setOpen(true)
    window.addEventListener(OPEN_EVENT, reopen)
    return () => window.removeEventListener(OPEN_EVENT, reopen)
  }, [])
  if (!open) return null

  const choose = (choice: 'granted' | 'denied') => {
    setConsent(choice)
    setOpen(false)
  }
  return (
    <div
      role="region"
      aria-label="Aviso de cookies"
      className="fixed inset-x-0 bottom-0 z-50 p-3 md:p-4"
    >
      <div className="mx-auto flex max-w-3xl flex-col gap-3 rounded-2xl border border-black/10 bg-white/95 p-4 text-sm text-slate-800 shadow-lg backdrop-blur md:flex-row md:items-center">
        <p className="flex-1">
          Usamos cookies de Google Analytics para contar visitas y saber cómo
          nos conociste. No usamos cookies de publicidad. Más información en
          nuestro{' '}
          <Link to="/privacy" className="font-semibold underline">
            aviso de privacidad
          </Link>
          .
        </p>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            className="rounded-full border border-slate-300 px-4 py-2 font-semibold"
            onClick={() => choose('denied')}
          >
            Rechazar
          </button>
          <button
            type="button"
            className="rounded-full bg-[#191B35] px-4 py-2 font-semibold text-white"
            onClick={() => choose('granted')}
          >
            Aceptar
          </button>
        </div>
      </div>
    </div>
  )
}

/** Footer link to change the cookie choice later. */
export function CookiePreferencesLink({ className }: { className?: string }) {
  if (!analyticsEnabled) return null
  return (
    <button type="button" className={className} onClick={openCookiePreferences}>
      Preferencias de cookies
    </button>
  )
}
