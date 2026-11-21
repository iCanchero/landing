interface ImportMetaEnv {
  readonly VITE_PLAYERS_API_URL?: string
  /** GA4 measurement id. Unset or empty = analytics off. */
  readonly VITE_GA_MEASUREMENT_ID?: string
  readonly VITE_APP_STORE_URL?: string
  readonly VITE_GOOGLE_PLAY_URL?: string
  /** App Store Connect provider token (pt) for campaign links. */
  readonly VITE_APP_STORE_PROVIDER_TOKEN?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
