'use client'

import { CONSENT_OPEN_EVENT } from '@/lib/consent'

/* Reopens the consent banner so a choice can be changed or withdrawn. */
export function CookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(CONSENT_OPEN_EVENT))}
      className="w-fit cursor-pointer text-left text-muted transition-colors hover:text-ink"
    >
      Cookie settings
    </button>
  )
}
