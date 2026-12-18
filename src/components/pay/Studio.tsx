'use client'

import { useMemo, useReducer, type ReactNode } from 'react'
import { RATES, SIGNALS, books, brief, dunning, initialState, reduce, risk, type Currency, type Method } from '@/data/pay/studio'
import { UseBrief } from '@/components/service/UseBrief'

/* Payments Console: a made-up payment, its risk decision, routing, refund, settlement and reconciliation. No provider, card or money. */
const Cap = ({ children }: { children: ReactNode }) => <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">{children}</p>
const box = 'rounded-xl border border-line bg-bg p-4'
const sel = 'w-full rounded-lg border border-line bg-bg px-3 py-2.5 text-[13px]'
const btn = 'cursor-pointer rounded-full border border-line px-4 py-2 text-[13px] font-semibold hover:border-ink/40 disabled:cursor-default disabled:text-muted'
const usd = (n: number) => n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

export default function Studio() {
  const [s, dispatch] = useReducer(reduce, undefined, initialState)
  const r = useMemo(() => risk(s), [s])
  const b = useMemo(() => books(s), [s])
  const d = useMemo(() => dunning(s.dunning), [s.dunning])
  const decisionTone = r.decision === 'Approve' ? 'text-accent' : ''
  return (
    <div className="overflow-hidden rounded-[20px] border border-line bg-surface shadow-[0_40px_120px_-60px_hsl(28_100%_55%/0.35)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-raised/60 px-4 py-3 md:px-5">
        <p className="text-[13px] font-semibold">Payments Console</p>
        <p data-synthetic className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">Synthetic customers and rates · no real card, provider or money</p>
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-2">
        <section aria-labelledby="pay-1" className="grid min-w-0 content-start gap-4 border-b border-line p-4 md:p-5 lg:border-r">
          <h3 id="pay-1" className="text-lg font-semibold tracking-tight">1 · A payment arrives</h3>
          <div className="grid grid-cols-2 gap-3">
            <label className="grid gap-1 text-[13px]"><span className="font-semibold">Amount</span><input data-amount type="number" min={1} max={5000} value={s.amount} onChange={(e) => dispatch({ type: 'amount', v: Number(e.target.value) })} className={sel} /></label>
            <label className="grid gap-1 text-[13px]"><span className="font-semibold">Currency</span><select data-currency value={s.currency} onChange={(e) => dispatch({ type: 'currency', v: e.target.value as Currency })} className={sel}>{(Object.keys(RATES) as Currency[]).map((c) => <option key={c} value={c}>{c}</option>)}</select></label>
          </div>
          <label className="grid gap-1 text-[13px]"><span className="font-semibold">Method</span><select data-method value={s.method} onChange={(e) => dispatch({ type: 'method', v: e.target.value as Method })} className={sel}><option value="card">Card</option><option value="bank">Bank transfer</option><option value="wallet">Wallet</option></select></label>
          <fieldset className="grid gap-1.5"><legend className="text-[13px] font-semibold">Risk signals</legend>
            {SIGNALS.map((g) => (
              <label key={g.id} className="flex cursor-pointer items-center gap-3 rounded-lg border border-line px-3 py-2 text-[13px] has-[:checked]:border-accent/80 has-[:checked]:bg-accent/10 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent">
                <input type="checkbox" data-signal={g.id} checked={s.signals[g.id]} onChange={() => dispatch({ type: 'signal', id: g.id })} className="accent-[hsl(28_100%_55%)]" />{g.label}
              </label>
            ))}
          </fieldset>
          <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-line px-3 py-2 text-[13px] has-[:checked]:border-accent/80 has-[:checked]:bg-accent/10 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent">
            <input type="checkbox" data-outage checked={s.outage} onChange={() => dispatch({ type: 'outage' })} className="accent-[hsl(28_100%_55%)]" />Gateway A is down (route to Gateway B)
          </label>
          <div className={box} data-risk={r.decision}>
            <Cap>Risk decision</Cap>
            <p className={`mt-1 text-3xl font-semibold tracking-tight ${decisionTone}`} data-decision>{r.decision}</p>
            <p className="font-mono text-[12px] text-muted">Score <span data-score>{r.score}</span> of 100 · {usd(r.usd)} USD at synthetic rate {RATES[s.currency]}</p>
            <p className="mt-1 text-[12px] text-muted">Below 30 approves, 30 to 59 goes to review, 60 or more declines. Your team sets the real rules.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" data-pay onClick={() => dispatch({ type: 'pay' })} className="cursor-pointer rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-bg">Send payment</button>
            <button type="button" data-refund onClick={() => dispatch({ type: 'refund' })} className={btn}>Refund latest</button>
            <button type="button" data-settle onClick={() => dispatch({ type: 'settle' })} className={btn}>Close settlement batch</button>
            <button type="button" data-reset onClick={() => dispatch({ type: 'reset' })} className="cursor-pointer text-[12px] text-muted underline underline-offset-4 hover:text-ink">Reset</button>
          </div>
        </section>

        <section aria-labelledby="pay-2" className="grid min-w-0 content-start gap-4 border-b border-line p-4 md:p-5">
          <h3 id="pay-2" className="text-lg font-semibold tracking-tight">2 · Ledger and reconciliation</h3>
          <ul data-ledger className="border-t border-line text-[13px]">
            {s.entries.length === 0 && <li className="border-b border-line py-2 text-muted">No payments yet. Send one on the left.</li>}
            {[...s.entries].reverse().map((e) => (
              <li key={e.id} data-entry={e.kind} data-status={e.status} className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-3 border-b border-line py-2">
                <span><span className="font-mono text-[11px] text-muted">#{e.id}</span> {e.label}<span className="block text-[12px] text-muted">{e.route} · {e.status}{e.batch ? ` · batch ${e.batch}` : e.status === 'captured' ? ' · awaiting settlement' : ''}{e.lag && !e.batch ? ' · after cut-off' : ''}</span></span>
                <span className="font-mono">{usd(e.usd)}</span>
                {e.status === 'in review' && <button type="button" data-approve={e.id} onClick={() => dispatch({ type: 'approve', id: e.id })} className="col-span-2 mt-1 w-fit cursor-pointer text-[12px] font-semibold underline decoration-accent underline-offset-4">Approve after review</button>}
              </li>
            ))}
          </ul>
          <div className={box} data-books>
            <Cap>Settled so far (USD)</Cap>
            <dl className="mt-2 grid gap-1 text-[13px]">
              <div className="flex justify-between"><dt className="text-muted">Gross payments</dt><dd data-v="gross" className="font-mono">{usd(b.gross)}</dd></div>
              <div className="flex justify-between"><dt className="text-muted">Refunds</dt><dd data-v="refunds" className="font-mono">{usd(b.refunds)}</dd></div>
              <div className="flex justify-between"><dt className="text-muted">Demo fee (1.5%, made up)</dt><dd data-v="fee" className="font-mono">{usd(-b.fee)}</dd></div>
              <div className="flex justify-between border-t border-line pt-1 font-semibold"><dt>Net payout</dt><dd data-v="net" className="font-mono">{usd(b.net)}</dd></div>
            </dl>
            <p data-reconcile className="mt-3 text-[12.5px] text-muted">
              {b.lagging.length ? `${b.lagging.length} refund recorded after the settlement cut-off: your ledger has it, the provider will report it in the next batch.` : b.pending.length ? `${b.pending.length} item${b.pending.length > 1 ? 's' : ''} awaiting the next settlement batch.` : b.inReview.length ? `${b.inReview.length} payment waiting for review.` : s.batches ? 'Ledger and provider report match.' : 'Nothing to reconcile yet.'}
            </p>
          </div>
          <div className={box}>
            <Cap>Failed renewal · what happens next</Cap>
            <label className="mt-2 grid gap-1 text-[13px]"><span className="font-semibold">The customer updates their card</span>
              <select data-dunning value={s.dunning} onChange={(e) => dispatch({ type: 'dunning', v: e.target.value as typeof s.dunning })} className={sel}><option value="first">Before the first retry</option><option value="second">Before the second retry</option><option value="never">Never</option></select></label>
            <ol data-dunning-steps className="mt-3 text-[13px]">
              {d.steps.map((x) => <li key={x.day} className="flex justify-between border-t border-line py-1.5"><span>Day {x.day}: {x.what}</span><span className="font-mono text-muted">{x.ok ? 'recovered' : ''}</span></li>)}
            </ol>
            <p className="mt-2 text-[12px] text-muted">Example schedule only. Real retry timing is set with you.</p>
          </div>
          <UseBrief brief={brief(s)} />
        </section>
      </div>
    </div>
  )
}
