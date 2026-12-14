/*
  Apollo website tracker. Loaded only on the production hosts and only after a
  visitor has pressed Accept on the consent banner, never before a choice and
  never after Reject. See docs/consent.md.
*/
import { ANALYTICS_HOSTS, type ConsentChoice } from './consent'

export const APOLLO_APP_ID = '6ae06ba612363b001045782e'
const APOLLO_SRC = 'https://assets.apollo.io/micro/website-tracker/tracker.iife.js'

declare global {
  interface Window {
    trackingFunctions?: { onLoad: (options: { appId: string }) => void }
  }
}

export function shouldLoadApollo(hostname: string, choice: ConsentChoice | null) {
  return choice === 'granted' && ANALYTICS_HOSTS.includes(hostname)
}

let started = false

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
