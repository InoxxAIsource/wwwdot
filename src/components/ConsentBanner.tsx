'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { EASE, DUR } from '@/lib/motion'
import { CONSENT_OPEN_EVENT, applyChoice, readChoice, type ConsentChoice } from '@/lib/consent'

/* Accept and Reject share one style, so neither is favoured. */
const buttonCls =
  'cursor-pointer rounded-full border border-accent px-5 py-2.5 text-sm font-semibold text-accent sm:py-3 transition-[transform,background-color,color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:bg-accent hover:text-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent active:translate-y-0'

export function ConsentBanner() {
  const reduce = useReducedMotion()
  const [open, setOpen] = useState(false)
  const [current, setCurrent] = useState<ConsentChoice | null>(null)
  const panel = useRef<HTMLElement>(null)
  /* Counts requests to reopen, so focus moves only when the visitor asked. */
  const [reopenCount, setReopenCount] = useState(0)

  /* Decided after mount: the server cannot know the saved choice. */
  useEffect(() => {
    const saved = readChoice()
    setCurrent(saved)
    if (!saved) setOpen(true)

    const reopen = () => {
      setCurrent(readChoice())
      setOpen(true)
      setReopenCount((n) => n + 1)
    }
    window.addEventListener(CONSENT_OPEN_EVENT, reopen)
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, reopen)
  }, [])

  useEffect(() => {
    if (reopenCount) panel.current?.focus()
  }, [reopenCount])

  const choose = (choice: ConsentChoice) => {
    applyChoice(choice)
    setCurrent(choice)
    setOpen(false)
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.section
          ref={panel}
          tabIndex={-1}
          aria-labelledby="consent-title"
          onKeyDown={(e) => {
            /* Escape dismisses only when a choice already exists. */
            if (e.key === 'Escape' && current) setOpen(false)
          }}
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: DUR.base, ease: EASE }}
          className="fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-[60] rounded-2xl border border-line bg-raised/95 p-4 shadow-[0_20px_60px_hsl(20_10%_2%/0.6)] outline-none backdrop-blur-md sm:inset-x-auto sm:bottom-6 sm:left-6 sm:max-w-[420px] sm:p-6"
        >
          <p
            id="consent-title"
            className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-accent"
          >
            <span aria-hidden="true" className="h-px w-7 bg-accent" />
            Cookies
          </p>
          <p className="mt-2 text-[13px] leading-snug text-muted sm:mt-3 sm:text-sm sm:leading-relaxed">
            Google Analytics cookies measure visits and enquiries, including advertising
            results.{' '}
            <a href="/privacy" className="text-ink underline underline-offset-2 hover:text-accent">
              Privacy policy
            </a>
          </p>
          {current && (
            <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
              Current choice: {current === 'granted' ? 'accepted' : 'rejected'}
            </p>
          )}
          <div className="mt-3 grid grid-cols-2 gap-3 sm:mt-4">
            <button type="button" className={buttonCls} onClick={() => choose('denied')}>
              Reject
            </button>
            <button type="button" className={buttonCls} onClick={() => choose('granted')}>
              Accept
            </button>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  )
}
