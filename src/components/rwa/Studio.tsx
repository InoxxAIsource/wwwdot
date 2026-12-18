'use client'

import { useMemo, useReducer, type ReactNode } from 'react'
import { INVESTORS, MAX_HOLDERS, RULES, SUPPLY, check, initialState, lifecycle, reduce } from '@/data/rwa/studio'

/*
  RWA Tokenization Lifecycle Studio: a made-up property token with transfer
  rules, a cap table, an income distribution and a compliance summary. No
  property, person, wallet or chain is real.
*/
const nm = (id: string) => INVESTORS.find((i) => i.id === id)!.name
const money = (cents: number) => (cents / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const Cap = ({ children }: { children: ReactNode }) => <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">{children}</p>
const box = 'rounded-xl border border-line bg-bg p-4'
const sel = 'w-full rounded-lg border border-line bg-bg px-3 py-2.5 text-[13px]'

export default function Studio() {
  const [s, dispatch] = useReducer(reduce, undefined, initialState)
  const lc = useMemo(() => lifecycle(s), [s])
  const preview = useMemo(() => check(s), [s])
  const last = s.dists[s.dists.length - 1]
  return (
    <div className="overflow-hidden rounded-[20px] border border-line bg-surface shadow-[0_40px_120px_-60px_hsl(28_100%_55%/0.35)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-raised/60 px-4 py-3 md:px-5">
        <p className="text-[13px] font-semibold">RWA Tokenization Lifecycle Studio</p>
        <p data-synthetic className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">Synthetic asset and investors · not legal, tax or investment advice</p>
      </div>

      <ol data-lifecycle className="grid grid-cols-2 gap-px border-b border-line bg-line sm:grid-cols-3 lg:grid-cols-6">
        {lc.stages.map((st, i) => (
          <li key={st.name} data-stage={st.name} data-state={st.state} className="bg-surface px-4 py-3">
            <p className="flex items-baseline justify-between"><span className="text-[13px] font-semibold">{st.name}</span><span className="font-mono text-[10px] text-muted">0{i + 1}</span></p>
            <span aria-hidden="true" className={`mt-2 block h-1 rounded-full ${st.state === 'done' ? 'bg-accent' : st.state === 'active' ? 'bg-accent/50' : 'bg-ink/10'}`} />
            <p className="mt-2 text-[11.5px] leading-snug text-muted">{st.note}</p>
          </li>
        ))}
      </ol>

      <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="grid content-start gap-6 border-b border-line p-4 md:p-5 lg:border-b-0 lg:border-r">
          <fieldset className="grid gap-1.5">
            <legend className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Transfer rules (enforced in the token)</legend>
            {RULES.map((r) => (
              <label key={r.id} className="flex cursor-pointer items-start gap-3 rounded-lg border border-line px-3 py-2.5 has-[:checked]:border-accent/80 has-[:checked]:bg-accent/10 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent">
                <input type="checkbox" data-rule={r.id} checked={s.rules[r.id]} onChange={() => dispatch({ type: 'rule', id: r.id })} className="mt-1 accent-[hsl(28_100%_55%)]" />
                <span><span className="block text-[13px] font-semibold">{r.label}</span><span className="block text-[12px] leading-snug text-muted">{r.hint}</span></span>
              </label>
            ))}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button type="button" data-time onClick={() => dispatch({ type: 'time' })} disabled={s.lockupOver} className="cursor-pointer rounded-full border border-line px-4 py-2 text-[12.5px] font-semibold hover:border-ink/40 disabled:cursor-default disabled:text-muted">Move past the lock-up date</button>
              <p data-lockup className="text-[12px] text-muted">{s.lockupOver ? 'Lock-up has ended.' : 'Lock-up is in effect.'}</p>
            </div>
          </fieldset>

          <form onSubmit={(e) => e.preventDefault()} aria-label="Attempt a transfer" className="grid gap-3">
            <Cap>Attempt a transfer</Cap>
            <label className="grid gap-1 text-[13px]"><span className="font-semibold">From</span>
              <select data-from value={s.from} onChange={(e) => dispatch({ type: 'from', id: e.target.value })} className={sel}>{INVESTORS.map((i) => <option key={i.id} value={i.id}>{i.name} ({s.balances[i.id]} tokens)</option>)}</select></label>
            <label className="grid gap-1 text-[13px]"><span className="font-semibold">To</span>
              <select data-to value={s.to} onChange={(e) => dispatch({ type: 'to', id: e.target.value })} className={sel}>{INVESTORS.map((i) => <option key={i.id} value={i.id}>{i.name} · {i.note}</option>)}</select></label>
            <label className="grid gap-1 text-[13px]"><span className="font-semibold">Tokens</span>
              <input data-qty type="number" inputMode="numeric" min={1} step={1} value={s.qty} onChange={(e) => dispatch({ type: 'qty', v: Number(e.target.value) })} className={sel} /></label>
            <p data-preview role="status" aria-live="polite" className={`rounded-lg border px-3 py-2 text-[12.5px] ${preview.length ? 'border-accent/60 bg-accent/10' : 'border-line text-muted'}`}>
              {preview.length ? `Would be refused: ${preview.join('; ')}.` : 'Would be allowed by every active rule.'}
            </p>
            <button type="button" data-attempt onClick={() => dispatch({ type: 'attempt' })} className="w-fit cursor-pointer rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-bg">Submit transfer</button>
          </form>
        </div>

        <div className="min-w-0 p-4 md:p-5">
          <div className={box}>
            <Cap>Cap table · Harbour Court Unit 12 token (synthetic) · {SUPPLY.toLocaleString('en-US')} tokens</Cap>
            <table data-captable className="mt-2 w-full text-[13px]">
              <thead className="sr-only"><tr><th>Holder</th><th>Tokens</th><th>Share</th></tr></thead>
              <tbody>
                {INVESTORS.map((i) => (
                  <tr key={i.id} data-holder={i.id} className="border-t border-line first:border-t-0">
                    <td className="py-1.5 pr-2">{i.name}</td>
                    <td data-balance className="py-1.5 text-right font-mono">{s.balances[i.id]}</td>
                    <td className="w-16 py-1.5 text-right font-mono text-muted">{((s.balances[i.id] / SUPPLY) * 100).toFixed(0)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-2 text-[11.5px] text-muted">Holders: <span data-holders>{lc.holders}</span> of {MAX_HOLDERS} permitted when the cap rule is on.</p>
          </div>

          <div className="mt-4">
            <Cap>Transfer ledger</Cap>
            <ul data-ledger className="mt-2 border-t border-line text-[12.5px]">
              {s.log.length === 0 && <li className="border-b border-line py-2 text-muted">No transfers yet. Submit one on the left.</li>}
              {[...s.log].reverse().map((l) => (
                <li key={l.n} data-entry data-allowed={l.allowed} className="border-b border-line py-2">
                  <span className="font-mono text-[11px] text-muted">#{l.n}</span> {nm(l.from)} → {nm(l.to)}, {l.qty} tokens: <strong className="font-semibold">{l.allowed ? 'Allowed' : 'Refused'}</strong>
                  {!l.allowed && <span className="block text-muted">{l.reasons.join('; ')}</span>}
                </li>
              ))}
            </ul>
          </div>

          <div className={`${box} mt-4`}>
            <Cap>Income distribution</Cap>
            <div className="mt-2 flex flex-wrap items-end gap-3">
              <label className="grid gap-1 text-[13px]"><span className="font-semibold">Income to distribute (SYN-USD)</span>
                <input data-income type="number" min={0} step={100} value={s.income} onChange={(e) => dispatch({ type: 'income', v: Number(e.target.value) })} className={`${sel} w-44`} /></label>
              <button type="button" data-distribute onClick={() => dispatch({ type: 'distribute' })} className="cursor-pointer rounded-full border border-line px-5 py-2.5 text-sm font-semibold hover:border-ink/40">Distribute to holders</button>
            </div>
            {last ? (
              <div data-distribution className="mt-3">
                <p className="text-[12px] text-muted">Distribution {last.n}: shared by token count, in cents, with leftover cents assigned so the total matches exactly.</p>
                <ul className="mt-1 text-[13px]">
                  {last.rows.map((r) => <li key={r.id} data-payout={r.id} className="flex justify-between border-t border-line py-1"><span>{nm(r.id)}</span><span className="font-mono">{money(r.cents)}</span></li>)}
                  <li className="flex justify-between border-t border-ink/40 py-1 font-semibold"><span>Total</span><span data-total className="font-mono">{money(last.rows.reduce((a, r) => a + r.cents, 0))}</span></li>
                </ul>
              </div>
            ) : <p className="mt-3 text-[12px] text-muted">Nothing distributed yet.</p>}
          </div>

          <div data-report className={`${box} mt-4`}>
            <Cap>Reporting preview · read from the records above</Cap>
            <dl className="mt-2 grid gap-x-10 gap-y-1 text-[13px] sm:grid-cols-2">
              <div className="flex justify-between gap-3"><dt className="text-muted">Transfers attempted</dt><dd data-r="attempted" className="font-mono">{s.log.length}</dd></div>
              <div className="flex justify-between gap-3"><dt className="text-muted">Allowed</dt><dd data-r="allowed" className="font-mono">{lc.allowed}</dd></div>
              <div className="flex justify-between gap-3"><dt className="text-muted">Refused</dt><dd data-r="blocked" className="font-mono">{lc.blocked}</dd></div>
              <div className="flex justify-between gap-3"><dt className="text-muted">Income distributed (SYN-USD)</dt><dd data-r="distributed" className="font-mono">{lc.totalDistributed.toLocaleString('en-US')}</dd></div>
            </dl>
            {Object.keys(lc.reasons).length > 0 && <ul className="mt-2 text-[12px] text-muted">{Object.entries(lc.reasons).map(([r, n]) => <li key={r}>{n} × {r}</li>)}</ul>}
          </div>
          <button type="button" data-reset onClick={() => dispatch({ type: 'reset' })} className="mt-4 cursor-pointer text-[12px] text-muted underline underline-offset-4 hover:text-ink">Reset the studio</button>
        </div>
      </div>
    </div>
  )
}
