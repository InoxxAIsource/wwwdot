import { createHash, randomUUID } from 'node:crypto'
import { NextResponse } from 'next/server'
import { Resend } from 'resend'
import { createRateLimiter } from '@/lib/rateLimit'
import { ATTRIBUTION_KEYS } from '@/lib/attribution'
import { budgetLabel } from '@/lib/budget'
import { timelineLabel } from '@/lib/timeline'

/*
  Server-side delivery for the contact form.

  The form previously built a mailto: link and redirected the browser to it —
  no message ever reached the server, and delivery depended entirely on the
  visitor having a default mail client configured. This route replaces that
  with a real send: Resend, from a wwwdot.dev address, to the studio inbox.

  CONTACT_TO defaults to contact@wwwdot.dev rather than reading org.email from
  data/site.ts on purpose — that constant is the *publicly displayed* address
  (shown in the footer, in mailto: links, in the Organization schema) and can
  differ from where form submissions should land. Two separate concerns kept
  separate; set CONTACT_TO explicitly if they should diverge further.

  Response contract:
  - { ok: true, leadId }  a real enquiry was accepted by Resend
  - { ok: true }          spam trap hit: dropped, and without a leadId the
                          client records no conversion
*/
/*
  Constructed lazily, inside the handler. Resend's constructor throws
  synchronously when no key is passed, and Next evaluates route modules at
  build time to collect page data — an eager `new Resend(...)` at module scope
  fails the production build itself on any machine without RESEND_API_KEY set,
  which is every machine except the deployed one.
*/
let resend: Resend | null = null
function client(): Resend {
  if (!resend) resend = new Resend(process.env.RESEND_API_KEY)
  return resend
}

const FROM = process.env.CONTACT_FROM || 'wwwdot.dev <contact@wwwdot.dev>'
const TO = process.env.CONTACT_TO || 'contact@wwwdot.dev'

const EMAIL_RE = /^\S+@\S+\.\S+$/

/* See docs/rate-limiting.md: in-memory unless Redis is configured. */
const limiter = createRateLimiter({ limit: 5, windowSeconds: 600 })

/*
  Dedicated landing-page forms. Each posts a form key and also supplies a
  company and a budget range; everything else is the homepage form. Adding a
  service page adds one entry here. The AI automation entry reproduces the
  original behaviour exactly.
*/
const LANDING_FORMS: Record<string, { type: string; subject: string; messageError: string }> = {
  'ai-automation': {
    type: 'AI automation',
    subject: 'AI automation enquiry',
    messageError: 'Please tell us what you want to automate or build.',
  },
  'ai-agent-development': {
    type: 'AI agent development',
    subject: 'AI agent development enquiry',
    messageError: 'Please tell us what you want the agent to do.',
  },
  'blockchain-development': {
    type: 'Blockchain development',
    subject: 'Blockchain development enquiry',
    messageError: 'Please tell us about the blockchain project you want to build.',
  },
  'defi-protocol-development': {
    type: 'DeFi protocol development',
    subject: 'DeFi protocol development enquiry',
    messageError: 'Please tell us about the protocol you want to build.',
  },
  'p2p-platforms': {
    type: 'P2P platform development',
    subject: 'P2P platform development enquiry',
    messageError: 'Please tell us about the platform you want to build.',
  },
  'payments-finance-automation': {
    type: 'Payment solutions',
    subject: 'Payment solutions enquiry',
    messageError: 'Please tell us about the payment system you want to build.',
  },
  'marketplace-development': {
    type: 'Marketplace development',
    subject: 'Marketplace development enquiry',
    messageError: 'Please tell us about the marketplace you want to build.',
  },
  'dao-governance': {
    type: 'DAO development',
    subject: 'DAO development enquiry',
    messageError: 'Please tell us about the DAO you want to build.',
  },
  'tokenization-rwa': {
    type: 'Tokenization and RWA',
    subject: 'Tokenization and RWA enquiry',
    messageError: 'Please tell us about the platform you want to build.',
  },
  'mvp-development': {
    type: 'MVP development',
    subject: 'MVP development enquiry',
    messageError: 'Please tell us about the product you want to build.',
  },
  'full-stack-development': {
    type: 'Full-stack development',
    subject: 'Full-stack development enquiry',
    messageError: 'Please tell us what you need built or fixed.',
  },
  'custom-software-development': {
    type: 'Custom software development',
    subject: 'Custom software enquiry',
    messageError: 'Please tell us about the system you want to build.',
  },
  'ai-saas-development': {
    type: 'AI SaaS development',
    subject: 'AI SaaS development enquiry',
    messageError: 'Please tell us about the SaaS product you want to build.',
  },
  'ai-development': {
    type: 'AI development',
    subject: 'AI development enquiry',
    messageError: 'Please tell us about the AI project you want to build.',
  },
  'mobile-app-development': {
    type: 'Mobile app development',
    subject: 'Mobile app development enquiry',
    messageError: 'Please tell us about the app you want to build.',
  },
}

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

export async function POST(req: Request) {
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

  /* Checked after validation so the form's behaviour can be tested on
     deployments that have no email key (Vercel Preview). */
  if (!process.env.RESEND_API_KEY) {
    console.error('[contact] RESEND_API_KEY is not set — message not sent')
    return NextResponse.json(
      { error: 'Email delivery is not configured yet.' },
      { status: 500 },
    )
  }

  const limit = await limiter.check(rateLimitKey(req))
  if (!limit.allowed) {
    return NextResponse.json(
      { error: 'Too many messages. Please wait a few minutes or email us directly.' },
      { status: 429, headers: { 'Retry-After': String(limit.retryAfterSeconds) } },
    )
  }

  const leadId = randomUUID()

  /* Campaign parameters from the page address. Only known keys are accepted. */
  const attribution =
    body.attribution && typeof body.attribution === 'object'
      ? (body.attribution as Record<string, unknown>)
      : {}
  const campaign = ATTRIBUTION_KEYS.map((key) => [key, line(attribution[key], 200)])
    .filter(([, value]) => value)
    .map(([key, value]) => `${key}: ${value}`)

  const sender = name || 'Name not given'
  const details = [
    `From: ${sender} <${email}>`,
    company && `Company: ${company}`,
    `Project type: ${type || 'Not specified'}`,
    budget && `Budget range: ${budget}`,
    timeline && `Timeline: ${timeline}`,
    (landing || home) && `Source form: ${body.form}`,
    `Lead ID: ${leadId}`,
    ...campaign,
  ].filter(Boolean)

  try {
    const { error } = await client().emails.send({
      from: FROM,
      to: TO,
      /* Replying to the notification goes straight to the visitor, not back
         through the studio's own sending address. */
      replyTo: email,
      subject: landingForm
        ? `${landingForm.subject} — ${name} — ${budget}`
        : `Project inquiry: ${type || 'General'} — ${name || email}`,
      text: `${message}\n\n—\n${details.join('\n')}`,
    })

    if (error) {
      console.error('[contact] Resend rejected the send:', error)
      return NextResponse.json({ error: 'Could not send your message. Please try again.' }, { status: 502 })
    }

    return NextResponse.json({ ok: true, leadId })
  } catch (err) {
    console.error('[contact] Send failed:', err)
    return NextResponse.json({ error: 'Could not send your message. Please try again.' }, { status: 500 })
  }
}
