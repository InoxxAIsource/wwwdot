'use client'

import { useEffect, useRef, useState } from 'react'
import { APOLLO_ENABLED, CONSENT_VERSION, CONSENT_OPEN_EVENT, applyChoice, readChoice, readRecord, type ConsentChoice } from '@/lib/consent'
import { apolloStarted } from '@/lib/apollo'

/* Accept and Reject share one style, so neither is favoured. */
const buttonCls =
  'cursor-pointer rounded-full border border-accent px-5 py-2 text-sm font-semibold text-accent sm:py-3 transition-[transform,background-color,color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:bg-accent hover:text-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent active:translate-y-0'

/* Matches the CSS exit animation (.consent-panel in globals.css). */
const EXIT_MS = 250

/*
  Entrance and exit are plain CSS keyframes rather than an animation library, so
  pages that do not otherwise need one (the paid landing page) do not download it.
*/
export function ConsentBanner() {
  const [open, setOpen] = useState(false)
  const [closing, setClosing] = useState(false)
  const [current, setCurrent] = useState<ConsentChoice | null>(null)
  const panel = useRef<HTMLElement>(null)
  /* Counts requests to reopen, so focus moves only when the visitor asked. */
  const [reopenCount, setReopenCount] = useState(0)

  /* Decided after mount: the server cannot know the saved choice. */
  useEffect(() => {
    const saved = readChoice()
    setCurrent(saved)
    /* Ask again where an Accept predates the current wording. */
    if (!saved || (saved === 'granted' && (readRecord()?.version ?? 1) < CONSENT_VERSION)) setOpen(true)

    const reopen = () => {
      setCurrent(readChoice())
      setClosing(false)
      setOpen(true)
      setReopenCount((n) => n + 1)
    }
    window.addEventListener(CONSENT_OPEN_EVENT, reopen)
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, reopen)
  }, [])

  useEffect(() => {
    if (reopenCount) panel.current?.focus()
  }, [reopenCount])

  /* While open, reserve the banner's height at the end of the page. */
  useEffect(() => {
    const el = panel.current
    if (!open || !el) return
    const root = document.documentElement
    const reserve = () => root.style.setProperty('--consent-space', `${el.offsetHeight + 24}px`)
    reserve()
    /* Lets floating controls step aside while the banner is open. */
    root.dataset.consentOpen = 'true'
    const observer = new ResizeObserver(reserve)
    observer.observe(el)
    return () => {
      observer.disconnect()
      root.style.removeProperty('--consent-space')
      delete root.dataset.consentOpen
    }
  }, [open])

  const dismiss = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      setOpen(false)
      return
    }
    setClosing(true)
    window.setTimeout(() => {
      setOpen(false)
      setClosing(false)
    }, EXIT_MS)
  }

  const choose = (choice: ConsentChoice) => {
    applyChoice(choice)
    setCurrent(choice)
    dismiss()
  }

  if (!open) return null

  return (
    <section
      ref={panel}
      tabIndex={-1}
      aria-labelledby="consent-title"
      data-closing={closing ? 'true' : undefined}
      onKeyDown={(e) => {
        /* Escape dismisses only when a choice already exists. */
        if (e.key === 'Escape' && current) dismiss()
      }}
      className="consent-panel fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-[60] rounded-2xl border border-line bg-raised/95 p-3 shadow-[0_20px_60px_hsl(20_10%_2%/0.6)] outline-none backdrop-blur-md sm:inset-x-auto sm:bottom-6 sm:right-6 sm:max-w-[420px] sm:p-6 [@media(max-height:500px)]:left-auto [@media(max-height:500px)]:right-3 [@media(max-height:500px)]:bottom-3 [@media(max-height:500px)]:max-w-[260px] [@media(max-height:500px)]:p-3"
    >
      <p
        id="consent-title"
        className="sr-only items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-accent sm:not-sr-only sm:flex"
      >
        <span aria-hidden="true" className="h-px w-7 bg-accent" />
        Cookies
      </p>
      <p className="text-xs leading-snug text-muted sm:mt-3 sm:text-sm sm:leading-relaxed">
        {APOLLO_ENABLED
          ? 'Google Analytics measures visits and enquiries. If you accept, Apollo also identifies visiting companies and may match hashed email identifiers.'
          : 'Google Analytics measures visits and enquiries. Choose whether it may use cookies.'}{' '}
        <a href="/privacy" className="text-ink underline underline-offset-2 hover:text-accent">
          Privacy policy
        </a>
      </p>
      {current && (
        <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
          Current choice: {current === 'granted' ? 'accepted' : 'rejected'}
        </p>
      )}
      {current === 'granted' && apolloStarted() && (
        <p className="mt-2 text-xs leading-snug text-muted">Rejecting reloads this page to stop Apollo, which clears anything typed into a form.</p>
      )}
      <div className="mt-2 grid grid-cols-2 gap-2 sm:mt-4 sm:gap-3">
        <button type="button" className={buttonCls} onClick={() => choose('denied')}>
          Reject
        </button>
        <button type="button" className={buttonCls} onClick={() => choose('granted')}>
          Accept
        </button>
      </div>
    </section>
  )
}
