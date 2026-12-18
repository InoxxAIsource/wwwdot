/*
  P2P Trade Desk rules. Merchants, prices, balances and limits are made up; no
  real order, wallet, payment or identity check exists. Pure functions.
*/
export type Side = 'buy' | 'sell'
export type Method = 'bank' | 'card' | 'wallet'
export type Tier = 'basic' | 'verified' | 'business'
export const LIMITS: Record<Tier, number> = { basic: 500, verified: 5000, business: 50000 }
export const TIERS = [
  { id: 'basic', label: 'Basic', hint: 'Email only' },
  { id: 'verified', label: 'Verified', hint: 'Identity checked' },
  { id: 'business', label: 'Business', hint: 'Company checked' },
] as const
export const METHODS = [{ id: 'bank', label: 'Bank transfer' }, { id: 'card', label: 'Card' }, { id: 'wallet', label: 'Wallet' }] as const
export const MERCHANTS = [
  { id: 'alpha', name: 'Merchant Alpha', price: 1.0, min: 50, max: 2000, methods: ['bank', 'wallet'], rate: 98 },
  { id: 'beta', name: 'Merchant Beta', price: 1.01, min: 20, max: 800, methods: ['bank', 'card'], rate: 96 },
  { id: 'gamma', name: 'Merchant Gamma', price: 0.99, min: 100, max: 5000, methods: ['bank'], rate: 99 },
  { id: 'delta', name: 'Merchant Delta', price: 1.02, min: 10, max: 500, methods: ['wallet', 'card'], rate: 94 },
  { id: 'epsilon', name: 'Merchant Epsilon', price: 1.0, min: 500, max: 20000, methods: ['bank', 'wallet'], rate: 97 },
] as const
export const STAGES = ['Order placed', 'Matched', 'Escrow locked', 'Payment marked', 'Seller confirms', 'Released'] as const

export type State = { side: Side; amount: number; method: Method; tier: Tier; stage: number; dispute: null | 'raised' | 'release' | 'refund' }
export const initialState = (): State => ({ side: 'buy', amount: 300, method: 'bank', tier: 'verified', stage: 0, dispute: null })
export type Act =
  | { type: 'side'; v: Side } | { type: 'amount'; v: number } | { type: 'method'; v: Method } | { type: 'tier'; v: Tier }
  | { type: 'next' } | { type: 'dispute' } | { type: 'resolve'; v: 'release' | 'refund' } | { type: 'reset' }

export function reduce(s: State, a: Act): State {
  const fresh = { stage: 0, dispute: null } as const
  switch (a.type) {
    case 'side': return { ...s, side: a.v, ...fresh }
    case 'amount': return { ...s, amount: Math.round(Math.max(10, Math.min(20000, Number.isFinite(a.v) ? a.v : 10))), ...fresh }
    case 'method': return { ...s, method: a.v, ...fresh }
    case 'tier': return { ...s, tier: a.v, ...fresh }
    case 'next': { const p = plan(s); return p.blocked || s.dispute || s.stage >= STAGES.length ? s : { ...s, stage: s.stage + 1 } }
    case 'dispute': return s.stage >= 4 && s.stage < STAGES.length && !s.dispute ? { ...s, dispute: 'raised' } : s
    case 'resolve': return s.dispute === 'raised' ? { ...s, dispute: a.v } : s
    case 'reset': return initialState()
  }
}

export function plan(s: State) {
  const limit = LIMITS[s.tier]
  const eligible = MERCHANTS.filter((m) => (m.methods as readonly string[]).includes(s.method) && s.amount >= m.min && s.amount <= m.max)
  const ranked = [...eligible].sort((a, b) => (s.side === 'buy' ? a.price - b.price : b.price - a.price) || b.rate - a.rate)
  const match = ranked[0] ?? null
  let blocked: string | null = null
  if (s.amount > limit) blocked = `Above the ${s.tier} limit of ${limit.toLocaleString('en-US')}. A higher verification tier is needed.`
  else if (!match) blocked = 'No merchant accepts this amount with this payment method. Try another method or amount.'
  const flags: string[] = []
  if (s.method === 'card' && s.side === 'buy') flags.push('Card-funded purchase: release is delayed by a risk hold.')
  if (s.amount >= 2000 && s.tier !== 'business') flags.push('Large trade: held for manual review before release.')
  if (s.tier === 'basic') flags.push('Unverified account: lowest limit and extra checks apply.')
  const reached = (i: number) => !blocked && s.stage > i
  const steps = STAGES.map((n, i) => ({ name: n, status: blocked ? 'pending' : s.dispute && i >= 4 ? (i === 4 ? 'paused' : 'pending') : i < s.stage ? 'done' : i === s.stage ? 'active' : 'pending' }))
  const log: string[] = []
  if (reached(0)) log.push(`Order placed: ${s.side} ${s.amount} SYN-USDT by ${s.method}`)
  if (reached(1) && match) log.push(`Matched with ${match.name} at ${match.price.toFixed(2)}`)
  if (reached(2)) log.push('Escrow locked the seller’s asset')
  if (reached(3)) log.push('Buyer marked payment as sent')
  if (s.dispute) log.push('Dispute raised: escrow frozen, moderator assigned')
  if (s.dispute === 'release') log.push('Moderator decision: release to buyer (evidence reviewed)')
  if (s.dispute === 'refund') log.push('Moderator decision: return to seller (payment not received)')
  if (!s.dispute && reached(4)) log.push('Seller confirmed receipt')
  if (!s.dispute && reached(5)) log.push('Escrow released to buyer')
  const outcome = s.dispute === 'release' ? 'Released after dispute' : s.dispute === 'refund' ? 'Returned after dispute' : s.dispute === 'raised' ? 'In dispute' : s.stage >= STAGES.length ? 'Completed' : blocked ? 'Not allowed' : 'In progress'
  const brief = `P2P platform brief (illustrative, from the Trade Desk)\nSide: ${s.side}; payment method: ${s.method}; verification tier: ${s.tier}.\nRules explored: tier limits, order matching, escrow, dispute handling.${flags.length ? '\nRisk notes: ' + flags.join(' ') : ''}\nTell us about your market, assets and payment methods.`
  return { limit, match, ranked, blocked, flags, steps, log, outcome, total: match ? s.amount * match.price : 0, brief }
}
