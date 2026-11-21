# Landing analytics (GA4)

The landing reports to the same GA4 properties as the app, so app installs
and landing visits can be compared side by side. It follows the app's
conventions in `../app/ANALYTICS.md`: snake_case event names, typed events,
no personal data.

**Go-live rule:** keep `VITE_GA_MEASUREMENT_ID` unset in GitHub Actions until
the aviso de privacidad published at `/privacy` includes the cookies and
analytics section (draft: `../PRIVACY-LANDING-COOKIES-DRAFT.md`).

## Configuration

| Variable                        | Where                                  | Effect                                                        |
| ------------------------------- | -------------------------------------- | ------------------------------------------------------------- |
| `VITE_GA_MEASUREMENT_ID`        | GitHub Actions repository **variable** | GA4 measurement id. Unset or empty = analytics fully off.     |
| `VITE_GOOGLE_PLAY_URL`          | `.env.production` / `.env.development` | Shows the Google Play badge. Must be a `play.google.com` URL. |
| `VITE_APP_STORE_URL`            | `.env.production`                      | Shows the App Store badge. Must be an `apps.apple.com` URL.   |
| `VITE_APP_STORE_PROVIDER_TOKEN` | `.env.production`                      | Adds App Store `pt`/`ct` campaign parameters.                 |

All of them are public and compiled into the client bundle. With no store URL
the hero keeps the "Próximamente en México" badge.

| Environment                 | Measurement id                             | Data stream                            |
| --------------------------- | ------------------------------------------ | -------------------------------------- |
| Production (GitHub Pages)   | `G-V0D0SEBDJC` (Actions variable)          | Property 472050587 → iCanchero Web     |
| `bun run dev`, local builds | none (off)                                 | –                                      |
| Testing locally (opt-in)    | `G-84LTY5FWL3` in `.env.development.local` | Property 565356531 → iCanchero Web Dev |

The landing (`icanchero.com`) shares the **iCanchero Web** stream with the
web app (`app.icanchero.com`, Firebase web app `1:248363477576:web:4f15…`).
Both are one public site on one cookie domain, so a visit that moves from the
landing to the web app stays in one session; filter by **Hostname** to split
them. The Console has its own stream (`G-E8CBRL275T`) and should stay
separate.

## How it works

- `src/lib/analytics.ts` is the only module that talks to GA. Everything is a
  no-op on the server, during prerender and without a measurement id, and
  never throws.
- An inline script in `<head>` (in every prerendered page and `404.html`)
  sets the Consent Mode v2 defaults, then loads `gtag.js`. It runs before
  hydration, so the first page view keeps its UTM parameters and referrer.
- **Page views:** `AnalyticsPageViews` (in `__root.tsx`) sends one
  `page_view` per resolved route (path + query; hash changes are ignored).
  `gtag.js` automatic page views are off. `send_page_view: false` inside
  `config` alone is ignored by current `gtag.js`, so the script also calls
  `gtag('set', {send_page_view: false})` before `config`. Enhanced
  measurement's "page changes based on browser history events" is off on
  both web streams. Later views set `page_referrer` to the previous landing
  URL. The first keeps `document.referrer`, so the session source is the
  external site.
- **Plain gtag.js, not the Firebase JS SDK:** the landing needs only page
  views and one event. gtag.js is the library the Firebase SDK loads anyway;
  the SDK would add Firebase app config and more bundle weight for nothing.
- No Google Signals (`allow_google_signals: false`, also disabled on both
  properties), no ad personalization, `ads_data_redaction: true`. Email
  redaction is on for the stream.

## Consent (Mexico, LFPDPPP)

Recommendation: **`analytics_storage` granted by default for Mexico and the
rest of the world, with a visible cookie notice and a working opt-out.**
`ad_storage`, `ad_user_data` and `ad_personalization` are always denied.
Visitors from the EEA, UK and Switzerland start with `analytics_storage`
denied until they choose "Aceptar".

Why: the LFPDPPP uses an opt-out (tacit consent) model for non-sensitive
data. Tacit consent is valid when the privacy notice was made available
and the person did not object. Its guidelines on cookies and web beacons
require a notice "en un lugar visible" when they are used. The notice must
say that they collect data and explain how to turn them off. They do not
require prior opt-in. Analytics cookies collect only an online identifier,
pseudonymous browsing data and the approximate location Google derives from
the IP. None of that is sensitive data.

So a cookie notice **is** needed, but it is an informational bar, not an
opt-in wall:

- `CookieNotice` shows a bar until the visitor picks "Aceptar" or
  "Rechazar". The choice is stored in `localStorage`
  (`icanchero.analytics-consent`).
- "Rechazar" sets `analytics_storage` to denied, sets
  `ga-disable-<id>`, and deletes the `_ga` cookies. On later visits
  `gtag.js` is not loaded at all. Store links then carry only the generic
  landing campaign.
- The footer link "Preferencias de cookies" reopens the bar. It appears only
  when analytics is on.

This is a product/legal recommendation, not legal advice. Have it reviewed
along with the privacy notice update.

## Event catalog

| Event         | When                                 | Params                                                                      |
| ------------- | ------------------------------------ | --------------------------------------------------------------------------- |
| `page_view`   | route resolved (once per path+query) | `page_location`, `page_title`, `page_referrer` (SPA navigation)             |
| `store_click` | App Store / Google Play badge click  | `store` (`app_store` \| `google_play`), `cta_location` (`hero` \| `footer`) |

Enhanced measurement also adds `scroll`, `click` (outbound links, including
the store links) and `file_download`. Site search, video and form
interactions are off.

`store_click` is a key event in both properties. `store` and `cta_location`
are registered event-scoped custom dimensions in both properties.

To add an event, declare it in `AnalyticsEvents` in `src/lib/analytics.ts`,
register custom parameters in both GA properties (and in
`../app/scripts/setup-analytics.py`), and add a row above. Never send personal
data: no emails, phone numbers, names, free text or ids.

## Campaign attribution into the stores

On the first page of a browser session, `captureAttribution()` stores
`utm_source`, `utm_medium` and `utm_campaign` in `sessionStorage`. Values are
lowercased, limited to `[a-z0-9._-]` and 40 characters. Without UTMs it
stores the external referrer host with medium `referral`. With neither, it
uses `icanchero.com / landing / landing`. Store links are rewritten with it
right before navigation:

- **Google Play:** `&referrer=utm_source=…&utm_medium=…&utm_campaign=…&utm_content=<cta_location>`.
  Firebase reads it through the Play Install Referrer API, so the app's
  `first_open` is attributed to the campaign in GA (Acquisition → First user
  source / campaign).
- **App Store:** Apple only honours `ct` (campaign token) together with `pt`
  (provider token). **The provider token is not known yet.** Find it in App
  Store Connect → Apps → App Analytics → Acquisition → Campaigns →
  "Generate a campaign link" (the `pt=` value). Then set
  `VITE_APP_STORE_PROVIDER_TOKEN`. The landing sends `ct=<source>-<cta_location>`.
  These numbers appear only in App Store Connect; iOS gives Firebase no
  install referrer.

Campaign links to the landing should always carry UTMs, e.g.
`https://icanchero.com/?utm_source=instagram&utm_medium=social&utm_campaign=lanzamiento`.

## Verify

1. Local, against the dev property: put `VITE_GA_MEASUREMENT_ID=G-84LTY5FWL3`
   in `.env.development.local` and run `bun run dev`. Open
   `http://localhost:3000/?utm_source=test&utm_medium=manual`.
2. In DevTools → Network, filter `collect?`: one `en=page_view` per
   navigation, `en=store_click` with `ep.store` / `ep.cta_location` on a badge
   click, and `gcs=G101` (ads denied, analytics granted). To see the hits in
   GA **DebugView** (Admin → DebugView), open the site through Tag Assistant
   (tagassistant.google.com), which flags them as debug traffic.
3. GA → property → Reports → **Realtime**: page views and `store_click`
   under "Event count by Event name"; "First user source" shows `test`.
4. Production after deploy: GA property 472050587 → Realtime, filtered by
   stream **iCanchero Web** / hostname `icanchero.com`.

Custom dimensions take up to 24–48 hours to appear in standard reports.
