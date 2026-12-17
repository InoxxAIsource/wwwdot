'use client'

import { useReducer, useState, type KeyboardEvent, type ReactNode } from 'react'
import { ENDPOINTS, LAYERS, RELEASES, WHO, initialState, reduce, release, total, type ReleaseId, type Who } from '@/data/fullStack/studio'

/*
  Engineering Studio, laid out like developer tools rather than an app screen:
  requests on the left, the trace in the middle, the data underneath.
*/
const Label = ({ children }: { children: ReactNode }) => <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">{children}</p>
const box = 'rounded-xl border border-line bg-bg p-4'
const bad = 'text-[hsl(8_72%_66%)]'
const good = 'text-[hsl(150_40%_58%)]'
const TABS = ['Request', 'Deployment'] as const

export default function Studio() {
  const [s, dispatch] = useReducer(reduce, undefined, initialState)
  const [tab, setTab] = useState<(typeof TABS)[number]>('Request')
  const [kind, setKind] = useState<ReleaseId>('clean')
  const [dep, setDep] = useState<{ live: number; run: ReturnType<typeof release> | null }>({ live: 41, run: null })
  const r = s.res
  const max = r ? total(r) : 1

  const move = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return
    e.preventDefault()
    const next = e.key === 'Home' ? TABS[0] : e.key === 'End' ? TABS[1] : TABS[tab === TABS[0] ? 1 : 0]
    setTab(next)
    document.getElementById(`fs-tab-${next}`)?.focus()
  }

  return (
    <div className="overflow-hidden rounded-[20px] border border-line bg-surface shadow-[0_40px_120px_-60px_hsl(28_100%_55%/0.35)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-raised/60 px-3 py-2 md:px-5">
        <div role="tablist" aria-label="Studio" className="flex gap-1">
          {TABS.map((t) => (
            <button key={t} type="button" role="tab" id={`fs-tab-${t}`} aria-selected={tab === t} aria-controls="fs-panel" tabIndex={tab === t ? 0 : -1} onClick={() => setTab(t)} onKeyDown={move} className={`cursor-pointer rounded-lg px-4 py-2 text-[13px] font-semibold ${tab === t ? 'bg-accent/12 text-ink shadow-[inset_0_-2px_0_hsl(28_100%_55%)]' : 'text-muted hover:text-ink'}`}>{t}</button>
          ))}
        </div>
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">Simulation · sample data · illustrative timings</p>
      </div>

      <div role="tabpanel" id="fs-panel" aria-labelledby={`fs-tab-${tab}`}>
        {tab === 'Request' ? (
          <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[17rem_minmax(0,1fr)]">
            <div className="border-b border-line p-4 lg:border-b-0 lg:border-r">
              <label className="grid gap-1.5">
                <Label>Who is asking</Label>
                <select id="fs-who" value={s.who} onChange={(e) => dispatch({ type: 'who', who: e.target.value as Who })} className="rounded-lg border border-line bg-bg px-3 py-2 text-[13px] text-ink">
                  {WHO.map((w) => <option key={w}>{w}</option>)}
                </select>
              </label>
              <button type="button" role="switch" aria-checked={s.index} onClick={() => dispatch({ type: 'index' })} className="mt-3 flex w-full cursor-pointer items-center justify-between rounded-lg border border-line px-3 py-2 text-[13px]">
                <span>Database index</span><span className={`font-mono text-[11px] ${s.index ? 'text-accent' : 'text-muted'}`}>{s.index ? 'ON' : 'OFF'}</span>
              </button>
              <div className="mt-4"><Label>Send a request</Label></div>
              <ul className="mt-2 grid gap-1.5 sm:grid-cols-2 lg:grid-cols-1">
                {ENDPOINTS.map((e) => (
                  <li key={e.id}>
                    <button type="button" data-send={e.id} onClick={() => dispatch({ type: 'send', id: e.id })} className="flex w-full cursor-pointer items-baseline gap-2 rounded-lg border border-line px-3 py-2 text-left hover:border-accent/70">
                      <span className="w-9 shrink-0 font-mono text-[10px] text-accent">{e.method}</span>
                      <span className="text-[13px]">{e.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
              <button type="button" onClick={() => dispatch({ type: 'reset' })} className="mt-3 cursor-pointer text-[12px] text-muted underline underline-offset-4 hover:text-ink">Reset sample</button>
            </div>

            <div className="min-w-0 p-4 md:p-5">
              <p role="status" aria-live="polite" data-code={r?.status} className="flex flex-wrap items-baseline gap-x-3 font-mono text-[13px]">
                {r ? (<>
                  <span className={`text-2xl font-semibold ${r.status < 300 ? good : bad}`}>{r.status}</span>
                  <span className="break-all">{r.method} {r.path}</span>
                  <span className="text-muted">{total(r)} ms</span>
                </>) : <span className="text-muted">Choose a request to watch it travel through the system.</span>}
              </p>

              <ol className="mt-4 border-y border-line" data-trace>
                {LAYERS.map((layer) => {
                  const spans = r ? r.spans.filter((x) => x.layer === layer) : []
                  const before = r && spans.length ? r.spans.slice(0, r.spans.indexOf(spans[0])).reduce((n, x) => n + x.ms, 0) : 0
                  const ms = spans.reduce((n, x) => n + x.ms, 0)
                  const failed = spans.some((x) => !x.ok)
                  return (
                    <li key={layer} data-layer={layer} data-state={!spans.length ? 'idle' : failed ? 'failed' : 'passed'} className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-3 border-b border-line py-2.5 last:border-b-0 md:grid-cols-[6rem_8rem_minmax(0,1fr)]">
                      <span className={`font-mono text-[11px] uppercase tracking-[0.12em] ${!spans.length ? 'text-muted' : failed ? bad : 'text-ink'}`}>{layer}</span>
                      <span aria-hidden="true" className="relative hidden h-3 self-center rounded bg-ink/5 md:block">
                        {spans.length > 0 && <span className={`absolute inset-y-0 rounded ${failed ? 'bg-[hsl(8_72%_58%)]' : 'bg-accent'}`} style={{ left: `${Math.min(92, (before / max) * 100)}%`, width: `${Math.max(6, Math.min(100 - (before / max) * 100, (ms / max) * 100))}%` }} />}
                      </span>
                      <span className="text-[12.5px] leading-snug text-muted">{spans.length ? spans.map((x) => x.text).join('. ') : r ? 'Not reached' : 'Waiting'}</span>
                    </li>
                  )
                })}
              </ol>

              <div className="mt-4 grid grid-cols-[minmax(0,1fr)] gap-3 xl:grid-cols-2">
                <div className={box}>
                  <Label>SQL that ran</Label>
                  <pre data-sql tabIndex={0} className="mt-2 overflow-x-auto font-mono text-[11.5px] leading-relaxed">{r?.sql ?? '— no query —'}</pre>
                </div>
                <div className={box}>
                  <Label>Response body</Label>
                  <pre data-body tabIndex={0} className="mt-2 max-h-40 overflow-auto font-mono text-[11.5px] leading-relaxed">{r?.body ?? '—'}</pre>
                </div>
                <div className={box}>
                  <Label>orders table</Label>
                  <table className="mt-2 w-full text-[12px]">
                    <thead><tr className="text-left text-muted"><th scope="col" className="font-normal">id</th><th scope="col" className="font-normal">owner</th><th scope="col" className="font-normal">item</th><th scope="col" className="text-right font-normal">status</th></tr></thead>
                    <tbody data-rows>{s.orders.slice(-5).map((o) => <tr key={o.id} className="border-t border-line"><td className="py-1 font-mono">{o.id}</td><td>{o.owner}</td><td>{o.item}</td><td className="text-right">{o.status}</td></tr>)}</tbody>
                  </table>
                </div>
                <div className={box}>
                  <Label>Cache keys and events</Label>
                  <p className="mt-2 font-mono text-[11.5px]" data-cache>{s.cache.length ? s.cache.join(' · ') : 'cache empty'}</p>
                  <ul className="mt-2 space-y-1 border-t border-line pt-2 font-mono text-[11.5px] text-muted" data-events>{s.events.length ? s.events.map((x, n) => <li key={n}>{x}</li>) : <li>no events yet</li>}</ul>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-4 md:p-6">
            <div className="flex flex-wrap items-end gap-3">
              <label className="grid gap-1.5">
                <Label>Release</Label>
                <select id="fs-release" value={kind} onChange={(e) => setKind(e.target.value as ReleaseId)} className="rounded-lg border border-line bg-bg px-3 py-2 text-[13px] text-ink">
                  {RELEASES.map((x) => <option key={x.id} value={x.id}>{x.label}</option>)}
                </select>
              </label>
              <button type="button" data-ship onClick={() => setDep((d) => { const run = release(kind, d.live); return { live: run.live, run } })} className="cursor-pointer rounded-lg bg-accent px-4 py-2 text-[13px] font-semibold text-bg">Run pipeline</button>
              <p className="ml-auto font-mono text-[12px]">Live in production: <strong data-live className="text-accent">version {dep.live}</strong></p>
            </div>
            <ol className="mt-6 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-7">
              {(dep.run?.stages ?? release('clean', 0).stages).map((st) => (
                <li key={st.name} data-stage={st.name} data-state={dep.run ? st.state : 'idle'} className="bg-bg p-3">
                  <p className={`font-mono text-[10px] uppercase tracking-[0.12em] ${!dep.run || st.state === 'skipped' ? 'text-muted' : st.state === 'passed' ? good : bad}`}>
                    <span aria-hidden="true">{!dep.run || st.state === 'skipped' ? '○ ' : st.state === 'passed' ? '✓ ' : '✕ '}</span>{st.name}
                  </p>
                  <p className="mt-2 text-[11.5px] leading-snug text-muted">{dep.run ? st.note : 'Waiting'}</p>
                </li>
              ))}
            </ol>
            <p role="status" aria-live="polite" data-outcome className="mt-4 text-[14px]">{dep.run?.outcome ?? 'Choose a release and run it.'}</p>
          </div>
        )}
      </div>
    </div>
  )
}
