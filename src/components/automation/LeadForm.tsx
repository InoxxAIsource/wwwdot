'use client'

import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { Mail } from 'lucide-react'
import { Reveal } from '@/lib/Reveal'
import { BUDGET_BANDS, type BudgetBand } from '@/lib/budget'
import { readAttribution } from '@/lib/attribution'
import { leadReference, submissionFor, type Submission } from '@/lib/submission'
import { trackLead, trackQualifiedLead, type LeadForm as LeadFormKey } from '@/lib/tracking'
import { businessContact } from '@/data/site'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { Eyebrow, wrap, sectionY } from './ui'

const inputCls =
  'w-full rounded-lg border border-line bg-bg px-4 py-3 text-sm text-ink placeholder:text-muted outline-none transition-colors focus:border-accent/60 focus:ring-2 focus:ring-accent/20 aria-[invalid=true]:border-accent'

/*
  Copy and identity of one enquiry form. The defaults below reproduce the
  /ai-automation form exactly; another service page passes its own config and
  reuses everything else (validation, honeypot, attribution, consent-aware
  tracking, prefill). The form key must exist in the contact API.
*/
export type LeadFormConfig = {
  form: Extract<LeadFormKey, 'ai-automation' | 'ai-agent-development' | 'mobile-app-development' | 'ai-development' | 'ai-saas-development' | 'custom-software-development' | 'full-stack-development' | 'mvp-development' | 'blockchain-development' | 'defi-protocol-development' | 'tokenization-rwa' | 'p2p-platforms' | 'payments-finance-automation' | 'marketplace-development' | 'dao-governance'>
  eyebrow: string
  heading: ReactNode
  intro: string
  messageLabel: string
  messagePlaceholder: string
  messageError: string
  /* Optional line shown above the fields, for example the pricing note. */
  note?: string
}

export const AUTOMATION_FORM: LeadFormConfig = {
  form: 'ai-automation',
  eyebrow: 'Start the conversation',
  heading: (
    <>
      Tell us what to <span className="text-accent">automate.</span>
    </>
  ),
  intro:
    'A few sentences about the process is enough. We aim to respond within one business day, usually with questions.',
  messageLabel: 'What do you want to automate or build?',
  messagePlaceholder: 'The process, the tools involved, and what you would like to change.',
  messageError: 'Please tell us what you want to automate or build.',
}

type Field = 'name' | 'email' | 'company' | 'budget' | 'message'
type Errors = Partial<Record<Field, string>>
type Status = 'idle' | 'sending' | 'sent' | 'error'

/*
  The enquiry form. Five visible fields plus a hidden trap (`hp_ref`).
  Every genuine enquiry is accepted, whatever the budget. The budget range only
  decides whether the preliminary `qualified_lead` event also fires.
*/
export function LeadForm({ config = AUTOMATION_FORM }: { config?: LeadFormConfig }) {
  const uid = useId()
  const id = (f: string) => `${uid}-${f}`
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [message, setMessage] = useState('')
  const [reference, setReference] = useState('')
  const submission = useRef<Submission>(null)
  const sentRef = useRef<HTMLDivElement>(null)

  /* After a successful send the form is replaced by a confirmation; move focus
     to it once it exists, so screen-reader and keyboard users land on it. */
  useEffect(() => {
    if (status === 'sent') sentRef.current?.focus()
  }, [status])

  /* "Discuss this agent" in the Explorer names a service; the mobile brief
     builder sends a whole brief line. Add it to the requirement field without
     losing anything already typed: an empty field gets the line; otherwise the
     line goes on top (or replaces our own earlier line). The field stays
     editable. No analytics event is sent. */
  const prefillRef = useRef('')
  useEffect(() => {
    const apply = (line: string) => {
      const el = document.getElementById(`${uid}-message`) as HTMLTextAreaElement | null
      if (!el || !line) return
      const last = prefillRef.current
      const cur = el.value
      if (cur.trim() === '') el.value = `${line} `
      else if (last && cur.startsWith(last)) el.value = line + cur.slice(last.length)
      else el.value = `${line}\n${cur}`
      prefillRef.current = line
    }
    const detail = (e: Event) => String((e as CustomEvent<string>).detail ?? '').trim()
    const onPrefill = (e: Event) => {
      const name = detail(e)
      if (name) apply(`Interested in: ${name}.`)
    }
    const onBrief = (e: Event) => apply(detail(e))
    window.addEventListener('wwwdot:prefill-requirement', onPrefill)
    window.addEventListener('wwwdot:prefill-brief', onBrief)
    return () => {
      window.removeEventListener('wwwdot:prefill-requirement', onPrefill)
      window.removeEventListener('wwwdot:prefill-brief', onBrief)
    }
  }, [uid])

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const v = (k: string) => String(data.get(k) || '').trim()
    const values = {
      name: v('name'),
      email: v('email'),
      company: v('company'),
      budget: v('budget'),
      message: v('message'),
    }

    const errs: Errors = {}
    if (!values.name) errs.name = 'Please add your name.'
    if (!/^\S+@\S+\.\S+$/.test(values.email)) errs.email = 'Please use a valid work email.'
    if (!values.company) errs.company = 'Please add your company.'
    if (!values.budget) errs.budget = 'Please choose a budget range.'
    if (!values.message) errs.message = config.messageError
    setErrors(errs)
    if (Object.keys(errs).length) {
      const first = (['name', 'email', 'company', 'budget', 'message'] as Field[]).find((f) => errs[f])
      if (first) form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }

    setStatus('sending')
    setMessage('')
    submission.current = submissionFor(submission.current, [...data.entries()])

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          form: config.form,
          ...values,
          hp_ref: v('hp_ref'),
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
          setMessage(json.error || 'Something went wrong. Please try again.')
        }
        return
      }

      /* Only a real, accepted enquiry carries a lead ID. */
      if (typeof json.leadId === 'string') {
        trackLead({ leadId: json.leadId, form: config.form })
        trackQualifiedLead({
          leadId: json.leadId,
          form: config.form,
          budgetBand: values.budget as BudgetBand,
        })
      }

      setReference(typeof json.leadId === 'string' ? leadReference(json.leadId) : '')
      submission.current = null
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
      setMessage(`Could not reach the server. Please try again or email ${businessContact.email}.`)
    }
  }

  const err = (f: Field) => (errors[f] ? { 'aria-invalid': true, 'aria-describedby': id(`${f}-err`) } : {})
  const msg = (f: Field) =>
    errors[f] ? (
      <p id={id(`${f}-err`)} className="text-xs text-accent">
        {errors[f]}
      </p>
    ) : null

  return (
    <section id="enquire" className="border-t border-line bg-surface">
      <div className={`${wrap} ${sectionY}`}>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <Eyebrow>{config.eyebrow}</Eyebrow>
            <h2 className="mt-5 text-4xl font-semibold leading-[1.02] tracking-tighter md:text-5xl">
              {config.heading}
            </h2>
            <p className="mt-5 max-w-[44ch] leading-relaxed text-muted md:text-lg">
              {config.intro}
            </p>
            {config.note && (
              <p className="mt-4 max-w-[44ch] text-sm leading-relaxed text-ink/80">{config.note}</p>
            )}

            <div className="mt-8 grid gap-4">
              <a
                href={`mailto:${businessContact.email}`}
                className="flex w-fit items-center gap-3 text-ink transition-colors hover:text-accent"
              >
                <Mail size={18} strokeWidth={1.75} className="text-accent" aria-hidden="true" />
                <span className="font-mono text-sm">{businessContact.email}</span>
              </a>
            </div>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-7">
            {status === 'sent' ? (
              <div
                ref={sentRef}
                tabIndex={-1}
                role="status"
                className="rounded-2xl border border-accent/40 bg-accent-soft p-8 outline-none md:p-10"
              >
                <h3 className="text-2xl font-semibold tracking-tight">Thank you. We have your enquiry.</h3>
                <p className="mt-3 max-w-[48ch] leading-relaxed text-muted">
                  We will reply by email to arrange a discovery call, then propose a written scope.
                  {reference && ` Your reference is ${reference}.`} If anything is urgent, email{' '}
                  <a className="text-ink underline underline-offset-2" href={`mailto:${businessContact.email}`}>
                    {businessContact.email}
                  </a>
                  .
                </p>
              </div>
            ) : (
              <form
                onSubmit={onSubmit}
                noValidate
                className="rounded-2xl border border-line bg-bg p-6 md:p-9"
              >
                {/* Spam trap: hidden from people and screen readers. */}
                <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
                  <label htmlFor={id('hp')}>Leave this field empty</label>
                  <input id={id('hp')} name="hp_ref" type="text" tabIndex={-1} autoComplete="off" />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="grid gap-2">
                    <label htmlFor={id('name')} className="text-sm font-medium">Name</label>
                    <input id={id('name')} name="name" autoComplete="name" className={inputCls} {...err('name')} />
                    {msg('name')}
                  </div>
                  <div className="grid gap-2">
                    <label htmlFor={id('email')} className="text-sm font-medium">Work email</label>
                    <input
                      id={id('email')}
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@company.com"
                      className={inputCls}
                      {...err('email')}
                    />
                    {msg('email')}
                  </div>
                  <div className="grid gap-2">
                    <label htmlFor={id('company')} className="text-sm font-medium">Company</label>
                    <input
                      id={id('company')}
                      name="company"
                      autoComplete="organization"
                      className={inputCls}
                      {...err('company')}
                    />
                    {msg('company')}
                  </div>
                  <div className="grid gap-2">
                    <label htmlFor={id('budget')} className="text-sm font-medium">Budget range</label>
                    <select id={id('budget')} name="budget" defaultValue="" className={inputCls} {...err('budget')}>
                      <option value="" disabled>
                        Choose a range
                      </option>
                      {BUDGET_BANDS.map((b) => (
                        <option key={b.value} value={b.value}>
                          {b.label}
                        </option>
                      ))}
                    </select>
                    {msg('budget')}
                  </div>
                </div>

                <div className="mt-5 grid gap-2">
                  <label htmlFor={id('message')} className="text-sm font-medium">
                    {config.messageLabel}
                  </label>
                  <textarea
                    id={id('message')}
                    name="message"
                    rows={5}
                    placeholder={config.messagePlaceholder}
                    className={`${inputCls} resize-none`}
                    {...err('message')}
                  />
                  {msg('message')}
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="flex-1 cursor-pointer rounded-full bg-accent px-7 py-3.5 font-semibold text-bg transition-transform hover:brightness-110 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 sm:flex-none"
                  >
                    {status === 'sending' ? 'Sending…' : 'Send enquiry'}
                  </button>
                  <WhatsAppButton placement="form" label="Prefer WhatsApp?" service={config.form} />
                </div>

                <p className="mt-4 text-xs leading-relaxed text-muted">
                  We use these details to reply to your enquiry. See our{' '}
                  <a href="/privacy" className="text-ink underline underline-offset-2 hover:text-accent">
                    privacy policy
                  </a>
                  .
                </p>

                {status === 'error' && (
                  <p className="mt-4 text-sm text-accent" role="alert">
                    {message || 'Something went wrong. Please try again.'}
                  </p>
                )}
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
