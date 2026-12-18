/*
  Payments Console rules. Customers, gateways, exchange rates and the demo fee
  are made up; no card, bank, provider or money is involved. Pure functions.
*/
export type Currency = 'USD' | 'EUR' | 'GBP' | 'INR'
export type Method = 'card' | 'bank' | 'wallet'
export const RATES: Record<Currency, number> = { USD: 1, EUR: 1.08, GBP: 1.27, INR: 0.012 }
export const DEMO_FEE = 0.015
export const SIGNALS = [
  { id: 'newCustomer', label: 'First purchase from this customer', pts: 25 },
  { id: 'mismatch', label: 'Billing and shipping countries differ', pts: 30 },
  { id: 'unusual', label: 'Far above this customer’s usual amount', pts: 25 },
] as const
export type SignalId = (typeof SIGNALS)[number]['id']
export type Entry = { id: number; kind: 'payment' | 'refund'; usd: number; label: string; route: string; status: 'captured' | 'in review' | 'declined'; batch: number | null; lag: boolean; ref?: number }
export type State = {
  amount: number; currency: Currency; method: Method; signals: Record<SignalId, boolean>; outage: boolean
  dunning: 'never' | 'first' | 'second'; entries: Entry[]; batches: number
}
export const initialState = (): State => ({ amount: 120, currency: 'USD', method: 'card', signals: { newCustomer: false, mismatch: false, unusual: false }, outage: false, dunning: 'first', entries: [], batches: 0 })
export type Act =
  | { type: 'amount'; v: number } | { type: 'currency'; v: Currency } | { type: 'method'; v: Method }
  | { type: 'signal'; id: SignalId } | { type: 'outage' } | { type: 'dunning'; v: State['dunning'] }
  | { type: 'pay' } | { type: 'approve'; id: number } | { type: 'refund' } | { type: 'settle' } | { type: 'reset' }

export function risk(s: Pick<State, 'amount' | 'currency' | 'method' | 'signals'>) {
  const usd = s.amount * RATES[s.currency]
  let score = 5 + (s.method === 'card' ? 10 : 0) + (usd > 1000 ? 10 : 0)
  for (const g of SIGNALS) if (s.signals[g.id]) score += g.pts
  const decision = score < 30 ? 'Approve' : score < 60 ? 'Review' : 'Decline'
  return { score, decision, usd }
}

export function reduce(s: State, a: Act): State {
  switch (a.type) {
    case 'amount': return { ...s, amount: Math.round(Math.max(1, Math.min(5000, Number.isFinite(a.v) ? a.v : 1))) }
    case 'currency': return { ...s, currency: a.v }
    case 'method': return { ...s, method: a.v }
    case 'signal': return { ...s, signals: { ...s.signals, [a.id]: !s.signals[a.id] } }
    case 'outage': return { ...s, outage: !s.outage }
    case 'dunning': return { ...s, dunning: a.v }
    case 'pay': {
      const r = risk(s)
      const status = r.decision === 'Approve' ? 'captured' : r.decision === 'Review' ? 'in review' : 'declined'
      const e: Entry = { id: s.entries.length + 1, kind: 'payment', usd: round(r.usd), label: `${s.amount} ${s.currency} by ${s.method}`, route: s.outage ? 'Gateway B (fallback)' : 'Gateway A', status, batch: null, lag: false }
      return { ...s, entries: [...s.entries, e] }
    }
    case 'approve': return { ...s, entries: s.entries.map((e) => (e.id === a.id && e.status === 'in review' ? { ...e, status: 'captured' } : e)) }
    case 'refund': {
      const refunded = new Set(s.entries.filter((e) => e.kind === 'refund').map((e) => e.ref))
      const target = [...s.entries].reverse().find((e) => e.kind === 'payment' && e.status === 'captured' && !refunded.has(e.id))
      if (!target) return s
      const e: Entry = { id: s.entries.length + 1, kind: 'refund', usd: -target.usd, label: `Refund of payment ${target.id}`, route: target.route, status: 'captured', batch: null, lag: target.batch !== null, ref: target.id }
      return { ...s, entries: [...s.entries, e] }
    }
    case 'settle': {
      const open = s.entries.filter((e) => e.batch === null && e.status === 'captured')
      if (!open.length) return s
      const batch = s.batches + 1
      return { ...s, batches: batch, entries: s.entries.map((e) => (e.batch === null && e.status === 'captured' ? { ...e, batch } : e)) }
    }
    case 'reset': return initialState()
  }
}
const round = (n: number) => Math.round(n * 100) / 100

export function books(s: State) {
  const settled = s.entries.filter((e) => e.batch !== null)
  const gross = round(settled.filter((e) => e.usd > 0).reduce((a, e) => a + e.usd, 0))
  const refunds = round(settled.filter((e) => e.usd < 0).reduce((a, e) => a + e.usd, 0))
  const fee = round(gross * DEMO_FEE)
  const pending = s.entries.filter((e) => e.batch === null && e.status === 'captured')
  const lagging = pending.filter((e) => e.lag)
  const inReview = s.entries.filter((e) => e.status === 'in review')
  return { gross, refunds, fee, net: round(gross + refunds - fee), pending, lagging, inReview, ledgerTotal: round(s.entries.filter((e) => e.status === 'captured').reduce((a, e) => a + e.usd, 0)) }
}

export function dunning(mode: State['dunning']) {
  const steps = [{ day: 0, what: 'Renewal charge declined', ok: false }]
  steps.push({ day: 3, what: mode === 'first' ? 'Retry 1 succeeds' : 'Retry 1 declined', ok: mode === 'first' })
  if (mode !== 'first') steps.push({ day: 7, what: mode === 'second' ? 'Retry 2 succeeds' : 'Retry 2 declined', ok: mode === 'second' })
  if (mode === 'never') steps.push({ day: 10, what: 'Subscription cancelled, customer notified', ok: false })
  return { steps, recovered: mode !== 'never' }
}
export function brief(s: State) {
  const r = risk(s)
  return `Payments brief (illustrative, from the Payments Console)\nMethod: ${s.method}; currency: ${s.currency}; gateway outage rehearsed: ${s.outage ? 'yes' : 'no'}.\nRisk decision explored: ${r.decision}. Failed-renewal recovery: ${s.dunning}.\nTell us about your providers, countries, billing model and reconciliation needs.`
}
