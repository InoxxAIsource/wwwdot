'use client'

import { useMemo, useReducer, type ReactNode } from 'react'
import { ACTIONS, FAULTS, NETWORKS, PRIORITIES, STEPS, faultAllowed, initialState, reduce, trace } from '@/data/chain/studio'

/*
  Blockchain Transaction Studio. A transaction on a made-up network, stepped
  through compose, simulate, sign, broadcast, include, finalise and index.
  Synthetic data only: no wallet, node or chain is contacted.
*/
const Label = ({ children }: { children: ReactNode }) => <legend className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">{children}</legend>
const choice = 'flex cursor-pointer items-start gap-3 rounded-lg border border-line px-3 py-2.5 has-[:checked]:border-accent/80 has-[:checked]:bg-accent/10 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent'
const box = 'rounded-xl border border-line bg-bg p-4'
const mark = { done: '✓', failed: '×', active: '›', skipped: '–', pending: '·' } as const

export default function Studio() {
  const [s, dispatch] = useReducer(reduce, undefined, initialState)
  const t = useMemo(() => trace(s), [s])
  const faults = FAULTS.filter((f) => faultAllowed(f.id, s.action))
  return (
    <div className="overflow-hidden rounded-[20px] border border-line bg-surface shadow-[0_40px_120px_-60px_hsl(28_100%_55%/0.35)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-raised/60 px-4 py-3 md:px-5">
        <p className="text-[13px] font-semibold">Blockchain Transaction Studio</p>
        <p data-synthetic className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">Synthetic data · no real chain, wallet or funds</p>
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
        <form onSubmit={(e) => e.preventDefault()} aria-label="Compose a transaction" className="grid gap-6 border-b border-line p-4 md:p-5 lg:border-b-0 lg:border-r">
          <fieldset className="grid gap-1.5">
            <Label>1 · Action</Label>
            {ACTIONS.map((x) => (
              <label key={x.id} className={choice}>
                <input type="radio" name="tx-action" data-action={x.id} checked={s.action === x.id} onChange={() => dispatch({ type: 'action', id: x.id })} className="mt-1 accent-[hsl(28_100%_55%)]" />
                <span><span className="block text-[13px] font-semibold">{x.label}</span><span className="block text-[12px] leading-snug text-muted">{x.hint}</span></span>
              </label>
            ))}
          </fieldset>
          <fieldset className="grid gap-1.5">
            <Label>2 · Network</Label>
            {NETWORKS.map((x) => (
              <label key={x.id} className={choice}>
                <input type="radio" name="tx-network" data-network={x.id} checked={s.network === x.id} onChange={() => dispatch({ type: 'network', id: x.id })} className="mt-1 accent-[hsl(28_100%_55%)]" />
                <span><span className="block text-[13px] font-semibold">{x.label}</span><span className="block text-[12px] leading-snug text-muted">{x.hint}</span></span>
              </label>
            ))}
          </fieldset>
          <fieldset className="grid gap-1.5">
            <Label>3 · Fee priority</Label>
            <div className="grid grid-cols-3 gap-1.5">
              {PRIORITIES.map((x) => (
                <label key={x.id} className={`${choice} justify-center`}>
                  <input type="radio" name="tx-priority" data-priority={x.id} checked={s.priority === x.id} onChange={() => dispatch({ type: 'priority', id: x.id })} className="sr-only" />
                  <span className="text-[13px] font-semibold">{x.label}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset className="grid gap-1.5">
            <Label>4 · Inject a fault</Label>
            <select aria-label="Fault to inject" data-fault value={s.fault} onChange={(e) => dispatch({ type: 'fault', id: e.target.value as typeof s.fault })} className="rounded-lg border border-line bg-bg px-3 py-2.5 text-[13px]">
              {faults.map((f) => <option key={f.id} value={f.id}>{f.label}</option>)}
            </select>
            <p className="text-[12px] leading-snug text-muted">Real systems fail in specific ways. Pick one to see where it is caught and what it costs.</p>
          </fieldset>
        </form>

        <div className="min-w-0 p-4 md:p-5">
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" data-next onClick={() => dispatch({ type: 'next' })} disabled={t.finished} className="cursor-pointer rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-bg disabled:cursor-default disabled:bg-ink/10 disabled:text-muted">Next step</button>
            <button type="button" data-run onClick={() => dispatch({ type: 'run' })} className="cursor-pointer rounded-full border border-line px-5 py-2.5 text-sm font-semibold hover:border-ink/40">Run all steps</button>
            <button type="button" data-reset onClick={() => dispatch({ type: 'reset' })} className="cursor-pointer text-[12px] text-muted underline underline-offset-4 hover:text-ink">Reset</button>
            <p role="status" aria-live="polite" data-outcome={t.outcome} className="ml-auto font-mono text-[11px] uppercase tracking-[0.18em] text-muted">Outcome: <span className="text-ink">{t.outcome}</span></p>
          </div>

          <ol data-steps className="mt-4 border-t border-line">
            {t.steps.map((st, i) => (
              <li key={st.name} data-step={st.name} data-status={st.status} className={`grid grid-cols-[1.5rem_6.5rem_minmax(0,1fr)] items-baseline gap-2 border-b border-line py-2.5 text-[13px] ${st.status === 'pending' || st.status === 'skipped' ? 'text-muted' : ''}`}>
                <span aria-hidden="true" className={`font-mono ${st.status === 'failed' ? 'text-accent' : st.status === 'done' ? 'text-accent' : ''}`}>{mark[st.status]}</span>
                <span className="font-semibold"><span className="mr-1.5 font-mono text-[10px] text-muted">0{i + 1}</span>{st.name}</span>
                <span className="leading-snug text-muted">{st.detail}<span className="sr-only"> ({st.status})</span></span>
              </li>
            ))}
          </ol>

          {t.failure && (
            <div data-failure className="mt-4 rounded-xl border border-accent/60 bg-accent/10 p-4 text-[13px] leading-relaxed">
              <p className="font-semibold">{t.failure.reason}</p>
              <p className="mt-1.5 text-muted"><span className="font-semibold text-ink">What happens: </span>{t.failure.response}</p>
              <p className="mt-1.5 text-muted"><span className="font-semibold text-ink">What catches it: </span>{t.failure.catches}</p>
            </div>
          )}

          <div className="mt-4 grid grid-cols-[minmax(0,1fr)] gap-3 md:grid-cols-2">
            <div className={box}>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Decoded call</p>
              <p className="mt-2 break-words font-mono text-[12.5px]">{t.action.call}</p>
              <dl className="mt-3 space-y-1 text-[12.5px] text-muted">
                <div className="flex justify-between gap-3"><dt>Network model</dt><dd className="text-right">{t.network.model}</dd></div>
                <div className="flex justify-between gap-3"><dt>Synthetic gas units</dt><dd data-gas className="font-mono">{t.gas.toLocaleString('en-US')}</dd></div>
                <div className="flex justify-between gap-3"><dt>Fee estimate</dt><dd data-fee className="font-mono">{t.fee} SFU</dd></div>
                <div className="flex justify-between gap-3"><dt>Fee spent so far</dt><dd data-fee-spent className="font-mono">{t.feeSpent} SFU</dd></div>
                <div className="flex justify-between gap-3"><dt>Transaction id</dt><dd className="font-mono">{t.hash}</dd></div>
              </dl>
              <p className="mt-2 text-[11px] leading-snug text-muted">SFU is a made-up unit for this demonstration.</p>
            </div>
            <div className={box}>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">{t.stateChanged ? 'State after the transaction' : 'State before the transaction'}</p>
              <dl data-state className="mt-2 space-y-1 text-[13px]">
                {t.stateRows.map(([k, v]) => <div key={k} className="flex justify-between gap-3"><dt className="text-muted">{k}</dt><dd className="font-mono">{v}</dd></div>)}
              </dl>
              <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Events emitted</p>
              <ul data-events className="mt-1 font-mono text-[12.5px]">{t.events.length ? t.events.map((e) => <li key={e}>{e}</li>) : <li className="text-muted">None yet</li>}</ul>
              <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">App database</p>
              <p data-indexed={t.indexed} className="mt-1 text-[12.5px] text-muted">{t.indexed ? `Row stored: ${t.action.event} · ${t.hash}` : 'No row yet. The app only shows what the indexer has read.'}</p>
            </div>
          </div>
          <p className="mt-3 text-[12px] text-muted">{STEPS.length} stages. A real project tests each one, including the failures.</p>
        </div>
      </div>
    </div>
  )
}
