'use client'

import { useMemo, useReducer, type ReactNode } from 'react'
import { LOAN, POOL, TOLERANCES, curve, initialState, loan, reduce, swap } from '@/data/defi/studio'

/*
  DeFi Protocol Simulator: a constant-product pool and a collateralised loan,
  both made up. Move the sliders to see price impact, health factor and what a
  liquidation would do. No chain, feed or wallet is involved.
*/
const f0 = (n: number) => Math.round(n).toLocaleString('en-US')
const f2 = (n: number) => n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const pct = (n: number) => `${(n * 100).toFixed(2)}%`
const box = 'rounded-xl border border-line bg-bg p-4'
const Cap = ({ children }: { children: ReactNode }) => <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">{children}</p>
const Row = ({ k, v, d }: { k: string; v: ReactNode; d?: string }) => <div className="flex justify-between gap-3 text-[13px]"><dt className="text-muted">{k}</dt><dd data-v={d} className="text-right font-mono">{v}</dd></div>

function Slider({ id, label, min, max, step, value, onChange, unit }: { id: string; label: string; min: number; max: number; step: number; value: number; onChange: (v: number) => void; unit?: string }) {
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="flex justify-between text-[13px]"><span className="font-semibold">{label}</span><output htmlFor={id} className="font-mono text-muted">{f0(value)}{unit}</output></label>
      <input id={id} type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} className="w-full accent-[hsl(28_100%_55%)]" />
    </div>
  )
}

export default function Studio() {
  const [s, dispatch] = useReducer(reduce, undefined, initialState)
  const sw = useMemo(() => swap(s.swapIn, s.tolerance), [s.swapIn, s.tolerance])
  const ln = useMemo(() => loan(s), [s])
  const pts = useMemo(() => curve(), [])
  const W = 320, H = 190, P = 22
  const maxY = pts[0][1]
  const sx = (v: number) => P + ((v - 0.5 * POOL.x) / (1.5 * POOL.x)) * (W - 2 * P)
  const sy = (v: number) => H - P - (v / maxY) * (H - 2 * P)
  const path = pts.map(([a, b], i) => `${i ? 'L' : 'M'}${sx(a).toFixed(1)} ${sy(b).toFixed(1)}`).join(' ')
  const hfShown = ln.hf === Infinity ? '∞' : ln.hf.toFixed(2)
  const gauge = ln.hf === Infinity ? 100 : Math.max(0, Math.min(100, (ln.hf / 2) * 100))
  const tone = ln.status === 'Healthy' ? 'bg-accent' : ln.status === 'Watch' ? 'bg-accent/70' : 'bg-ink'

  return (
    <div className="overflow-hidden rounded-[20px] border border-line bg-surface shadow-[0_40px_120px_-60px_hsl(28_100%_55%/0.35)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-raised/60 px-4 py-3 md:px-5">
        <p className="text-[13px] font-semibold">DeFi Protocol Simulator</p>
        <p data-synthetic className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">Synthetic tokens · no real pool, price feed or funds</p>
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-2">
        {/* Pool */}
        <section aria-labelledby="sim-pool" className="grid min-w-0 content-start gap-4 border-b border-line p-4 md:p-5 lg:border-r">
          <h3 id="sim-pool" className="text-lg font-semibold tracking-tight">1 · Liquidity pool swap</h3>
          <p className="text-[12.5px] leading-snug text-muted">Constant-product pool of SYN-A and SYN-B: reserves {f0(POOL.x)} and {f0(POOL.y)}, fee {pct(POOL.fee)}.</p>
          <Slider id="sim-swap" label="Swap in (SYN-A)" min={0} max={400000} step={1000} value={s.swapIn} onChange={(v) => dispatch({ type: 'swapIn', v })} />
          <fieldset className="grid gap-1.5">
            <legend className="text-[13px] font-semibold">Slippage tolerance</legend>
            <div className="grid grid-cols-4 gap-1.5">
              {TOLERANCES.map((t) => (
                <label key={t} className="flex cursor-pointer items-center justify-center rounded-lg border border-line px-2 py-2 text-[12.5px] has-[:checked]:border-accent/80 has-[:checked]:bg-accent/10 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent">
                  <input type="radio" name="sim-tol" data-tol={t} checked={s.tolerance === t} onChange={() => dispatch({ type: 'tolerance', v: t })} className="sr-only" />{(t * 100).toFixed(1)}%
                </label>
              ))}
            </div>
          </fieldset>
          <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Pool curve with the pool's position before and after the swap" className="w-full rounded-xl border border-line bg-bg">
            <path d={path} fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="2" />
            <circle cx={sx(POOL.x)} cy={sy(POOL.y)} r="5" className="fill-ink" />
            <text x={sx(POOL.x) + 8} y={sy(POOL.y) - 8} fontSize="7" className="fill-current font-mono" opacity="0.7">now</text>
            {s.swapIn > 0 && <circle cx={sx(sw.newX)} cy={sy(sw.newY)} r="5" className="fill-accent" />}
            {s.swapIn > 0 && <text x={sx(sw.newX) + 8} y={sy(sw.newY) + 14} fontSize="7" className="fill-accent font-mono">after</text>}
            <text x={P} y={H - 6} fontSize="6.5" className="fill-current font-mono" opacity="0.6">SYN-A in pool →</text>
          </svg>
          <dl data-swap className={`${box} grid gap-1.5`} data-reverts={sw.reverts}>
            <Row k="You receive (SYN-B)" v={s.swapIn > 0 ? f2(sw.out) : '0.00'} d="out" />
            <Row k="Price impact incl. fee" v={pct(sw.impact)} d="impact" />
            <Row k="Execution price" v={f2(sw.execPrice)} d="price" />
            <Row k="Fee paid (SYN-A)" v={f2(sw.feePaid)} d="fee" />
            <Row k="Minimum you will accept" v={f2(sw.minOut)} d="min" />
          </dl>
          <p role="status" aria-live="polite" data-swap-status className={`rounded-lg border px-3 py-2 text-[12.5px] ${sw.reverts ? 'border-accent/60 bg-accent/10' : 'border-line text-muted'}`}>
            {s.swapIn === 0 ? 'Enter an amount to see the result.' : sw.reverts ? 'This swap would revert: the price moves more than your tolerance. Large trades in a small pool cost more.' : 'Within your tolerance. The swap would execute.'}
          </p>
        </section>

        {/* Lending */}
        <section aria-labelledby="sim-loan" className="grid min-w-0 content-start gap-4 border-b border-line p-4 md:p-5">
          <h3 id="sim-loan" className="text-lg font-semibold tracking-tight">2 · Collateralised loan</h3>
          <p className="text-[12.5px] leading-snug text-muted">Deposit SYN-A as collateral (price {f2(LOAN.price)} SYN-USD), borrow SYN-USD. Limit {LOAN.ltv * 100}% of value; liquidation threshold {LOAN.threshold * 100}%.</p>
          <Slider id="sim-coll" label="Collateral (SYN-A)" min={0} max={5000} step={50} value={s.collateral} onChange={(v) => dispatch({ type: 'collateral', v })} />
          <Slider id="sim-borrow" label="Borrowed (SYN-USD)" min={0} max={8000} step={50} value={s.borrow} onChange={(v) => dispatch({ type: 'borrow', v })} />
          <Slider id="sim-shock" label="Collateral price move" min={-60} max={20} step={1} value={s.shock} onChange={(v) => dispatch({ type: 'shock', v })} unit="%" />
          <div className={box} data-loan data-status={ln.status}>
            <div className="flex items-baseline justify-between">
              <div><Cap>Health factor</Cap><p data-hf className="mt-1 text-3xl font-semibold tracking-tight">{hfShown}</p></div>
              <p role="status" aria-live="polite" data-loan-status className="font-mono text-[12px] uppercase tracking-[0.16em]">{ln.status}</p>
            </div>
            <div aria-hidden="true" className="mt-3 h-2 overflow-hidden rounded-full bg-ink/10"><div className={`h-full ${tone}`} style={{ width: `${gauge}%` }} /></div>
            <p className="mt-1 text-[11px] text-muted">Below 1.00 the position can be liquidated.</p>
            <dl className="mt-3 grid gap-1.5">
              <Row k="Price used" v={`${f2(ln.price)} SYN-USD`} d="price" />
              <Row k="Most you could borrow" v={f0(ln.maxBorrow)} d="max" />
              <Row k="Liquidation price" v={ln.liqPrice > 0 ? f2(ln.liqPrice) : '–'} d="liqprice" />
            </dl>
            {ln.limited && <p data-guard-note className="mt-3 rounded-lg border border-line px-3 py-2 text-[12px] text-muted">The deviation guard held the price at the lowest accepted value ({f2(ln.price)}) instead of the raw move.</p>}
            {ln.rejects.length > 0 && <ul data-rejects className="mt-3 space-y-1 rounded-lg border border-accent/60 bg-accent/10 px-3 py-2 text-[12.5px]">{ln.rejects.map((r) => <li key={r}>Borrow rejected: {r}</li>)}</ul>}
          </div>
          {ln.liq && (
            <div data-liquidation className={box}>
              <Cap>If a liquidator acts now</Cap>
              <dl className="mt-2 grid gap-1.5">
                <Row k="Debt repaid (50% close factor)" v={f0(ln.liq.repay)} d="repay" />
                <Row k={`Collateral seized (+${LOAN.penalty * 100}% penalty)`} v={f2(ln.liq.seized)} d="seized" />
                <Row k="Collateral left" v={f2(ln.liq.collateralLeft)} />
                <Row k="Health factor after" v={ln.liq.hfAfter === Infinity ? '∞' : ln.liq.hfAfter.toFixed(2)} d="hfafter" />
              </dl>
            </div>
          )}
        </section>
      </div>

      {/* Controls */}
      <section aria-labelledby="sim-ctl" className="border-t-0 p-4 md:p-5">
        <h3 id="sim-ctl" className="text-lg font-semibold tracking-tight">3 · Risk controls</h3>
        <p className="mt-1 text-[12.5px] text-muted">Switch each safeguard to see what it changes in the loan above.</p>
        <div className="mt-3 grid grid-cols-[minmax(0,1fr)] gap-2 md:grid-cols-3">
          {([
            ['guard', 'Price deviation guard', `Limits how far one price update can move the price used (${LOAN.guard * 100}%).`],
            ['cap', 'Borrow cap', `Rejects borrowing above ${f0(LOAN.cap)} SYN-USD for this pool.`],
            ['paused', 'Pause new borrowing', 'An emergency switch. Repayments and liquidations stay available.'],
          ] as const).map(([k, l, d]) => (
            <label key={k} className="flex cursor-pointer items-start gap-3 rounded-lg border border-line px-3 py-2.5 has-[:checked]:border-accent/80 has-[:checked]:bg-accent/10 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent">
              <input type="checkbox" data-control={k} checked={s[k]} onChange={() => dispatch({ type: 'toggle', k })} className="mt-1 accent-[hsl(28_100%_55%)]" />
              <span><span className="block text-[13px] font-semibold">{l}</span><span className="block text-[12px] leading-snug text-muted">{d}</span></span>
            </label>
          ))}
        </div>
        <button type="button" data-reset onClick={() => dispatch({ type: 'reset' })} className="mt-4 cursor-pointer text-[12px] text-muted underline underline-offset-4 hover:text-ink">Reset the simulator</button>
      </section>
    </div>
  )
}
