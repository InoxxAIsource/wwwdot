'use client'

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { Phone } from '../Devices'
import { Eyebrow, sectionY, wrap } from '@/components/automation/ui'
import type { LayerId, Outcome, Scenario, Status } from './types'
import { FieldlineApp, FieldlineConsole, fieldline } from './Fieldline'
import { MaisonRueApp, MaisonRueConsole, maisonRue } from './MaisonRue'
import { NightreelApp, NightreelConsole, nightreel } from './Nightreel'

/*
  Mobile Product Studio (Phase 2: workforce, e-commerce, streaming).
  The visitor uses an illustrative app; its action runs through a simulated
  backend trace step by step, and the admin console updates when the trace
  reaches the admin layer. All state is local and fictional: no network
  requests, payments, location, camera, streaming or analytics.
*/
const SCENARIOS: Scenario[] = [
  { ...fieldline, App: FieldlineApp, Console: FieldlineConsole },
  { ...maisonRue, App: MaisonRueApp, Console: MaisonRueConsole },
  { ...nightreel, App: NightreelApp, Console: NightreelConsole },
]

const STEP_MS = 520

const tabIcon: Record<string, ReactNode> = {
  workforce: (
    <>
      <path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  commerce: (
    <>
      <path d="M5 8h14l-1 12H6z" />
      <path d="M9 8a3 3 0 0 1 6 0" />
    </>
  ),
  streaming: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M10 9l5 3-5 3z" />
    </>
  ),
}

const toneDot: Record<string, string> = { ok: 'ok', warn: 'warn', block: 'block' }

export function ProductStudio() {
  const [idx, setIdx] = useState(0)
  const [ok, setOk] = useState(true)
  const [status, setStatus] = useState<Status>('idle')
  const [outcome, setOutcome] = useState<Outcome | null>(null)
  const [step, setStep] = useState(0)
  const [mount, setMount] = useState(0)
  const timers = useRef<number[]>([])

  const s = SCENARIOS[idx]
  const trace = outcome ? s.trace[outcome] : []
  const adminAt = trace.findIndex((l) => l.layer === 'admin')
  const synced = !!outcome && adminAt >= 0 && step > adminAt
  const touched = new Set<LayerId>(trace.slice(0, step).map((l) => l.layer))
  const stoppedAt = outcome === 'fail' ? trace.findIndex((l) => l.tone === 'block') : -1

  const clear = () => {
    timers.current.forEach((t) => window.clearTimeout(t))
    timers.current = []
  }
  useEffect(() => clear, [])

  const reset = useCallback((remount: boolean) => {
    clear()
    setStatus('idle')
    setOutcome(null)
    setStep(0)
    if (remount) setMount((m) => m + 1)
  }, [])

  const run = useCallback(() => {
    if (status === 'running') return
    clear()
    const o: Outcome = ok ? 'ok' : 'fail'
    const n = s.trace[o].length
    setOutcome(o)
    setStatus('running')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setStep(n)
      timers.current.push(window.setTimeout(() => setStatus(o === 'ok' ? 'success' : 'error'), 250))
      return
    }
    setStep(1)
    for (let i = 2; i <= n; i++) timers.current.push(window.setTimeout(() => setStep(i), (i - 1) * STEP_MS))
    timers.current.push(window.setTimeout(() => setStatus(o === 'ok' ? 'success' : 'error'), n * STEP_MS))
  }, [ok, s, status])

  const choose = (i: number) => {
    if (i === idx) return
    reset(true)
    setOk(true)
    setIdx(i)
  }
  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    let n = i
    if (e.key === 'ArrowRight') n = (i + 1) % SCENARIOS.length
    else if (e.key === 'ArrowLeft') n = (i - 1 + SCENARIOS.length) % SCENARIOS.length
    else if (e.key === 'Home') n = 0
    else if (e.key === 'End') n = SCENARIOS.length - 1
    else return
    e.preventDefault()
    choose(n)
    document.getElementById(`studio-tab-${SCENARIOS[n].id}`)?.focus()
  }
  const setCondition = (v: boolean) => {
    if (v === ok) return
    reset(false)
    setOk(v)
  }

  const announce =
    status === 'running'
      ? `${s.app}: ${s.running}`
      : status === 'success'
        ? `${s.app}: success. ${s.summary.ok}`
        : status === 'error'
          ? `${s.app}: handled error. ${s.summary.fail}`
          : ''

  const { App, Console } = s

  return (
    <section id="studio" aria-labelledby="studio-title" className={`${wrap} ${sectionY}`}>
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <Eyebrow>Mobile Product Studio</Eyebrow>
          <h2 id="studio-title" className="mt-5 max-w-[18ch] text-4xl font-semibold leading-[1.02] tracking-tighter md:text-5xl">
            Pick an app. See the whole product behind it.
          </h2>
        </div>
        <p className="max-w-[46ch] leading-relaxed text-muted md:text-lg">
          Use a real-looking app, then watch the same action travel through the backend and arrive in the admin dashboard. Fictional data. Nothing is sent anywhere.
        </p>
      </div>

      <div role="tablist" aria-label="Choose an app" className="mt-10 flex w-full gap-1.5 overflow-x-auto rounded-2xl border border-line bg-surface p-1.5 sm:w-fit">
        {SCENARIOS.map((x, i) => {
          const on = i === idx
          return (
            <button
              key={x.id}
              id={`studio-tab-${x.id}`}
              role="tab"
              type="button"
              aria-selected={on}
              aria-controls="studio-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => choose(i)}
              onKeyDown={(e) => onTabKey(e, i)}
              className={`flex flex-1 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-2 py-2.5 text-[13px] sm:gap-2 sm:px-3.5 sm:text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:flex-none sm:px-4 ${
                on ? 'bg-raised text-ink shadow-[0_0_0_1px_hsl(24_9%_20%)]' : 'text-muted hover:text-ink'
              }`}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" className="hidden shrink-0 min-[380px]:block">
                {tabIcon[x.id]}
              </svg>
              {x.tab}
            </button>
          )
        })}
      </div>

      <div id="studio-panel" role="tabpanel" aria-labelledby={`studio-tab-${s.id}`} data-studio className="mt-4 rounded-[1.75rem] border border-line bg-[linear-gradient(hsl(20_9%_7%),hsl(20_10%_5.5%))] p-4 sm:p-6 lg:p-8">
        {/* Controls */}
        <div className="flex flex-col gap-4 border-b border-line pb-5 md:flex-row md:items-center md:justify-between">
          <div className="min-w-0">
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <b className="text-lg font-semibold tracking-tight">{s.app}</b>
              <span className="text-sm text-muted">{s.kind}</span>
              <span className="rounded-full border border-ink/20 px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink/75">Illustrative · fictional data</span>
            </p>
            <p className="mt-1.5 text-sm text-muted">{s.hint}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div role="group" aria-label={`Simulate: ${s.condition.label}`} className="flex items-center gap-1 rounded-full border border-line bg-bg p-1">
              <span className="px-2 font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">{s.condition.label}</span>
              {[true, false].map((v) => (
                <button
                  key={String(v)}
                  type="button"
                  aria-pressed={ok === v}
                  disabled={status === 'running'}
                  onClick={() => setCondition(v)}
                  className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-wait ${
                    ok === v ? (v ? 'bg-[hsl(145_40%_18%)] text-[hsl(145_60%_78%)]' : 'bg-[hsl(0_45%_20%)] text-[hsl(0_85%_82%)]') : 'text-muted hover:text-ink'
                  }`}
                >
                  {v ? s.condition.ok : s.condition.fail}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => reset(true)}
              className="cursor-pointer rounded-full border border-line px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-ink/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Reset demo
            </button>
          </div>
        </div>

        <p className="sr-only" role="status" aria-live="polite">
          {announce}
        </p>

        <div className="mt-6 grid gap-8 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-10">
          {/* Phone */}
          <div className="flex justify-center lg:sticky lg:top-24 lg:self-start">
            <div role="group" aria-label={`${s.app} app, illustrative`} className="relative">
              <Phone>
                <App key={`${s.id}-${mount}`} status={status} ok={ok} run={run} retry={() => reset(false)} />
              </Phone>
            </div>
          </div>

          {/* Backend and admin */}
          <div className="flex min-w-0 flex-col gap-5">
            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px]">
              <span className={`flex items-center gap-2 rounded-lg border px-3 py-2 ${status === 'idle' ? 'border-line text-muted' : 'border-accent/50 text-ink'}`}>
                <span className="text-accent">{s.request.split(' ')[0]}</span>
                {s.request.split(' ')[1]}
              </span>
              <span aria-hidden="true" className={`h-px flex-1 min-w-8 ${status === 'idle' ? 'bg-line' : 'st-rail'}`} />
              <span
                className={`rounded-lg border px-3 py-2 ${
                  status === 'success'
                    ? 'border-[hsl(145_40%_30%)] text-[hsl(145_55%_66%)]'
                    : status === 'error'
                      ? 'border-[hsl(0_50%_38%)] text-[hsl(0_80%_76%)]'
                      : 'border-line text-muted'
                }`}
              >
                {status === 'success' ? '2xx · synced' : status === 'error' ? '4xx · handled' : status === 'running' ? 'processing…' : 'waiting for the app'}
              </span>
            </div>

            <Console synced={synced} outcome={outcome} />

            <div className="grid gap-5 xl:grid-cols-[1.25fr_1fr]">
              <div className="rounded-2xl border border-line bg-bg p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Execution trace</p>
                {trace.length === 0 ? (
                  <p className="mt-3 text-sm leading-relaxed text-muted">Use the app to send a request. Each step appears here as the simulated backend handles it.</p>
                ) : (
                  <ol className="mt-3 font-mono text-[11.5px] leading-relaxed">
                    {trace.map((l, i) => {
                      const shown = i < step
                      const layer = s.layers.find((x) => x.id === l.layer)
                      return (
                        <li key={i} className={`grid grid-cols-[6.5rem_1fr] gap-3 border-t border-line py-2 first:border-t-0 ${shown ? '' : 'opacity-30'}`}>
                          <span className="flex items-start gap-1.5 text-ink/70">
                            <span aria-hidden="true" className="sdot mt-[5px] shrink-0" data-s={shown ? toneDot[l.tone ?? 'ok'] : undefined} />
                            {layer?.name}
                          </span>
                          <span className={shown ? 'text-ink/90' : 'text-muted'}>{shown ? l.text : '…'}</span>
                        </li>
                      )
                    })}
                  </ol>
                )}
              </div>
              <div className="rounded-2xl border border-line bg-bg p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">What this means for the business</p>
                <p className="mt-3 text-sm leading-relaxed text-ink/90">
                  {status === 'success' ? s.summary.ok : status === 'error' ? s.summary.fail : status === 'running' ? s.running : 'Nothing has happened yet. Every action in the app is mirrored here in plain language.'}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {s.outcomes.map((o) => (
                    <li key={o} className="rounded-full border border-line px-3 py-1 text-[12px] text-muted">
                      {o}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Architecture: only the layers this scenario uses */}
        <ol aria-label={`${s.app} architecture`} className="mt-8 grid grid-cols-2 overflow-hidden rounded-2xl border border-line sm:grid-cols-3 xl:grid-cols-6">
          {s.layers.map((l, i) => {
            const on = touched.has(l.id)
            const stop = stoppedAt >= 0 && trace[stoppedAt]?.layer === l.id && step > stoppedAt
            return (
              <li
                key={l.id}
                className={`relative border-b border-r border-line p-4 transition-colors duration-300 ${on ? (stop ? 'bg-[hsl(0_60%_50%/0.08)]' : 'bg-accent/[0.07]') : ''}`}
              >
                {on && <span aria-hidden="true" className={`absolute inset-x-4 top-0 h-0.5 ${stop ? 'bg-[hsl(0_70%_62%)]' : 'bg-accent'}`} />}
                <p className="font-mono text-[10px] text-muted">
                  {String(i + 1).padStart(2, '0')}
                  {on && <span className="sr-only"> (used in this run)</span>}
                </p>
                <p className="mt-2 text-sm font-semibold">{l.name}</p>
                <p className="mt-1 text-[12px] leading-snug text-muted">{l.tech}</p>
              </li>
            )
          })}
        </ol>
        <p className="mt-4 text-[12px] leading-relaxed text-muted">
          Simulation only: no real payments, location, camera, streaming or API calls. Technologies shown are typical choices; the stack is agreed per project.
        </p>
      </div>
    </section>
  )
}
