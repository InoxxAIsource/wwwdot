import { createHash, randomUUID } from 'node:crypto'
import { NextResponse } from 'next/server'
import { createRateLimiter } from '@/lib/rateLimit'
import { ATTRIBUTION_KEYS } from '@/lib/attribution'
import { budgetLabel } from '@/lib/budget'
import { timelineLabel } from '@/lib/timeline'
import { LANDING_FORMS } from '@/lib/landingForms'
import { leadStore, type LeadRecord } from '@/lib/leadStore'
import { sendAcknowledgement, sendLeadEmail, type SendResult } from '@/lib/leadEmail'

/*
  Server-side handling of every enquiry form. Store first, notify second.

  With storage configured, the lead is written to Supabase before the email is
  sent, so a failed email never loses it (the retry job resends). If storage is
  down or not configured, the email is the record, as before.

  Response contract:
  - { ok: true, leadId }  a real enquiry is safe: stored, or accepted by Resend
  - { ok: true }          spam trap hit: dropped, and without a leadId the
                          client records no conversion
*/

/* One address only: no lists, display names or angle brackets, since the
   acknowledgement is sent to it. */
const EMAIL_RE = /^[^\s@<>(),;:"\[\]\\]+@[^\s@<>(),;:"\[\]\\]+\.[^\s@<>(),;:"\[\]\\]+$/
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

/* See docs/rate-limiting.md: in-memory unless Redis is configured. */
const limiter = createRateLimiter({ limit: 5, windowSeconds: 600 })
const ackLimiter = createRateLimiter({ limit: 3, windowSeconds: 86400 })

/* Hidden field name. Deliberately meaningless, so browser autofill does not
   fill it and `company` stays free for a real field. */
const HONEYPOT_FIELD = 'hp_ref'

/* Cheap spam trap: a real visitor never fills this in, since it is hidden
   from sighted users by CSS and never announced to a screen reader. A bot
   filling every field on the form fills it too. No external dependency, no
   scoring — just silently accept and drop. */
function isHoneypot(value: unknown) {
  return typeof value === 'string' && value.trim().length > 0
}

/* Single-line values go into the subject and header-like lines of the email, so
   line breaks and other control characters are flattened. */
function line(value: unknown, max: number) {
  return String(value ?? '')
    .replace(/[\u0000-\u001f\u007f]+/g, ' ')
    .trim()
    .slice(0, max)
}

/* Vercel sets these headers itself. Hashed so the raw address is never used as
   a storage key. */
function rateLimitKey(req: Request) {
  const ip =
    req.headers.get('x-real-ip') ||
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    'unknown'
  return `contact:${createHash('sha256').update(ip).digest('hex')}`
}

/* The site the visitor came from. Our own pages are not a referrer. */
function externalReferrer(value: unknown, req: Request) {
  try {
    const url = new URL(line(value, 500))
    if (url.host === req.headers.get('host') || /(^|\.)wwwdot\.dev$/.test(url.hostname)) return null
    return `${url.origin}${url.pathname}`.slice(0, 200)
  } catch {
    return null
  }
}

export async function POST(req: Request) {
  /* A cross-site HTML form cannot send this type without a preflight. */
  if (!req.headers.get('content-type')?.toLowerCase().startsWith('application/json')) {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 415 })
  }

  let body: Record<string, unknown>
  try {
    const parsed: unknown = await req.json()
    if (!parsed || typeof parsed !== 'object') throw new Error('not an object')
    body = parsed as Record<string, unknown>
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
  }

  if (isHoneypot(body[HONEYPOT_FIELD])) {
    return NextResponse.json({ ok: true })
  }

  const name = line(body.name, 200)
  const email = line(body.email, 200)
  const company = line(body.company, 200)
  const message = String(body.message ?? '').trim().slice(0, 5000)

  const landingForm =
    typeof body.form === 'string' && Object.prototype.hasOwnProperty.call(LANDING_FORMS, body.form)
      ? LANDING_FORMS[body.form]
      : null
  const landing = landingForm !== null
  /* The homepage form: only an email and a short description are required.
     Name, company, budget and timeline are optional, and an uncertain budget or
     timeline is a valid answer. It posts form: 'home'; a request with no form
     key is the older homepage payload and keeps its original rules. */
  const home = body.form === 'home'
  const type = landingForm ? landingForm.type : line(body.type, 100)
  const budget = landing
    ? budgetLabel(line(body.budget, 20))
    : home
      ? budgetLabel(line(body.budget, 20))
      : null
  const timeline = home ? timelineLabel(line(body.timeline, 20)) : null

  const errors: Record<string, string> = {}
  if (!name && !home) errors.name = 'Please add your name.'
  if (!EMAIL_RE.test(email)) errors.email = 'Please use a valid email.'
  if (landing && !company) errors.company = 'Please add your company.'
  if (landing && !budget) errors.budget = 'Please choose a budget range.'
  if (!message) {
    errors.message = landingForm
      ? landingForm.messageError
      : home
        ? 'Please tell us a little about what you need.'
        : 'A sentence or two about the project helps.'
  }
  if (Object.keys(errors).length) {
    return NextResponse.json({ errors }, { status: 400 })
  }

  /* Without storage or an email key there is nowhere to put the enquiry.
     Checked after validation so forms can be tested on such deployments. */
  const store = leadStore()
  if (!store && !process.env.RESEND_API_KEY) {
    console.error('[contact] neither storage nor email is configured')
    return NextResponse.json({ error: 'Email delivery is not configured yet.' }, { status: 500 })
  }

  const limit = await limiter.check(rateLimitKey(req))
  if (!limit.allowed) {
    return NextResponse.json(
      { error: 'Too many messages. Please wait a few minutes or email us directly.' },
      { status: 429, headers: { 'Retry-After': String(limit.retryAfterSeconds) } },
    )
  }

  /* Campaign parameters from the page address. Only known keys are accepted. */
  const raw =
    body.attribution && typeof body.attribution === 'object'
      ? (body.attribution as Record<string, unknown>)
      : {}
  const attribution = Object.fromEntries(
    ATTRIBUTION_KEYS.map((key) => [key, line(raw[key], 200)]).filter(([, value]) => value),
  )

  const submission = line(body.submissionId, 36)
  const form = landing || home ? String(body.form) : null
  const record: LeadRecord = {
    id: randomUUID(),
    form,
    name: name || null,
    email,
    company: company || null,
    project_type: type || null,
    requirement: message,
    budget_band: budget ? line(body.budget, 20) : null,
    timeline: timeline ? line(body.timeline, 20) : null,
    attribution,
    referrer: externalReferrer(body.referrer, req),
    page: line(body.page, 200) || null,
    submission_id: UUID_RE.test(submission) ? submission : null,
    content_hash: createHash('sha256')
      .update([email.toLowerCase(), form, message].join('\n'))
      .digest('hex'),
  }

  let stored = false
  let ackAllowed = true
  if (store) {
    try {
      const saved = await store.insert(record)
      stored = true
      /* A retry or double click: same lead, no second email of either kind. */
      if (saved.duplicate) return NextResponse.json({ ok: true, leadId: saved.id })
      ackAllowed = saved.ack_allowed
    } catch (err) {
      console.error('[contact] could not store lead:', err instanceof Error ? err.message : 'unknown')
    }
  }

  let sent: SendResult = await sendLeadEmail(record)
  let attempts = sent.error === 'not_configured' ? 0 : 1
  if (!sent.ok && attempts) {
    sent = await sendLeadEmail(record)
    attempts = 2
  }

  /* Recorded even if the insert seemed to fail: a timed-out insert may still
     have saved the row, and updating a row that is not there does nothing. */
  const update = async (patch: Parameters<NonNullable<typeof store>['update']>[1]) => {
    try {
      await store?.update(record.id, patch)
    } catch (err) {
      console.error('[contact] could not update lead', record.id, err instanceof Error ? err.message : '')
    }
  }
  await update({
    delivery_status: sent.ok ? 'sent' : 'failed',
    delivery_attempts: attempts,
    delivery_error: sent.error,
    provider_message_id: sent.messageId,
  })

  if (!stored && !sent.ok) {
    return NextResponse.json({ error: 'Could not send your message. Please try again.' }, { status: 502 })
  }

  /* Best effort and never retried later, so a visitor cannot get two. */
  const recipient = createHash('sha256').update(email.toLowerCase()).digest('hex')
  if (ackAllowed && (await ackLimiter.check(`ack:${recipient}`)).allowed) {
    await update({ ack_status: (await sendAcknowledgement(record)) ? 'sent' : 'failed' })
  } else {
    await update({ ack_status: 'skipped' })
  }
  return NextResponse.json({ ok: true, leadId: record.id })
}
