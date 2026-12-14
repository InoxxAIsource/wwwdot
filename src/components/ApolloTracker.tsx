'use client'

import { useEffect } from 'react'
import { CONSENT_CHANGE_EVENT, readChoice } from '@/lib/consent'
import { loadApollo, shouldLoadApollo } from '@/lib/apollo'

/* Renders nothing. Starts the Apollo tracker once consent is granted. */
export function ApolloTracker() {
  useEffect(() => {
    const check = () => {
      if (shouldLoadApollo(window.location.hostname, readChoice())) loadApollo()
    }
    check()
    window.addEventListener(CONSENT_CHANGE_EVENT, check)
    return () => window.removeEventListener(CONSENT_CHANGE_EVENT, check)
  }, [])
  return null
}
