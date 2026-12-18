'use client'

import { useMemo, useReducer, useState, type ReactNode } from 'react'
import { FEATURES, PLATFORMS, PRIORITIES, PRODUCTS, initialState, plan, reduce } from '@/data/mvp/studio'

/*
  MVP Launch Studio: four questions on the left, the resulting scope and
  roadmap on the right. It runs in the browser on fixed rules; nothing is sent
  anywhere until the visitor chooses to copy the scope into the enquiry form.
*/
const Label = ({ children }: { children: ReactNode }) => <legend className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">{children}</legend>
const box = 'rounded-xl border border-line bg-bg p-4'
const choice = 'flex cursor-pointer items-start gap-3 rounded-lg border border-line px-3 py-2.5 has-[:checked]:border-accent/80 has-[:checked]:bg-accent/10 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent'
const SIZES = ['Small', 'Medium', 'Large', 'Very large'] as const

export default function Studio() {
  const [s, dispatch] = useReducer(reduce, undefined, initialState)
  const [sent, setSent] = useState(false)
  const p = useMemo(() => plan(s), [s])
  const touch = () => setSent(false)
  const act = (a: Parameters<typeof dispatch>[0]) => { dispatch(a); touch() }
  const use = () => {
    window.dispatchEvent(new CustomEvent('wwwdot:prefill-brief', { detail: p.brief }))
    setSent(true)
  }

  return (
    <div className="overflow-hidden rounded-[20px] border border-line bg-surface shadow-[0_40px_120px_-60px_hsl(28_100%_55%/0.35)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-raised/60 px-4 py-3 md:px-5">
        <p className="text-[13px] font-semibold">MVP Launch Studio</p>
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">Illustrative scope · not a quote, price or schedule</p>
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <form onSubmit={(e) => e.preventDefault()} className="grid gap-6 border-b border-line p-4 md:p-5 lg:border-b-0 lg:border-r" aria-label="Describe your product">
          <fieldset className="grid gap-2">
            <Label>1 · What are you building?</Label>
            <div className="mt-1 grid gap-1.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {PRODUCTS.map((x) => (
                <label key={x.id} className={choice}>
                  <input type="radio" name="mvp-product" value={x.id} data-product={x.id} checked={s.product === x.id} onChange={() => act({ type: 'product', id: x.id })} className="mt-1 accent-[hsl(28_100%_55%)]" />
                  <span><span className="block text-[13px] font-semibold">{x.label}</span><span className="block text-[12px] leading-snug text-muted">{x.hint}</span></span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="grid gap-2">
            <Label>2 · Essential features</Label>
            <p className="text-[12px] text-muted">Each product type starts with its usual set. Add or remove freely.</p>
            <div className="mt-1 grid gap-1.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {FEATURES.map((f) => (
                <label key={f.id} className={choice}>
                  <input type="checkbox" name="mvp-feature" value={f.id} data-feature={f.id} checked={s.features.includes(f.id)} onChange={() => act({ type: 'feature', id: f.id })} className="mt-1 accent-[hsl(28_100%_55%)]" />
                  <span className="text-[13px]">{f.label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="grid gap-2">
            <Label>3 · Target platforms</Label>
            <div className="mt-1 grid gap-1.5">
              {PLATFORMS.map((x) => (
                <label key={x.id} className={choice}>
                  <input type="checkbox" name="mvp-platform" value={x.id} data-platform={x.id} checked={s.platforms.includes(x.id)} onChange={() => act({ type: 'platform', id: x.id })} className="mt-1 accent-[hsl(28_100%_55%)]" />
                  <span className="text-[13px]">{x.label}</span>
                </label>
              ))}
            </div>
            <p className="text-[12px] text-muted">At least one platform stays selected.</p>
          </fieldset>

          <fieldset className="grid gap-2">
            <Label>4 · Launch priority</Label>
            <div className="mt-1 grid gap-1.5">
              {PRIORITIES.map((x) => (
                <label key={x.id} className={choice}>
                  <input type="radio" name="mvp-priority" value={x.id} data-priority={x.id} checked={s.priority === x.id} onChange={() => act({ type: 'priority', id: x.id })} className="mt-1 accent-[hsl(28_100%_55%)]" />
                  <span><span className="block text-[13px] font-semibold">{x.label}</span><span className="block text-[12px] leading-snug text-muted">{x.hint}</span></span>
                </label>
              ))}
            </div>
          </fieldset>

          <button type="button" onClick={() => act({ type: 'reset' })} className="w-fit cursor-pointer text-[12px] text-muted underline underline-offset-4 hover:text-ink">Reset choices</button>
        </form>

        <div className="min-w-0 p-4 md:p-5">
          <div role="status" aria-live="polite" data-size={p.size} className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Relative size of the first release</p>
              <p className="mt-1 text-3xl font-semibold tracking-tight">{p.size}</p>
            </div>
            <div aria-hidden="true" className="flex flex-1 gap-1" style={{ minWidth: '9rem' }}>
              {SIZES.map((z, i) => <span key={z} className={`h-2 flex-1 rounded-full ${i <= SIZES.indexOf(p.size) ? 'bg-accent' : 'bg-ink/10'}`} />)}
            </div>
          </div>

          <div className="mt-5 grid grid-cols-[minmax(0,1fr)] gap-3 md:grid-cols-2">
            <div className={box}>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">In the first release</p>
              <ul data-first className="mt-2 space-y-1 text-[13px]">
                {p.first.map((f) => <li key={f.id} data-id={f.id} className="flex gap-2"><span aria-hidden="true" className="text-accent">✓</span>{f.label}</li>)}
              </ul>
            </div>
            <div className={box}>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Saved for later</p>
              <ul data-later className="mt-2 space-y-1 text-[13px] text-muted">
                {p.later.length ? p.later.map((f) => <li key={f.id} data-id={f.id} className="flex gap-2"><span aria-hidden="true">○</span>{f.label}</li>) : <li>Nothing deferred</li>}
              </ul>
            </div>
          </div>

          {(p.added.length > 0 || p.notes.length > 0) && (
            <ul data-notes className="mt-3 space-y-1.5 rounded-xl border border-line px-4 py-3 text-[12.5px] leading-snug text-muted">
              {p.added.map((a) => <li key={a.id} data-added={a.id}><strong className="font-semibold text-ink">Added: {a.label}.</strong> {a.reason}</li>)}
              {p.notes.map((n) => <li key={n}>{n}</li>)}
            </ul>
          )}

          <div className="mt-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Roadmap · share of effort, not time</p>
            <div role="img" aria-label={`Share of effort by phase: ${p.phases.map((x) => `${x.name} ${x.share} percent`).join(', ')}`} className="mt-2 flex h-3 gap-0.5 overflow-hidden rounded-full">
              {p.phases.map((x, i) => <span key={x.id} className="bg-accent" style={{ width: `${x.share}%`, opacity: 0.35 + (i % 2) * 0.35 }} />)}
            </div>
            <ol data-phases className="mt-3 border-t border-line">
              {p.phases.map((x, i) => (
                <li key={x.id} data-phase={x.id} className="grid gap-1 border-b border-line py-3 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-4">
                  <p className="flex items-baseline justify-between gap-3 md:block">
                    <span className="text-[14px] font-semibold"><span className="mr-2 font-mono text-[11px] text-muted">0{i + 1}</span>{x.name}</span>
                    <span className="font-mono text-[11px] text-accent md:mt-0.5 md:block">{x.share}% of effort</span>
                  </p>
                  <ul className="space-y-0.5 text-[12.5px] leading-snug text-muted">{x.outputs.map((o) => <li key={o}>{o}</li>)}</ul>
                </li>
              ))}
            </ol>
          </div>

          <div className={`${box} mt-5`}>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Building blocks</p>
            <ul data-blocks className="mt-2 grid gap-x-6 gap-y-1 text-[12.5px] leading-snug text-muted md:grid-cols-2">
              {p.blocks.map((b) => <li key={b}>{b}</li>)}
            </ul>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button type="button" data-use onClick={use} className="cursor-pointer rounded-full bg-accent px-5 py-3 text-sm font-semibold text-bg">Add this scope to the enquiry form</button>
            <a href="#enquire" className="text-sm font-semibold underline decoration-accent underline-offset-4">Go to the form</a>
            <p role="status" aria-live="polite" data-sent={sent} className="text-[13px] text-muted">{sent ? 'Added to the form. You can edit it there.' : ''}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
