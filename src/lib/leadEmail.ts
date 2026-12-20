/*
  The notification email, built from a lead record so that the first send and
  any later retry are identical. Server only.
*/
import { Resend } from 'resend'
import { ATTRIBUTION_KEYS } from './attribution'
import { budgetLabel } from './budget'
import { PROJECT_TYPES, timelineLabel } from './timeline'
import { leadReference } from './submission'
import { LANDING_FORMS } from './landingForms'
import type { LeadRecord } from './leadStore'

/* Constructed lazily: Resend's constructor throws without a key, and Next
   evaluates route modules at build time. */
let resend: Resend | null = null
function client(): Resend {
  if (!resend) resend = new Resend(process.env.RESEND_API_KEY)
  return resend
}

const FROM = process.env.CONTACT_FROM || 'wwwdot.dev <contact@wwwdot.dev>'
/* Not org.email: the address shown publicly can differ from the inbox. */
const TO = process.env.CONTACT_TO || 'contact@wwwdot.dev'

export type SendResult = { ok: boolean; messageId: string | null; error: string | null }

export async function sendLeadEmail(lead: LeadRecord): Promise<SendResult> {
  if (!process.env.RESEND_API_KEY) {
    console.error('[contact] RESEND_API_KEY is not set — message not sent')
    return { ok: false, messageId: null, error: 'not_configured' }
  }
  const landingForm = lead.form && Object.prototype.hasOwnProperty.call(LANDING_FORMS, lead.form) ? LANDING_FORMS[lead.form] : null
  const budget = lead.budget_band ? budgetLabel(lead.budget_band) : null
  const timeline = lead.timeline ? timelineLabel(lead.timeline) : null
  const name = lead.name || ''
  const type = lead.project_type || ''
  const details = [
    `From: ${name || 'Name not given'} <${lead.email}>`,
    lead.company && `Company: ${lead.company}`,
    `Project type: ${type || 'Not specified'}`,
    budget && `Budget range: ${budget}`,
    timeline && `Timeline: ${timeline}`,
    (landingForm || lead.form === 'home') && `Source form: ${lead.form}`,
    `Lead ID: ${lead.id}`,
    lead.page && `Page: ${lead.page}`,
    lead.referrer && `Referrer: ${lead.referrer}`,
    ...ATTRIBUTION_KEYS.filter((k) => lead.attribution?.[k]).map((k) => `${k}: ${lead.attribution[k]}`),
  ].filter(Boolean)

  try {
    const { data, error } = await client().emails.send(
      {
        from: FROM,
        to: TO,
        /* Replying goes straight to the visitor. */
        replyTo: lead.email,
        subject: landingForm
          ? `${landingForm.subject} — ${name} — ${budget}`
          : `Project inquiry: ${type || 'General'} — ${name || lead.email}`,
        text: `${lead.requirement}\n\n—\n${details.join('\n')}`,
      },
      { idempotencyKey: `lead-${lead.id}` },
    )
    if (error) {
      console.error('[contact] Resend rejected the send:', error.name)
      return { ok: false, messageId: null, error: error.name }
    }
    return { ok: true, messageId: data?.id ?? null, error: null }
  } catch (err) {
    console.error('[contact] Send failed:', err instanceof Error ? err.name : 'unknown')
    return { ok: false, messageId: null, error: 'network' }
  }
}

/* The service named back to the visitor. Only our own labels: the field comes
   from the browser, and this email goes to an address the browser supplied, so
   no typed text is ever repeated in it. */
function serviceLabel(lead: LeadRecord) {
  if (lead.form && Object.prototype.hasOwnProperty.call(LANDING_FORMS, lead.form)) return LANDING_FORMS[lead.form].type
  const known = (PROJECT_TYPES as readonly string[]).includes(lead.project_type || '')
  return known && !['Not sure yet', 'Something else'].includes(lead.project_type!) ? lead.project_type! : 'General enquiry'
}

/* One transactional acknowledgement. Nobody is added to any list. */
export async function sendAcknowledgement(lead: LeadRecord): Promise<boolean> {
  if (!process.env.RESEND_API_KEY) return false
  const reference = leadReference(lead.id)
  try {
    const { error } = await client().emails.send(
      {
        from: FROM,
        to: lead.email,
        replyTo: TO,
        subject: `We have your enquiry (reference ${reference})`,
        text: [
          'Hello,',
          'Thank you for contacting wwwdot.dev. We have received your enquiry.',
          `Reference: ${reference}\nService: ${serviceLabel(lead)}`,
          'What happens next\n1. We review your enquiry and reply by email.\n2. We arrange a discovery call.\n3. You receive a written scope, approach and figure. Timelines are estimates, not guarantees.',
          'To add anything, reply to this email.',
          'You are receiving this one message because this address was entered in our enquiry form. You have not been added to any mailing list. If this was not you, no action is needed.',
        ].join('\n\n'),
      },
      { idempotencyKey: `ack-${lead.id}` },
    )
    if (error) console.error('[contact] acknowledgement rejected:', error.name)
    return !error
  } catch {
    console.error('[contact] acknowledgement failed')
    return false
  }
}
