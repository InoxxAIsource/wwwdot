/*
  DeFi Protocol Simulator rules. SYN-A, SYN-B and SYN-USD are made-up tokens in
  a made-up pool; nothing here reads a chain, a price feed or a wallet. Pure
  functions so the tests can check the arithmetic directly.
*/
export const POOL = { x: 1_000_000, y: 2_000_000, fee: 0.003 }
export const LOAN = { price: 2, ltv: 0.7, threshold: 0.8, penalty: 0.08, closeFactor: 0.5, guard: 0.3, cap: 5000 }
export const TOLERANCES = [0.001, 0.005, 0.01, 0.03] as const

export type State = {
  swapIn: number
  tolerance: (typeof TOLERANCES)[number]
  collateral: number
  borrow: number
  shock: number /* percent change of the collateral price, -60..+20 */
  guard: boolean
  cap: boolean
  paused: boolean
}
export const initialState = (): State => ({ swapIn: 5000, tolerance: 0.01, collateral: 1000, borrow: 1000, shock: 0, guard: true, cap: true, paused: false })

export type Act =
  | { type: 'swapIn'; v: number }
  | { type: 'tolerance'; v: State['tolerance'] }
  | { type: 'collateral'; v: number }
  | { type: 'borrow'; v: number }
  | { type: 'shock'; v: number }
  | { type: 'toggle'; k: 'guard' | 'cap' | 'paused' }
  | { type: 'reset' }

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, Number.isFinite(v) ? v : lo))
export function reduce(s: State, a: Act): State {
  switch (a.type) {
    case 'swapIn': return { ...s, swapIn: Math.round(clamp(a.v, 0, 400000)) }
    case 'tolerance': return { ...s, tolerance: a.v }
    case 'collateral': return { ...s, collateral: Math.round(clamp(a.v, 0, 5000)) }
    case 'borrow': return { ...s, borrow: Math.round(clamp(a.v, 0, 8000)) }
    case 'shock': return { ...s, shock: Math.round(clamp(a.v, -60, 20)) }
    case 'toggle': return { ...s, [a.k]: !s[a.k] }
    case 'reset': return initialState()
  }
}

export function swap(dx: number, tolerance: number) {
  const { x, y, fee } = POOL
  const dxNet = dx * (1 - fee)
  const out = dx > 0 ? y - (x * y) / (x + dxNet) : 0
  const spot = y / x
  const impact = dx > 0 ? 1 - out / dx / spot : 0
  return { out, spot, execPrice: dx > 0 ? out / dx : spot, impact, minOut: dx * spot * (1 - tolerance), reverts: dx > 0 && impact > tolerance, newX: x + dx, newY: y - out, feePaid: dx * fee }
}

export function loan(s: State) {
  const raw = LOAN.price * (1 + s.shock / 100)
  const floor = LOAN.price * (1 - LOAN.guard)
  const limited = s.guard && raw < floor
  const price = limited ? floor : raw
  const debt = s.borrow
  const hf = debt > 0 ? (s.collateral * price * LOAN.threshold) / debt : Infinity
  const maxBorrow = s.collateral * price * LOAN.ltv
  const rejects: string[] = []
  if (debt > maxBorrow + 1e-9) rejects.push('Above the loan-to-value limit')
  if (s.cap && debt > LOAN.cap) rejects.push('Above the pool’s borrow cap')
  if (s.paused && debt > 0) rejects.push('New borrowing is paused')
  const status = hf < 1 ? 'Liquidatable' : hf < 1.1 ? 'At risk' : hf < 1.5 ? 'Watch' : 'Healthy'
  let liq = null as null | { repay: number; seized: number; collateralLeft: number; debtLeft: number; hfAfter: number }
  if (hf < 1) {
    const repay = debt * LOAN.closeFactor
    const seized = Math.min(s.collateral, (repay * (1 + LOAN.penalty)) / price)
    const collateralLeft = s.collateral - seized
    const debtLeft = debt - repay
    liq = { repay, seized, collateralLeft, debtLeft, hfAfter: debtLeft > 0 ? (collateralLeft * price * LOAN.threshold) / debtLeft : Infinity }
  }
  const liqPrice = debt > 0 && s.collateral > 0 ? debt / (s.collateral * LOAN.threshold) : 0
  return { price, limited, hf, maxBorrow, rejects, status, liq, liqPrice, dropToLiq: liqPrice > 0 ? 1 - liqPrice / LOAN.price : 1 }
}

/* Points of the constant-product curve for the chart, in pool units. */
export function curve(n = 40) {
  const { x, y } = POOL
  const k = x * y
  return Array.from({ length: n + 1 }, (_, i) => { const px = x * (0.5 + (1.5 * i) / n); return [px, k / px] as const })
}
