/*
  Apollo website tracker.

  Loaded only on the production hosts, only after a visitor has pressed Accept
  on a banner that names Apollo, and never when the browser sends Global Privacy
  Control. Apollo's script has no stop, opt-out or consent method, so
  withdrawing consent removes what it stored here and reloads the page without
  it. See docs/consent.md, including what that cannot undo.
*/
import { ANALYTICS_HOSTS, APOLLO_CONSENT_VERSION, APOLLO_ENABLED, type ConsentRecord } from './consent'

export const APOLLO_APP_ID = '6ae06ba612363b001045782e'
const APOLLO_SRC = 'https://assets.apollo.io/micro/website-tracker/tracker.iife.js'

/* localStorage keys the tracker was observed to write (script read 2026-12). */
export const APOLLO_STORAGE_KEYS = ['apolloAnonId', `${APOLLO_APP_ID}_eventQueue`, `${APOLLO_APP_ID}_canTrack`, 'liveIntentData']
/* Name prefixes used by LiveIntent, which the tracker loads. Best effort: the
   list is not published, and cookies on LiveIntent's own domain are out of
   this site's reach. */
const LIVEINTENT_PREFIXES = ['_li_', '_lc2_', 'lidids']

declare global {
  interface Window {
    trackingFunctions?: { onLoad: (options: { appId: string }) => void }
  }
}

export function shouldLoadApollo(hostname: string, record: ConsentRecord | null, globalPrivacyControl = false) {
  return APOLLO_ENABLED && !globalPrivacyControl && record?.choice === 'granted' && record.version >= APOLLO_CONSENT_VERSION && ANALYTICS_HOSTS.includes(hostname)
}

let started = false
export const apolloStarted = () => started

/* The snippet Apollo supplies, as a function: same script, same cache-busting
   query, same onLoad call. Safe to call more than once. */
export function loadApollo() {
  if (started) return
  started = true
  const script = document.createElement('script')
  script.src = `${APOLLO_SRC}?nocache=${Math.random().toString(36).substring(7)}`
  script.async = true
  script.defer = true
  script.onload = () => window.trackingFunctions?.onLoad({ appId: APOLLO_APP_ID })
  document.head.appendChild(script)
}

const isLiveIntent = (name: string) => LIVEINTENT_PREFIXES.some((p) => name.startsWith(p))

export function purgeApolloStorage() {
  try {
    const keys = Object.keys(window.localStorage)
    keys.filter((k) => APOLLO_STORAGE_KEYS.includes(k) || isLiveIntent(k)).forEach((k) => window.localStorage.removeItem(k))
  } catch {
    /* Storage blocked: the tracker could not have written to it either. */
  }
  const labels = window.location.hostname.split('.')
  const domains = ['']
  for (let i = 0; i < labels.length - 1; i++) domains.push(labels.slice(i).join('.'), `.${labels.slice(i).join('.')}`)
  for (const name of document.cookie.split(';').map((p) => p.split('=')[0].trim()).filter(isLiveIntent)) {
    for (const domain of domains) document.cookie = `${name}=; Max-Age=0; path=/${domain ? `; domain=${domain}` : ''}`
  }
}
