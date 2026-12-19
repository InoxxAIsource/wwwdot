/*
  Google Consent Mode v2, "advanced" implementation. Behaviour is described in
  docs/consent.md; keep the two in step.
*/
import { gtag } from './gtag'

export type ConsentChoice = 'granted' | 'denied'

export const CONSENT_STORAGE_KEY = 'wwwdot-consent'
export const CONSENT_OPEN_EVENT = 'wwwdot:consent-open'
export const CONSENT_CHANGE_EVENT = 'wwwdot:consent-change'

/* A saved choice is asked for again after this long. */
export const CONSENT_MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000

/* EU member states, then Iceland, Liechtenstein, Norway, the UK, Switzerland:
   consent defaults to denied here and to granted elsewhere. */
export const DENY_BY_DEFAULT_REGIONS = [
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE',
  'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE',
  'IS', 'LI', 'NO', 'GB', 'CH',
]

/* The Google tag itself is only loaded on these hosts, so Preview and local
   builds never send anything to the production property. */
export const ANALYTICS_HOSTS = ['www.wwwdot.dev', 'wwwdot.dev']

/* Google Analytics and Google Ads first-party cookie name prefixes. */
const GOOGLE_COOKIE_RE = /^(_ga|_gid|_gat|_gcl_)/

export function consentSignals(value: ConsentChoice) {
  return {
    ad_storage: value,
    ad_user_data: value,
    ad_personalization: value,
    analytics_storage: value,
  }
}

/* Master switch. While false the Apollo script is never loaded, and neither the
   banner nor the privacy page offers it. Turning it on needs the owner's
   approval and legal review. */
export const APOLLO_ENABLED: boolean = false

/* Version of the banner wording a choice was made against. 1 names Google
   Analytics only; 2 also names Apollo. An Accept recorded against 1 does not
   cover Apollo, so the banner is shown again if Apollo is ever enabled. */
export const APOLLO_CONSENT_VERSION = 2
export const CONSENT_VERSION = APOLLO_ENABLED ? APOLLO_CONSENT_VERSION : 1

export type ConsentRecord = { choice: ConsentChoice; version: number }

export function readRecord(): ConsentRecord | null {
  try {
    const saved = JSON.parse(window.localStorage.getItem(CONSENT_STORAGE_KEY) || 'null')
    if (!saved || (saved.choice !== 'granted' && saved.choice !== 'denied')) return null
    if (!(Date.now() - saved.savedAt < CONSENT_MAX_AGE_MS)) return null
    return { choice: saved.choice, version: typeof saved.version === 'number' ? saved.version : 1 }
  } catch {
    return null
  }
}

export function readChoice(): ConsentChoice | null {
  return readRecord()?.choice ?? null
}

export function removeGoogleCookies() {
  const names = document.cookie
    .split(';')
    .map((part) => part.split('=')[0].trim())
    .filter((name) => GOOGLE_COOKIE_RE.test(name))

  /* A cookie is only removed when the domain matches the one it was set on, so
     try the host-only form and every parent domain. */
  const labels = window.location.hostname.split('.')
  const domains = ['']
  for (let i = 0; i < labels.length - 1; i++) {
    const domain = labels.slice(i).join('.')
    domains.push(domain, `.${domain}`)
  }

  for (const name of names) {
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${domain ? `; domain=${domain}` : ''}`
    }
  }
}

export function applyChoice(choice: ConsentChoice) {
  try {
    window.localStorage.setItem(
      CONSENT_STORAGE_KEY,
      JSON.stringify({ choice, savedAt: Date.now(), version: CONSENT_VERSION }),
    )
  } catch {
    /* Storage blocked: the choice still applies to this page view. */
  }
  gtag('consent', 'update', consentSignals(choice))
  if (choice === 'denied') removeGoogleCookies()
  window.dispatchEvent(new Event(CONSENT_CHANGE_EVENT))
}

/*
  The inline start-up script. Order matters: defaults, then a saved choice, then
  config, then the tag.
*/
export function analyticsBootstrap(measurementId: string) {
  return `
(function () {
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  var gtag = window.gtag;
  var denied = ${JSON.stringify(consentSignals('denied'))};
  var granted = ${JSON.stringify(consentSignals('granted'))};
  var regional = Object.assign({ region: ${JSON.stringify(DENY_BY_DEFAULT_REGIONS)} }, denied);
  gtag('consent', 'default', regional);
  gtag('consent', 'default', granted);
  gtag('set', 'ads_data_redaction', true);
  try {
    var saved = JSON.parse(window.localStorage.getItem('${CONSENT_STORAGE_KEY}') || 'null');
    if (saved && Date.now() - saved.savedAt < ${CONSENT_MAX_AGE_MS}) {
      if (saved.choice === 'granted') gtag('consent', 'update', granted);
      if (saved.choice === 'denied') gtag('consent', 'update', denied);
    }
  } catch (e) {}
  gtag('js', new Date());
  gtag('config', '${measurementId}');
  if (${JSON.stringify(ANALYTICS_HOSTS)}.indexOf(window.location.hostname) !== -1) {
    var tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=${measurementId}';
    document.head.appendChild(tag);
  }
})();
`
}
