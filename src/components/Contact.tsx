'use client'

import { useRef, useState, type FormEvent } from 'react'
import { Mail } from 'lucide-react'
import { Reveal } from '../lib/Reveal'
import { BrandIcon, socials } from './socials'
import { WhatsAppButton } from './WhatsAppButton'
import { org } from '../data/site'
import { readAttribution } from '../lib/attribution'
import { leadReference, submissionFor, type Submission } from '../lib/submission'
import { trackLead, trackQualifiedLead } from '../lib/tracking'
import { BUDGET_BANDS, type BudgetBand } from '../lib/budget'
import { PROJECT_TYPES, TIMELINES } from '../lib/timeline'

/* The public address, shown and linked. The form below submits to /api/contact,
   which delivers to CONTACT_TO on the server. */
const EMAIL = org.email

const inputCls =
  'w-full rounded-lg border border-line bg-bg px-4 py-3 text-sm text-ink placeholder:text-muted outline-none transition-colors focus:border-accent/60 focus:ring-2 focus:ring-accent/20'

type Status = 'idle' | 'sending' | 'sent' | 'error'

/*
  What happens after an enquiry. It promises no figure and no response time the
  studio has not confirmed, and the timeline line says plainly that estimates
  are not guarantees. A booking link and a WhatsApp number are not shown until
  real details exist (see businessContact in data/site.ts).
*/
const NEXT_STEPS = [
  ['You send a short enquiry', 'Only your email and a few lines about what you need are required.'],
  ['We reply by email', 'We confirm we are a fit and arrange a discovery call.'],
  ['Discovery call', 'We ask about your goals, users, constraints and what must ship first.'],
  [
    'Scope and proposal',
    'You receive a written scope, an approach and a figure for that scope. Timelines are estimates based on it, not guarantees.',
  ],
] as const

export function Contact() {
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<Status>('idle')
  const [errorMessage, setErrorMessage] = useState('')
  const [reference, setReference] = useState('')
  const submission = useRef<Submission>(null)

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const v = (k: string) => String(data.get(k) || '').trim()
    const email = v('email')
    const message = v('message')
    const budget = v('budget') || 'not_sure'
    /* Honeypot: real visitors never see or fill this field (see input below). */
    const hp_ref = String(data.get('hp_ref') || '')

    const errs: Record<string, string> = {}
    if (!/^\S+@\S+\.\S+$/.test(email)) errs.email = 'Please use a valid email.'
    if (!message) errs.message = 'Please tell us a little about what you need.'
    setErrors(errs)
    if (Object.keys(errs).length) {
      const first = errs.email ? 'email' : 'message'
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }

    setStatus('sending')
    setErrorMessage('')
    submission.current = submissionFor(submission.current, [...data.entries()])

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          form: 'home',
          name: v('name'),
          email,
          company: v('company'),
          type: v('type'),
          budget,
          timeline: v('timeline') || 'not_sure',
          message,
          hp_ref,
          attribution: readAttribution(window.location.search),
          submissionId: submission.current?.id,
          page: window.location.pathname,
          referrer: document.referrer,
        }),
      })
      const json = await res.json().catch(() => ({}))

      if (!res.ok) {
        if (json.errors) {
          setErrors(json.errors)
          setStatus('idle')
        } else {
          setStatus('error')
          setErrorMessage(json.error || 'Something went wrong. Please try again.')
        }
        return
      }

      /* Only a real, accepted enquiry carries a lead ID. */
      if (typeof json.leadId === 'string') {
        trackLead({ leadId: json.leadId, form: 'home' })
        trackQualifiedLead({ leadId: json.leadId, form: 'home', budgetBand: budget as BudgetBand })
      }

      setReference(typeof json.leadId === 'string' ? leadReference(json.leadId) : '')
      submission.current = null
      setStatus('sent')
      form.reset()
    } catch {
      setStatus('error')
      setErrorMessage(`Could not reach the server. Please try again or email ${EMAIL}.`)
    }
  }

  const err = (f: string) =>
    errors[f] ? { 'aria-invalid': true, 'aria-describedby': `${f}-err` } : {}
  const msg = (f: string) =>
    errors[f] ? (
      <p id={`${f}-err`} className="text-xs text-accent">
        {errors[f]}
      </p>
    ) : null

  return (
    <section id="contact" className="border-t border-line bg-surface">
      <div className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.32em] text-accent">
              Start a conversation
            </p>
            <h2 className="mt-5 text-5xl font-semibold tracking-tighter md:text-6xl">
              Tell us what you <span className="text-accent">need.</span>
            </h2>
            <p className="mt-5 max-w-md text-muted">
              A few lines is enough. Early ideas, rough requirements and an unknown budget are all
              welcome.
            </p>

            <ol data-next-steps className="mt-10 grid max-w-md gap-5">
              {NEXT_STEPS.map(([title, body], i) => (
                <li key={title} className="flex gap-4">
                  <span className="mt-0.5 font-mono text-xs text-accent">0{i + 1}</span>
                  <span>
                    <span className="block font-semibold tracking-tight">{title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-muted">{body}</span>
                  </span>
                </li>
              ))}
            </ol>

            <div className="mt-10 space-y-4">
              <a
                href={`mailto:${EMAIL}`}
                className="flex w-fit items-center gap-3 text-ink transition-colors hover:text-accent"
              >
                <Mail size={18} strokeWidth={1.75} className="text-accent" />
                <span className="font-mono text-sm">{EMAIL}</span>
              </a>
              {/* Renders nothing until a real WhatsApp number is configured. */}
              <WhatsAppButton placement="cta" label="Chat on WhatsApp" />
              <div className="flex items-center gap-3 pt-2">
                {socials.map((s) => (
                  <a
                    key={s.slug}
                    href={s.href}
                    aria-label={s.label}
                    className="grid size-10 place-items-center rounded-full border border-line transition-colors hover:border-accent/50"
                  >
                    <BrandIcon slug={s.slug} size={16} />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <form
              onSubmit={onSubmit}
              noValidate
              className="rounded-2xl border border-line bg-bg p-7 md:p-9"
            >
              {/* Honeypot — hidden from sighted users and never announced to a
                  screen reader. A human never fills it; a bot filling every
                  field on the form fills it too. */}
              <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
                <label htmlFor="hp_ref">Leave this field empty</label>
                <input id="hp_ref" name="hp_ref" type="text" tabIndex={-1} autoComplete="off" />
              </div>

              <div className="grid gap-2">
                <label htmlFor="type" className="text-sm font-medium">
                  What are you looking for?
                </label>
                <select id="type" name="type" className={inputCls} defaultValue="Not sure yet">
                  {PROJECT_TYPES.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </div>

              <div className="mt-5 grid gap-2">
                <label htmlFor="message" className="text-sm font-medium">
                  What do you need? <span className="font-normal text-muted">(required)</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="What is the problem or idea, and what would a good result look like?"
                  className={`${inputCls} resize-none`}
                  {...err('message')}
                />
                {msg('message')}
              </div>

              <div className="mt-5 grid gap-2">
                <label htmlFor="email" className="text-sm font-medium">
                  Email <span className="font-normal text-muted">(required)</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  className={inputCls}
                  {...err('email')}
                />
                {msg('email')}
              </div>

              <fieldset className="mt-7 border-t border-line pt-6">
                <legend className="pr-3 font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                  Helpful, but optional
                </legend>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="grid gap-2">
                    <label htmlFor="name" className="text-sm font-medium">
                      Name
                    </label>
                    <input id="name" name="name" autoComplete="name" placeholder="Your name" className={inputCls} />
                  </div>
                  <div className="grid gap-2">
                    <label htmlFor="company" className="text-sm font-medium">
                      Company
                    </label>
                    <input
                      id="company"
                      name="company"
                      autoComplete="organization"
                      placeholder="Company or project"
                      className={inputCls}
                    />
                  </div>
                  <div className="grid gap-2">
                    <label htmlFor="budget" className="text-sm font-medium">
                      Budget range
                    </label>
                    <select id="budget" name="budget" className={inputCls} defaultValue="not_sure">
                      {BUDGET_BANDS.map((b) => (
                        <option key={b.value} value={b.value}>
                          {b.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="grid gap-2">
                    <label htmlFor="timeline" className="text-sm font-medium">
                      Timeline
                    </label>
                    <select id="timeline" name="timeline" className={inputCls} defaultValue="not_sure">
                      {TIMELINES.map((t) => (
                        <option key={t.value} value={t.value}>
                          {t.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </fieldset>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="mt-7 w-full rounded-full bg-accent py-3.5 font-semibold text-bg transition-transform hover:brightness-110 active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-ink/10 disabled:text-muted"
              >
                {status === 'sending' ? 'Sending…' : 'Send enquiry'}
              </button>

              <p className="mt-4 text-center text-xs leading-relaxed text-muted">
                No obligation. We use these details to reply to your enquiry. See our{' '}
                <a href="/privacy" className="text-ink underline underline-offset-2 hover:text-accent">
                  privacy policy
                </a>
                .
              </p>

              {status === 'sent' && (
                <p className="mt-4 text-center text-sm text-accent" role="status">
                  Thank you. Your enquiry has been sent. We will reply by email to arrange a
                  discovery call.{reference && ` Your reference is ${reference}.`}
                </p>
              )}
              {status === 'error' && (
                <p className="mt-4 text-center text-sm text-accent" role="alert">
                  {errorMessage || 'Something went wrong. Please try again.'}
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
