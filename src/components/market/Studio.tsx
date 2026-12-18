'use client'

import { useMemo, useReducer, type ReactNode } from 'react'
import { TYPES, initialState, plan, reduce } from '@/data/market/studio'
import { UseBrief } from '@/components/service/UseBrief'

/* Marketplace Planner: pick a model, see the first release, onboarding and one order's money split. Example figures only. */
const Cap = ({ children }: { children: ReactNode }) => <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">{children}</p>
const choice = 'flex cursor-pointer items-start gap-3 rounded-lg border border-line px-3 py-2.5 has-[:checked]:border-accent/80 has-[:checked]:bg-accent/10 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent'
const box = 'rounded-xl border border-line bg-bg p-4'
const m = (n: number) => n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

function Slider({ id, label, min, max, step, value, onChange, unit }: { id: string; label: string; min: number; max: number; step: number; value: number; onChange: (v: number) => void; unit: string }) {
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="flex justify-between text-[13px]"><span className="font-semibold">{label}</span><output htmlFor={id} className="font-mono text-muted">{value.toLocaleString('en-US')}{unit}</output></label>
      <input id={id} type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} className="w-full accent-[hsl(28_100%_55%)]" />
    </div>
  )
}

export default function Studio() {
  const [s, dispatch] = useReducer(reduce, undefined, initialState)
  const p = useMemo(() => plan(s), [s])
  return (
    <div className="overflow-hidden rounded-[20px] border border-line bg-surface shadow-[0_40px_120px_-60px_hsl(28_100%_55%/0.35)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-raised/60 px-4 py-3 md:px-5">
        <p className="text-[13px] font-semibold">Marketplace Planner</p>
        <p data-synthetic className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">Example figures · not prices, rates or forecasts</p>
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
        <form onSubmit={(e) => e.preventDefault()} aria-label="Describe your marketplace" className="grid content-start gap-5 border-b border-line p-4 md:p-5 lg:border-b-0 lg:border-r">
          <fieldset className="grid gap-1.5"><legend className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">1 · Model</legend>
            {TYPES.map((t) => <label key={t.id} className={choice}><input type="radio" name="mk-type" data-type={t.id} checked={s.type === t.id} onChange={() => dispatch({ type: 'type', v: t.id })} className="mt-1 accent-[hsl(28_100%_55%)]" /><span><span className="block text-[13px] font-semibold">{t.label}</span><span className="block text-[12px] leading-snug text-muted">{t.hint}</span></span></label>)}
          </fieldset>
          <fieldset className="grid gap-1.5"><legend className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">2 · Prove first</legend>
            {([['supply', 'Supply: get good sellers live'], ['demand', 'Demand: get buyers transacting']] as const).map(([v, l]) => <label key={v} className={choice}><input type="radio" name="mk-focus" data-focus={v} checked={s.focus === v} onChange={() => dispatch({ type: 'focus', v })} className="mt-1 accent-[hsl(28_100%_55%)]" /><span className="text-[13px] font-semibold">{l}</span></label>)}
          </fieldset>
          <div className="grid gap-4"><Cap>3 · One example order</Cap>
            <Slider id="mk-order" label="Order value" min={10} max={5000} step={10} value={s.order} onChange={(v) => dispatch({ type: 'order', v })} unit="" />
            <Slider id="mk-comm" label="Commission" min={0} max={30} step={1} value={s.commission} onChange={(v) => dispatch({ type: 'commission', v })} unit="%" />
            <Slider id="mk-refund" label="Share refunded" min={0} max={100} step={5} value={s.refund} onChange={(v) => dispatch({ type: 'refund', v })} unit="%" />
            <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-line px-3 py-2 text-[13px] has-[:checked]:border-accent/80 has-[:checked]:bg-accent/10 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent"><input type="checkbox" data-rc checked={s.refundCommission} onChange={() => dispatch({ type: 'rc' })} className="accent-[hsl(28_100%_55%)]" />Commission is refunded with the order</label>
          </div>
          <button type="button" data-reset onClick={() => dispatch({ type: 'reset' })} className="w-fit cursor-pointer text-[12px] text-muted underline underline-offset-4 hover:text-ink">Reset</button>
        </form>
        <div className="min-w-0 p-4 md:p-5">
          <div className="grid grid-cols-[minmax(0,1fr)] gap-3 md:grid-cols-2">
            <div className={box}><Cap>In the first release</Cap><ul data-first className="mt-2 space-y-1 text-[13px]">{p.first.map((x) => <li key={x} className="flex gap-2"><span aria-hidden="true" className="text-accent">✓</span>{x}</li>)}</ul></div>
            <div className={box}><Cap>Saved for later</Cap><ul data-later className="mt-2 space-y-1 text-[13px] text-muted">{p.later.length ? p.later.map((x) => <li key={x} className="flex gap-2"><span aria-hidden="true">○</span>{x}</li>) : <li>Nothing deferred</li>}</ul></div>
          </div>
          <div className={`${box} mt-3`}><Cap>Seller onboarding checklist</Cap><ol data-onboarding className="mt-2 grid gap-x-6 gap-y-1 text-[13px] md:grid-cols-2">{p.onboarding.map((x, i) => <li key={x}><span className="mr-2 font-mono text-[11px] text-muted">0{i + 1}</span>{x}</li>)}</ol></div>
          <div className={`${box} mt-3`} data-statement>
            <Cap>One order, split three ways (example)</Cap>
            <dl className="mt-2 grid gap-1.5 text-[13px]">
              <div className="flex justify-between"><dt className="text-muted">Buyer pays after refund</dt><dd data-v="buyer" className="font-mono">{m(p.buyer)}</dd></div>
              <div className="flex justify-between"><dt className="text-muted">Commission earned</dt><dd data-v="commission" className="font-mono">{m(p.commission)}</dd></div>
              <div className="flex justify-between"><dt className="text-muted">Commission returned with refund</dt><dd data-v="back" className="font-mono">{m(-p.commissionBack)}</dd></div>
              <div className="flex justify-between border-t border-line pt-1.5 font-semibold"><dt>Platform keeps</dt><dd data-v="platform" className="font-mono">{m(p.platform)}</dd></div>
              <div className="flex justify-between font-semibold"><dt>Vendor payout</dt><dd data-v="vendor" className="font-mono">{m(p.vendor)}</dd></div>
            </dl>
            <p className="mt-2 text-[12px] text-muted">Buyer payment = platform keeps + vendor payout. Real rates, taxes and fees are set with you.</p>
          </div>
          <UseBrief brief={p.brief} />
        </div>
      </div>
    </div>
  )
}
