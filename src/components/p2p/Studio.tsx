'use client'

import { useMemo, useReducer, type ReactNode } from 'react'
import { LIMITS, METHODS, STAGES, TIERS, initialState, plan, reduce } from '@/data/p2p/studio'
import { UseBrief } from '@/components/service/UseBrief'

/* P2P Trade Desk: place an order against made-up merchants and watch escrow, disputes and limits. No real trade. */
const Cap = ({ children }: { children: ReactNode }) => <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">{children}</p>
const choice = 'flex cursor-pointer items-center justify-center rounded-lg border border-line px-2 py-2.5 text-[13px] font-semibold has-[:checked]:border-accent/80 has-[:checked]:bg-accent/10 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent'
const box = 'rounded-xl border border-line bg-bg p-4'
const btn = 'cursor-pointer rounded-full border border-line px-5 py-2.5 text-sm font-semibold hover:border-ink/40 disabled:cursor-default disabled:text-muted'

export default function Studio() {
  const [s, dispatch] = useReducer(reduce, undefined, initialState)
  const p = useMemo(() => plan(s), [s])
  const done = s.stage >= STAGES.length
  return (
    <div className="overflow-hidden rounded-[20px] border border-line bg-surface shadow-[0_40px_120px_-60px_hsl(28_100%_55%/0.35)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-raised/60 px-4 py-3 md:px-5">
        <p className="text-[13px] font-semibold">P2P Trade Desk</p>
        <p data-synthetic className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">Synthetic merchants and funds · no real trade, wallet or payment</p>
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
        <form onSubmit={(e) => e.preventDefault()} aria-label="Place an order" className="grid content-start gap-5 border-b border-line p-4 md:p-5 lg:border-b-0 lg:border-r">
          <fieldset className="grid gap-1.5"><legend className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">1 · I want to</legend>
            <div className="grid grid-cols-2 gap-1.5">{(['buy', 'sell'] as const).map((v) => <label key={v} className={choice}><input type="radio" name="p2p-side" data-side={v} checked={s.side === v} onChange={() => dispatch({ type: 'side', v })} className="sr-only" />{v === 'buy' ? 'Buy SYN-USDT' : 'Sell SYN-USDT'}</label>)}</div></fieldset>
          <div className="grid gap-1.5">
            <label htmlFor="p2p-amount" className="flex justify-between text-[13px]"><span className="font-semibold">2 · Amount (SYN-USDT)</span><output htmlFor="p2p-amount" className="font-mono text-muted">{s.amount.toLocaleString('en-US')}</output></label>
            <input id="p2p-amount" type="range" min={10} max={6000} step={10} value={s.amount} onChange={(e) => dispatch({ type: 'amount', v: Number(e.target.value) })} className="w-full accent-[hsl(28_100%_55%)]" />
          </div>
          <fieldset className="grid gap-1.5"><legend className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">3 · Payment method</legend>
            <div className="grid grid-cols-3 gap-1.5">{METHODS.map((m) => <label key={m.id} className={choice}><input type="radio" name="p2p-method" data-method={m.id} checked={s.method === m.id} onChange={() => dispatch({ type: 'method', v: m.id })} className="sr-only" />{m.label}</label>)}</div></fieldset>
          <fieldset className="grid gap-1.5"><legend className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">4 · Your verification tier</legend>
            <div className="grid grid-cols-3 gap-1.5">{TIERS.map((t) => <label key={t.id} className={`${choice} flex-col`}><input type="radio" name="p2p-tier" data-tier={t.id} checked={s.tier === t.id} onChange={() => dispatch({ type: 'tier', v: t.id })} className="sr-only" /><span>{t.label}</span><span className="text-[11px] font-normal text-muted">limit {LIMITS[t.id].toLocaleString('en-US')}</span></label>)}</div></fieldset>
        </form>

        <div className="min-w-0 p-4 md:p-5">
          <div role="status" aria-live="polite" data-outcome={p.outcome} className="flex flex-wrap items-baseline justify-between gap-3">
            <p className="text-2xl font-semibold tracking-tight">{p.outcome}</p>
            {p.match && !p.blocked && <p className="font-mono text-[12px] text-muted">{p.match.name} · {p.match.price.toFixed(2)} each · {p.match.rate}% completed</p>}
          </div>
          {p.blocked && <p data-blocked className="mt-3 rounded-lg border border-accent/60 bg-accent/10 px-3 py-2 text-[13px]">{p.blocked}</p>}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button type="button" data-next onClick={() => dispatch({ type: 'next' })} disabled={!!p.blocked || done || !!s.dispute} className="cursor-pointer rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-bg disabled:cursor-default disabled:bg-ink/10 disabled:text-muted">{s.stage === 0 ? 'Place order' : 'Next step'}</button>
            <button type="button" data-dispute onClick={() => dispatch({ type: 'dispute' })} disabled={s.stage < 4 || done || !!s.dispute} className={btn}>Raise a dispute</button>
            <button type="button" data-reset onClick={() => dispatch({ type: 'reset' })} className="cursor-pointer text-[12px] text-muted underline underline-offset-4 hover:text-ink">Reset</button>
          </div>
          <ol data-steps className="mt-4 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3 lg:grid-cols-6">
            {p.steps.map((st, i) => (
              <li key={st.name} data-step={st.name} data-status={st.status} className="bg-surface px-3 py-3">
                <p className="font-mono text-[10px] text-muted">0{i + 1}</p>
                <p className="mt-1 text-[13px] font-semibold">{st.name}</p>
                <span aria-hidden="true" className={`mt-2 block h-1 rounded-full ${st.status === 'done' ? 'bg-accent' : st.status === 'active' || st.status === 'paused' ? 'bg-accent/50' : 'bg-ink/10'}`} />
                <span className="sr-only">{st.status}</span>
              </li>
            ))}
          </ol>
          {s.dispute === 'raised' && (
            <div data-moderator className={`${box} mt-4`}>
              <Cap>Moderator console · escrow is frozen</Cap>
              <ul className="mt-2 space-y-1 text-[13px] text-muted"><li>Evidence from buyer: payment receipt (example)</li><li>Evidence from seller: bank statement (example)</li><li>Time limit: set by your policy</li></ul>
              <div className="mt-3 flex flex-wrap gap-2">
                <button type="button" data-resolve="release" onClick={() => dispatch({ type: 'resolve', v: 'release' })} className={btn}>Release to buyer</button>
                <button type="button" data-resolve="refund" onClick={() => dispatch({ type: 'resolve', v: 'refund' })} className={btn}>Return to seller</button>
              </div>
            </div>
          )}
          <div className="mt-4 grid grid-cols-[minmax(0,1fr)] gap-3 md:grid-cols-2">
            <div className={box}><Cap>Audit trail</Cap>
              <ul data-log className="mt-2 space-y-1 text-[12.5px]">{p.log.length ? p.log.map((l) => <li key={l}>{l}</li>) : <li className="text-muted">Nothing yet.</li>}</ul></div>
            <div className={box}><Cap>Monitoring and limits</Cap>
              <ul data-flags className="mt-2 space-y-1 text-[12.5px] text-muted">{p.flags.length ? p.flags.map((f) => <li key={f}>{f}</li>) : <li>No flags for this trade.</li>}</ul>
              {p.match && !p.blocked && <p className="mt-2 font-mono text-[12px]">Total: <span data-total>{p.total.toFixed(2)}</span> SYN-FIAT</p>}</div>
          </div>
          <UseBrief brief={p.brief} />
        </div>
      </div>
    </div>
  )
}
