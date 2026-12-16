'use client'

import { useEffect } from 'react'
import { CONSENT_CHANGE_EVENT, CONSENT_STORAGE_KEY, readRecord } from '@/lib/consent'
import { apolloStarted, loadApollo, purgeApolloStorage, shouldLoadApollo } from '@/lib/apollo'

/* Renders nothing. Starts the Apollo tracker when consent allows it and, if
   consent is withdrawn while it is running, clears its storage and reloads so
   the page continues without it. */
export function ApolloTracker() {
  useEffect(() => {
    const sync = () => {
      const gpc = (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true
      if (shouldLoadApollo(window.location.hostname, readRecord(), gpc)) {
        loadApollo()
        return
      }
      purgeApolloStorage()
      if (apolloStarted()) window.location.reload()
    }
    /* Consent changed in another tab. */
    const onStorage = (e: StorageEvent) => {
      if (e.key === CONSENT_STORAGE_KEY || e.key === null) sync()
    }
    sync()
    window.addEventListener(CONSENT_CHANGE_EVENT, sync)
    window.addEventListener('storage', onStorage)
    window.addEventListener('pageshow', sync)
    return () => {
      window.removeEventListener(CONSENT_CHANGE_EVENT, sync)
      window.removeEventListener('storage', onStorage)
      window.removeEventListener('pageshow', sync)
    }
  }, [])
  return null
}
