'use client'

import { useEffect, useId, useRef, useState, type ReactNode } from 'react'

/* Shared pieces of the AI Engineering Lab: the run engine, the stage rail,
   status banner, panels and form controls. Client-only, no dependencies. */

export const STAGES = ['Input', 'Process', 'Model', 'Predict', 'Evaluate', 'Review', 'Deploy'] as const
export const OK = 'hsl(150 40% 55%)'
export const BAD = 'hsl(8 72% 62%)'
export const COOL = 'hsl(206 30% 66%)'
export const AMBER = 'hsl(28 100% 55%)'

export type Phase = 'idle' | 'running' | 'error' | 'review' | 'held' | 'done'
export type Blocker = { stage: number; message: string } | null

export function useReducedMotion() {
  const [r, setR] = useState(false)
  useEffect(() => {
    const q = window.matchMedia('(prefers-reduced-motion: reduce)')
    setR(q.matches)
    const f = () => setR(q.matches)
    q.addEventListener('change', f)
    return () => q.removeEventListener('change', f)
  }, [])
  return r
}

/* The run engine: steps the rail from Input to Review, stops at a blocker
   (the error path), waits at Review for a person, then deploys. */
export function useRun() {
  const [stage, setStage] = useState(-1)
  const [phase, setPhase] = useState<Phase>('idle')
  const [note, setNote] = useState('Ready. Press Run pipeline to step through the stages.')
  const timer = useRef<number | undefined>(undefined)
  const reduced = useReducedMotion()
  const phaseRef = useRef<Phase>('idle')
  phaseRef.current = phase

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const start = (blocker: Blocker, reviewNote: string) => {
    if (phaseRef.current === 'running') return
    window.clearTimeout(timer.current)
    setPhase('running')
    setNote('Running…')
    const go = (s: number) => {
      setStage(s)
      if (blocker && s === blocker.stage) {
        setPhase('error')
        setNote(blocker.message)
        return
      }
      if (s === 5) {
        setPhase('review')
        setNote(reviewNote)
        return
      }
      timer.current = window.setTimeout(() => go(s + 1), reduced ? 0 : 380)
    }
    go(0)
  }
  const reset = (message?: string) => {
    window.clearTimeout(timer.current)
    if (phaseRef.current === 'idle') return
    setStage(-1)
    setPhase('idle')
    setNote(message ?? 'Inputs changed. Press Run pipeline to refresh the result.')
  }
  const release = (message: string) => {
    setStage(6)
    setPhase('done')
    setNote(message)
  }
  const hold = (message: string) => {
    setStage(5)
    setPhase('held')
    setNote(message)
  }
  return { stage, phase, note, start, reset, release, hold, busy: phase === 'running' }
}
export type Run = ReturnType<typeof useRun>

export function useWidth(initial = 640) {
  const ref = useRef<HTMLDivElement>(null)
  const [w, setW] = useState(initial)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    setW(Math.round(el.getBoundingClientRect().width) || initial)
    const ro = new ResizeObserver(([e]) => setW(Math.max(260, Math.round(e.contentRect.width))))
    ro.observe(el)
    return () => ro.disconnect()
  }, [initial])
  return [ref, w] as const
}

export function Rail({ run, captions }: { run: Run; captions: readonly string[] }) {
  const { stage, phase } = run
  const state = (i: number) => {
    if (phase === 'error' && i === stage) return 'error'
    if (phase === 'done') return 'done'
    if (i < stage) return 'done'
    if (i === stage) return phase === 'held' ? 'held' : 'current'
    return 'todo'
  }
  const col = { error: BAD, done: OK, current: AMBER, held: AMBER, todo: 'hsl(26 6% 30%)' } as const
  const name = stage >= 0 ? STAGES[stage] : 'Not started'
  return (
    <div>
      <ol className="hidden grid-cols-7 gap-1 md:grid" aria-label="Pipeline stages">
        {STAGES.map((s, i) => {
          const st = state(i)
          return (
            <li key={s} aria-current={st === 'current' || st === 'error' ? 'step' : undefined} className="min-w-0">
              <div className="h-1 rounded-full" style={{ background: col[st], transition: 'background .3s' }} />
              <p className="mt-2 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em]" style={{ color: st === 'todo' ? 'hsl(28 7% 58%)' : col[st] }}>
                <span aria-hidden="true">{st === 'done' ? '✓' : st === 'error' ? '!' : String(i + 1).padStart(2, '0')}</span>
                {s}
                <span className="sr-only">{st === 'done' ? ', complete' : st === 'error' ? ', stopped' : st === 'current' ? ', in progress' : st === 'held' ? ', held' : ', not started'}</span>
              </p>
              <p className="mt-1 hidden text-[11px] leading-snug text-muted xl:block">{captions[i]}</p>
            </li>
          )
        })}
      </ol>
      <div className="md:hidden">
        <div className="flex gap-1" aria-hidden="true">
          {STAGES.map((s, i) => (
            <div key={s} className="h-1 flex-1 rounded-full" style={{ background: col[state(i)] }} />
          ))}
        </div>
        <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
          {stage >= 0 ? `Step ${stage + 1} of 7 · ${name}` : 'Step 0 of 7 · Not started'}
        </p>
      </div>
    </div>
  )
}

export function Banner({ run, action }: { run: Run; action?: ReactNode }) {
  const tone = run.phase === 'error' ? BAD : run.phase === 'done' ? OK : run.phase === 'review' || run.phase === 'held' ? AMBER : 'hsl(28 7% 58%)'
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-3" style={{ borderColor: `color-mix(in srgb, ${tone} 45%, transparent)`, background: `color-mix(in srgb, ${tone} 8%, transparent)` }}>
      <p role="status" aria-live="polite" aria-atomic="true" className="min-w-0 flex-1 text-sm leading-snug text-ink">
        <span className="mr-2 font-mono text-[10px] uppercase tracking-[0.18em]" style={{ color: tone }}>
          {run.phase === 'error' ? 'Stopped' : run.phase === 'done' ? 'Released' : run.phase === 'review' ? 'Needs a person' : run.phase === 'held' ? 'Held' : run.phase === 'running' ? 'Running' : 'Ready'}
        </span>
        {run.note}
      </p>
      {action}
    </div>
  )
}

export function Panel({ title, kicker, children, className = '', id }: { title: string; kicker?: string; children: ReactNode; className?: string; id?: string }) {
  return (
    <section aria-labelledby={id} className={`rounded-xl border border-line bg-bg/60 p-4 ${className}`}>
      <h3 id={id} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
        <span>{title}</span>
        {kicker && <span className="text-muted">{kicker}</span>}
      </h3>
      <div className="mt-3">{children}</div>
    </section>
  )
}

export function Seg<T extends string>({ label, value, options, onChange, name }: { label: string; value: T; options: { id: T; label: string; sub?: string }[]; onChange: (v: T) => void; name: string }) {
  return (
    <fieldset className="min-w-0">
      <legend className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">{label}</legend>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {options.map((o) => (
          <label key={o.id} className="relative">
            <input type="radio" name={name} value={o.id} checked={value === o.id} onChange={() => onChange(o.id)} className="peer sr-only" />
            <span className="block cursor-pointer rounded-lg border border-line px-3 py-2 text-[13px] leading-tight text-muted transition-colors peer-checked:border-accent peer-checked:bg-accent/10 peer-checked:text-ink peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent hover:text-ink">
              {o.label}
              {o.sub && <span className="mt-0.5 block font-mono text-[10px] text-muted">{o.sub}</span>}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export function Range({ label, value, min, max, step, onChange, format, hint }: { label: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void; format: (v: number) => string; hint?: string }) {
  const id = useId()
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
          {label}
        </label>
        <output htmlFor={id} className="font-mono text-[13px] text-ink">
          {format(value)}
        </output>
      </div>
      <input id={id} type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} aria-valuetext={format(value)} className="mt-2 block h-6 w-full cursor-pointer accent-[hsl(28_100%_55%)]" />
      {hint && <p className="mt-1 text-[11px] leading-snug text-muted">{hint}</p>}
    </div>
  )
}

export function Stat({ label, value, sub, tone }: { label: string; value: string; sub?: string; tone?: string }) {
  return (
    <div className="min-w-0 rounded-lg border border-line px-3 py-2.5">
      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">{label}</p>
      <p className="mt-1 font-mono text-xl font-medium leading-none tabular-nums" style={{ color: tone ?? 'inherit' }}>
        {value}
      </p>
      {sub && <p className="mt-1.5 text-[11px] leading-snug text-muted">{sub}</p>}
    </div>
  )
}

export const btn =
  'inline-flex items-center justify-center gap-2 rounded-full border px-4 py-2 text-[13px] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40'
export const btnPrimary = `${btn} border-accent bg-accent text-bg hover:bg-[hsl(28_100%_62%)]`
export const btnGhost = `${btn} border-line text-ink hover:border-ink/40`

export type View = 'setup' | 'instrument' | 'results'
const VIEWS: { id: View; label: string }[] = [
  { id: 'setup', label: 'Setup' },
  { id: 'instrument', label: 'Instrument' },
  { id: 'results', label: 'Results' },
]

/* One frame for every experiment: rail, banner, and three regions. Below lg the
   regions become views behind a segmented switcher; all stay mounted. */
export function Frame({
  run,
  captions,
  onRun,
  runLabel = 'Run pipeline',
  controls,
  instrument,
  results,
  action,
  disclaimer,
}: {
  run: Run
  captions: readonly string[]
  onRun: () => void
  runLabel?: string
  controls: ReactNode
  instrument: ReactNode
  results: ReactNode
  action?: ReactNode
  disclaimer: string
}) {
  const [view, setView] = useState<View>('instrument')
  const show = (v: View) => (view === v ? 'block' : 'hidden') + ' lg:block'
  return (
    <div className="p-4 md:p-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:gap-6">
        <div className="min-w-0 flex-1">
          <Rail run={run} captions={captions} />
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button type="button" onClick={onRun} disabled={run.busy || run.phase === 'review'} className={btnPrimary} data-cursor="hover">
            {run.busy ? 'Running…' : run.phase === 'idle' ? runLabel : 'Run again'}
          </button>
          <button type="button" onClick={() => run.reset('Reset. Press Run pipeline to start again.')} disabled={run.phase === 'idle' || run.busy} className={btnGhost}>
            Reset
          </button>
        </div>
      </div>
      <div className="mt-4">
        <Banner run={run} action={action} />
      </div>

      <div role="group" aria-label="Lab view" className="mt-5 grid grid-cols-3 gap-1 rounded-xl border border-line p-1 lg:hidden">
        {VIEWS.map((v) => (
          <button key={v.id} type="button" aria-pressed={view === v.id} onClick={() => setView(v.id)} className={`rounded-lg px-3 py-2 text-[13px] font-medium ${view === v.id ? 'bg-accent/15 text-ink' : 'text-muted'}`}>
            {v.label}
          </button>
        ))}
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-[236px_minmax(0,1fr)_316px]">
        <div className={`${show('setup')} space-y-5`}>{controls}</div>
        <div className={`${show('instrument')} min-w-0 space-y-4`}>{instrument}</div>
        <div className={`${show('results')} min-w-0 space-y-4`}>{results}</div>
      </div>
      <p className="mt-5 border-t border-line pt-4 text-[12px] leading-relaxed text-muted">{disclaimer}</p>
    </div>
  )
}

export const pct = (v: number | null, d = 0) => (v === null ? '–' : `${(v * 100).toFixed(d)}%`)
