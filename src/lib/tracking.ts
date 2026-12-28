/*
  The only analytics events this site sends. Every parameter is either a random
  lead ID or a value from a fixed list, so names, email addresses, phone numbers
  and message text cannot be passed in.
*/
import { gtag } from './gtag'

import type { BudgetBand } from './budget'

export type LeadForm = 'home' | 'ai-automation' | 'ai-agent-development' | 'mobile-app-development' | 'ai-development' | 'ai-saas-development' | 'custom-software-development' | 'full-stack-development' | 'mvp-development' | 'blockchain-development' | 'defi-protocol-development' | 'tokenization-rwa' | 'p2p-platforms' | 'payments-finance-automation' | 'marketplace-development' | 'dao-governance'
export type { BudgetBand }
export type WhatsAppPlacement = 'hero' | 'cta' | 'form' | 'floating'

const QUALIFIED_BANDS: readonly BudgetBand[] = ['3k_7k', '7k_15k', '15k_plus']

/* Each event fires at most once per lead ID. */
const sent = new Set<string>()

function once(event: string, leadId: string, params: Record<string, string>) {
  const key = `${event}:${leadId}`
  if (!leadId || sent.has(key)) return
  sent.add(key)
  gtag('event', event, { lead_id: leadId, transaction_id: leadId, ...params })
}

export function trackLead({ leadId, form }: { leadId: string; form: LeadForm }) {
  once('generate_lead', leadId, { form_name: form })
}

/*
  A preliminary, budget-based signal: the visitor chose a range of $3,000 or
  more. It is not proof of a real or qualified sale.
*/
export function trackQualifiedLead({
  leadId,
  form,
  budgetBand,
}: {
  leadId: string
  form: LeadForm
  budgetBand: BudgetBand
}) {
  if (!QUALIFIED_BANDS.includes(budgetBand)) return
  once('qualified_lead', leadId, { form_name: form, budget_band: budgetBand })
}

/*
  A click that opens WhatsApp, not an enquiry: it never sends generate_lead.
  The path carries no query string (and is not named page_path, which gtag folds
  into its own page fields instead of sending as a parameter). Neither the number nor the message text
  is sent. Consent Mode applies to it like every other event.
*/
export function trackWhatsAppClick(placement: WhatsAppPlacement, service: string | undefined, pagePath: string) {
  gtag('event', 'whatsapp_click', { placement, service: service ?? 'other', click_page_path: pagePath })
}
