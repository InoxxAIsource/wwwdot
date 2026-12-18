'use client'

import { useState } from 'react'

/* Copies a studio's result into the enquiry form as an editable brief. Nothing is sent anywhere. */
export function UseBrief({ brief, label = 'Add this to the enquiry form' }: { brief: string; label?: string }) {
  const [sent, setSent] = useState(false)
  return (
    <div className="mt-5 flex flex-wrap items-center gap-3">
      <button type="button" data-use onClick={() => { window.dispatchEvent(new CustomEvent('wwwdot:prefill-brief', { detail: brief })); setSent(true) }} className="cursor-pointer rounded-full bg-accent px-5 py-3 text-sm font-semibold text-bg">{label}</button>
      <a href="#enquire" className="text-sm font-semibold underline decoration-accent underline-offset-4">Go to the form</a>
      <p role="status" aria-live="polite" data-sent={sent} className="text-[13px] text-muted">{sent ? 'Added to the form. You can edit it there.' : ''}</p>
    </div>
  )
}
