/*
  Marketplace Planner rules. Order values, commissions and vendors are made up
  examples; nothing here is a price, a recommended rate or a forecast.
*/
export type TypeId = 'b2c' | 'b2b' | 'service' | 'digital'
export type Focus = 'supply' | 'demand'
export const TYPES = [
  { id: 'b2c', label: 'B2C multi-vendor store', hint: 'Many sellers, one storefront and checkout' },
  { id: 'b2b', label: 'B2B marketplace', hint: 'Business buyers, quotes and invoices' },
  { id: 'service', label: 'Service or booking platform', hint: 'Providers, availability and bookings' },
  { id: 'digital', label: 'Digital products', hint: 'Downloads, licences and access' },
] as const
type Mod = { name: string; side: 'supply' | 'demand' | 'both' }
const COMMON: Mod[] = [
  { name: 'Vendor applications and verification', side: 'supply' },
  { name: 'Commission rules and statements', side: 'supply' },
  { name: 'Admin moderation queue', side: 'both' },
  { name: 'Buyer accounts and checkout', side: 'demand' },
  { name: 'Reviews from verified orders', side: 'demand' },
  { name: 'Search and filters', side: 'demand' },
]
const BY_TYPE: Record<TypeId, Mod[]> = {
  b2c: [{ name: 'Per-vendor orders, shipping and returns', side: 'both' }, { name: 'Vendor catalogue tools', side: 'supply' }, { name: 'Shared cart across vendors', side: 'demand' }],
  b2b: [{ name: 'Business accounts and approvals', side: 'demand' }, { name: 'Quotes and bulk pricing', side: 'both' }, { name: 'Invoicing and payment terms', side: 'both' }],
  service: [{ name: 'Provider profiles and availability', side: 'supply' }, { name: 'Bookings, deposits and cancellations', side: 'both' }, { name: 'Messaging between buyer and provider', side: 'both' }],
  digital: [{ name: 'Secure downloads and licence keys', side: 'both' }, { name: 'Creator dashboards', side: 'supply' }, { name: 'Access control and updates', side: 'both' }],
}
const ONBOARD: Record<TypeId, string[]> = {
  b2c: ['Business details and agreement', 'Bank details for payouts', 'Product catalogue upload', 'Shipping and returns policy'],
  b2b: ['Company details and agreement', 'Tax and registration details', 'Bank details for payouts', 'Price lists and terms'],
  service: ['Identity and qualification checks', 'Service list and availability', 'Bank details for payouts', 'Cancellation policy'],
  digital: ['Creator details and agreement', 'Rights to the work', 'Bank details for payouts', 'Licence terms'],
}
export type State = { type: TypeId; focus: Focus; order: number; commission: number; refund: number; refundCommission: boolean }
export const initialState = (): State => ({ type: 'b2c', focus: 'supply', order: 200, commission: 10, refund: 0, refundCommission: true })
export type Act = { type: 'type'; v: TypeId } | { type: 'focus'; v: Focus } | { type: 'order'; v: number } | { type: 'commission'; v: number } | { type: 'refund'; v: number } | { type: 'rc' } | { type: 'reset' }
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, Number.isFinite(v) ? Math.round(v) : lo))
export function reduce(s: State, a: Act): State {
  switch (a.type) {
    case 'type': return { ...s, type: a.v }
    case 'focus': return { ...s, focus: a.v }
    case 'order': return { ...s, order: clamp(a.v, 10, 5000) }
    case 'commission': return { ...s, commission: clamp(a.v, 0, 30) }
    case 'refund': return { ...s, refund: clamp(a.v, 0, 100) }
    case 'rc': return { ...s, refundCommission: !s.refundCommission }
    case 'reset': return initialState()
  }
}
const r2 = (n: number) => Math.round(n * 100) / 100
export function plan(s: State) {
  const all = [...BY_TYPE[s.type], ...COMMON]
  const first = all.filter((m) => m.side === s.focus || m.side === 'both').map((m) => m.name)
  const later = all.filter((m) => !first.includes(m.name)).map((m) => m.name)
  const commission = r2((s.order * s.commission) / 100)
  const refund = r2((s.order * s.refund) / 100)
  const commissionBack = s.refundCommission ? r2((refund * s.commission) / 100) : 0
  const vendor = r2(s.order - commission - refund + commissionBack)
  const platform = r2(commission - commissionBack)
  const buyer = r2(s.order - refund)
  const brief = `Marketplace brief (illustrative, from the Marketplace Planner)\nModel: ${TYPES.find((t) => t.id === s.type)!.label}; first release proves the ${s.focus} side.\nIn the first release: ${first.join('; ')}.\nCommission and refund rules explored with example figures only.\nTell us about your market, sellers, buyers and payout needs.`
  return { first, later, onboarding: ONBOARD[s.type], commission, refund, commissionBack, vendor, platform, buyer, brief }
}
