/*
  RWA Tokenization Lifecycle Studio rules. The asset, investors, balances and
  income are all made up: no real property, person, wallet or chain. Pure
  functions so the tests can check the transfer rules and the arithmetic.
*/
export type RuleId = 'kyc' | 'jurisdiction' | 'lockup' | 'holders' | 'share'
export const RULES: { id: RuleId; label: string; hint: string }[] = [
  { id: 'kyc', label: 'Recipient must be verified', hint: 'Identity checks completed by an approved provider.' },
  { id: 'jurisdiction', label: 'Recipient jurisdiction allowed', hint: 'Only holders in permitted jurisdictions, as set by counsel.' },
  { id: 'lockup', label: 'Lock-up period', hint: 'Investors cannot transfer until the lock-up ends. The issuer reserve is exempt.' },
  { id: 'holders', label: 'Maximum 4 holders', hint: 'A cap on the number of holders, if the structure requires one.' },
  { id: 'share', label: 'Maximum 40% per holder', hint: 'No single holder may end above this share.' },
]
export const MAX_HOLDERS = 4
export const MAX_SHARE = 0.4
export const SUPPLY = 1000

export type Investor = { id: string; name: string; verified: boolean; allowed: boolean; note: string }
export const INVESTORS: Investor[] = [
  { id: 'issuer', name: 'Issuer reserve', verified: true, allowed: true, note: 'Holds unsold tokens' },
  { id: 'a', name: 'Investor A', verified: true, allowed: true, note: 'Verified, permitted jurisdiction' },
  { id: 'b', name: 'Investor B', verified: true, allowed: true, note: 'Verified, permitted jurisdiction' },
  { id: 'c', name: 'Investor C', verified: false, allowed: true, note: 'Verification pending' },
  { id: 'd', name: 'Investor D', verified: true, allowed: false, note: 'Verified, restricted jurisdiction' },
  { id: 'e', name: 'Investor E', verified: true, allowed: true, note: 'Verified, permitted jurisdiction' },
  { id: 'f', name: 'Investor F', verified: true, allowed: true, note: 'Verified, permitted jurisdiction' },
]

export type LogEntry = { n: number; from: string; to: string; qty: number; allowed: boolean; reasons: string[] }
export type Distribution = { n: number; income: number; rows: { id: string; cents: number }[] }
export type State = {
  rules: Record<RuleId, boolean>
  lockupOver: boolean
  balances: Record<string, number>
  from: string
  to: string
  qty: number
  income: number
  log: LogEntry[]
  dists: Distribution[]
}
export const initialState = (): State => ({
  rules: { kyc: true, jurisdiction: true, lockup: true, holders: true, share: true },
  lockupOver: false,
  balances: { issuer: 300, a: 400, b: 300, c: 0, d: 0, e: 0, f: 0 },
  from: 'issuer', to: 'e', qty: 50, income: 10000, log: [], dists: [],
})

export type Act =
  | { type: 'rule'; id: RuleId }
  | { type: 'time' }
  | { type: 'from'; id: string }
  | { type: 'to'; id: string }
  | { type: 'qty'; v: number }
  | { type: 'income'; v: number }
  | { type: 'attempt' }
  | { type: 'distribute' }
  | { type: 'reset' }


/* Why a transfer would be refused. An empty list means it is allowed. */
export function check(s: State, from = s.from, to = s.to, qty = s.qty): string[] {
  const r: string[] = []
  const rec = INVESTORS.find((i) => i.id === to)!
  if (!Number.isInteger(qty) || qty <= 0) return ['Quantity must be a whole number above zero']
  if (from === to) r.push('Sender and recipient are the same')
  if ((s.balances[from] ?? 0) < qty) r.push('Sender does not hold enough tokens')
  if (s.rules.kyc && !rec.verified) r.push('Recipient has not completed verification')
  if (s.rules.jurisdiction && !rec.allowed) r.push('Recipient’s jurisdiction is not permitted')
  if (s.rules.lockup && !s.lockupOver && from !== 'issuer') r.push('Lock-up period has not ended')
  if (s.rules.holders && (s.balances[to] ?? 0) === 0 && Object.values(s.balances).filter((b) => b > 0).length >= MAX_HOLDERS && (s.balances[from] ?? 0) !== qty) r.push(`Would exceed ${MAX_HOLDERS} holders`)
  if (s.rules.share && ((s.balances[to] ?? 0) + qty) / SUPPLY > MAX_SHARE) r.push(`Recipient would hold more than ${MAX_SHARE * 100}%`)
  return r
}

/* Pro-rata split in cents, with the leftover cents given out by largest remainder so the total is exact. */
export function split(income: number, balances: Record<string, number>) {
  const total = Math.round(income * 100)
  const ids = Object.keys(balances).filter((k) => balances[k] > 0)
  const sum = ids.reduce((a, k) => a + balances[k], 0)
  const base = ids.map((id) => { const exact = (total * balances[id]) / sum; return { id, cents: Math.floor(exact), rem: exact - Math.floor(exact) } })
  let left = total - base.reduce((a, b) => a + b.cents, 0)
  for (const b of [...base].sort((x, y) => y.rem - x.rem)) { if (left <= 0) break; b.cents += 1; left -= 1 }
  return base.map(({ id, cents }) => ({ id, cents }))
}

export function reduce(s: State, a: Act): State {
  switch (a.type) {
    case 'rule': return { ...s, rules: { ...s.rules, [a.id]: !s.rules[a.id] } }
    case 'time': return { ...s, lockupOver: true }
    case 'from': return { ...s, from: a.id }
    case 'to': return { ...s, to: a.id }
    case 'qty': return { ...s, qty: Number.isFinite(a.v) ? Math.trunc(a.v) : 0 }
    case 'income': return { ...s, income: Math.max(0, Math.min(1_000_000, Math.round(Number.isFinite(a.v) ? a.v : 0))) }
    case 'attempt': {
      const reasons = check(s)
      const ok = reasons.length === 0
      const entry: LogEntry = { n: s.log.length + 1, from: s.from, to: s.to, qty: s.qty, allowed: ok, reasons }
      const balances = ok ? { ...s.balances, [s.from]: s.balances[s.from] - s.qty, [s.to]: (s.balances[s.to] ?? 0) + s.qty } : s.balances
      return { ...s, balances, log: [...s.log, entry] }
    }
    case 'distribute': {
      if (s.income <= 0) return s
      return { ...s, dists: [...s.dists, { n: s.dists.length + 1, income: s.income, rows: split(s.income, s.balances) }] }
    }
    case 'reset': return initialState()
  }
}

export const STAGES = ['Structure', 'Issue', 'Onboard', 'Transfer', 'Distribute', 'Report'] as const
export function lifecycle(s: State) {
  const verified = INVESTORS.filter((i) => i.verified).length
  const allowed = s.log.filter((l) => l.allowed).length
  const blocked = s.log.length - allowed
  const holders = Object.values(s.balances).filter((b) => b > 0).length
  const stages = [
    { name: 'Structure', state: 'done', note: 'Asset held by a legal entity defined by counsel' },
    { name: 'Issue', state: 'done', note: `${SUPPLY.toLocaleString('en-US')} tokens issued` },
    { name: 'Onboard', state: verified === INVESTORS.length ? 'done' : 'active', note: `${verified} of ${INVESTORS.length} verified` },
    { name: 'Transfer', state: s.log.length ? 'done' : 'active', note: `${allowed} allowed, ${blocked} blocked` },
    { name: 'Distribute', state: s.dists.length ? 'done' : 'pending', note: `${s.dists.length} distribution${s.dists.length === 1 ? '' : 's'}` },
    { name: 'Report', state: 'active', note: 'Reports read from the records above' },
  ] as const
  const reasons: Record<string, number> = {}
  for (const l of s.log) for (const r of l.reasons) reasons[r] = (reasons[r] ?? 0) + 1
  return { stages, allowed, blocked, holders, reasons, totalDistributed: s.dists.reduce((a, d) => a + d.income, 0) }
}
