'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import {
  EDGES,
  FAILURES,
  ILLUSTRATIVE_NOTE,
  NODES,
  SCENARIOS,
  STEPS,
  type Failure,
  type NodeId,
  type StepContent,
  type StepId,
  type StepStatus,
} from '@/data/agentDev/studio'

/*
  Agent Architecture Studio (client controller).

  A pure simulation: every step, payload and number comes from static data. It
  makes no network request, calls no model and uses no microphone or browser.
  The initial state is a COMPLETED run so the page is meaningful before any
  interaction and without JavaScript. Reset returns to step 0.

  A run can pause at two gates: the simulated budget cap, and human approval.
  Nothing advances past a gate until the viewer decides.
*/

type Decision = 'yes' | 'no'
type Decisions = { cap?: Decision; approval?: Decision }

const BASE_AUDIT: Record<StepId, string> = {
  receive: 'run_created',
  plan: 'plan_recorded',
  route: 'model_selected',
  retrieve: 'sources_retrieved',
  delegate: 'agent_assigned',
  tool: 'tool_called',
  policy: 'policy_checked',
  approval: 'approval_requested',
  execute: 'action_executed',
  log: 'run_closed',
}

const stepIndex = (id: StepId) => STEPS.findIndex((s) => s.id === id)

type Resolved = {
  id: StepId
  label: string
  nodes: NodeId[]
  status: StepStatus
  c: StepContent
  trace: string[]
  audit: string[]
}

const fmt = (ms: number) => {
  const s = ms / 1000
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${(s % 60).toFixed(1).padStart(4, '0')}`
}

export function StudioClient() {
  const [scenarioId, setScenarioId] = useState(SCENARIOS[0].id)
  const [failure, setFailure] = useState<Failure>('none')
  const [pos, setPos] = useState(STEPS.length)
  const [decisions, setDecisions] = useState<Decisions>({ approval: 'yes' })
  const [playing, setPlaying] = useState(false)
  const [sel, setSel] = useState<number | null>(null)
  const [selNode, setSelNode] = useState<NodeId | null>(null)
  const [note, setNote] = useState('')

  const scenario = SCENARIOS.find((s) => s.id === scenarioId) ?? SCENARIOS[0]
  const fail = FAILURES.find((f) => f.id === failure)

  /* The sequence of steps this run will take. Declining the budget cap stops
     the run after delegation and goes straight to the audit record. */
  const sequence: StepId[] = useMemo(() => {
    const all = STEPS.map((s) => s.id)
    return failure === 'budget' && decisions.cap === 'no' ? all.filter((id) => ['receive', 'plan', 'route', 'retrieve', 'delegate', 'log'].includes(id)) : all
  }, [failure, decisions.cap])

  const resolved: Resolved[] = useMemo(
    () =>
      sequence.map((id) => {
        const base = STEPS[stepIndex(id)]
        let c = scenario.steps[id]
        let status: StepStatus = 'ok'
        let trace: string[] = []
        let audit: string[] = [BASE_AUDIT[id]]
        const o = fail?.overrides[id]
        if (o) {
          const { status: st, trace: tr, audit: au, noGate: _g, ...rest } = o
          void _g
          c = { ...c, ...rest }
          status = st
          trace = tr ?? []
          audit = [...audit, ...(au ?? [])]
        }
        if (id === 'execute' && decisions.approval === 'no') {
          status = 'block'
          c = { ...c, says: 'Rejected by the operator. The action was not executed. The rejection is recorded.', payload: { executed: false, reason: 'rejected_by_operator' }, ms: 0 }
          audit = ['action_not_executed']
        }
        if (id === 'log' && failure === 'budget' && decisions.cap === 'no') {
          status = 'block'
          c = { ...c, says: 'The operator declined a higher cap. The run stopped at its checkpoint. Nothing was executed.', payload: { executed: false, reason: 'cap_not_raised', checkpoint: 'saved' }, ms: 15 }
          audit = ['run_stopped_at_cap']
        }
        return { id, label: base.label, nodes: base.nodes, status, c, trace, audit }
      }),
    [sequence, scenario, fail, failure, decisions.approval, decisions.cap],
  )

  const total = resolved.length
  const shown = resolved.slice(0, pos)
  const last = shown[shown.length - 1]

  const gateOf = (r: Resolved | undefined): 'cap' | 'approval' | null => {
    if (!r) return null
    if (r.id === 'delegate' && failure === 'budget') return 'cap'
    if (r.id === 'approval' && !fail?.overrides.approval?.noGate) return 'approval'
    return null
  }
  const gate = gateOf(last)
  const waiting = gate !== null && decisions[gate] === undefined
  const complete = pos >= total && !waiting
  const canStep = !waiting && pos < total

  const announce = (m: string) => setNote(m)

  const advance = () => {
    setPos((p) => Math.min(total, p + 1))
    setSel(null)
  }

  /* Autoplay. User-initiated, so it also runs under reduced motion; the
     Pause control is always shown while it runs. */
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  useEffect(() => {
    if (!playing) return
    if (waiting || pos >= total) {
      setPlaying(false)
      return
    }
    timer.current = setTimeout(() => {
      setPos((p) => Math.min(total, p + 1))
      setSel(null)
    }, 1100)
    return () => {
      if (timer.current) clearTimeout(timer.current)
    }
  }, [playing, pos, waiting, total])

  useEffect(() => {
    if (!last) return
    const k = Math.min(pos, total)
    announce(`Step ${k} of ${total}: ${last.label}${waiting ? '. Waiting for your decision.' : ''}`)
  }, [pos, total, last, waiting])

  const reset = () => {
    setPlaying(false)
    setPos(0)
    setDecisions({})
    setSel(null)
    announce('Run reset to the start.')
  }

  const loadCompleted = (sc: string, f: Failure) => {
    setPlaying(false)
    setScenarioId(sc)
    setFailure(f)
    setDecisions(f === 'budget' ? { cap: 'yes', approval: 'yes' } : { approval: 'yes' })
    setPos(STEPS.length)
    setSel(null)
    setSelNode(null)
  }

  const back = () => {
    setPlaying(false)
    const np = Math.max(0, pos - 1)
    const d = { ...decisions }
    const capIdx = resolved.findIndex((r) => r.id === 'delegate')
    const apIdx = resolved.findIndex((r) => r.id === 'approval')
    /* Stepping back to a gate (or before it) asks for the decision again. */
    const clearCap = np <= capIdx + 1
    if (clearCap) delete d.cap
    if (clearCap || (apIdx !== -1 && np <= apIdx + 1)) delete d.approval
    setDecisions(d)
    setPos(np)
    setSel(null)
  }

  const decide = (g: 'cap' | 'approval', v: Decision) => {
    setDecisions((d) => ({ ...d, [g]: v }))
    /* Rejecting the cap changes the sequence; position stays where it is. */
    announce(v === 'yes' ? 'Approved. The run can continue.' : 'Rejected. The run will not execute the action.')
  }

  const togglePlay = () => {
    if (playing) {
      setPlaying(false)
      return
    }
    if (complete) {
      setPos(0)
      setDecisions({})
    }
    setPlaying(true)
  }

  /* Totals and node state. */
  const ms = shown.reduce((a, r) => a + r.c.ms, 0)
  const tokens = shown.reduce((a, r) => a + r.c.tokens, 0)
  const auditLog = shown.flatMap((r) => r.audit.map((a) => ({ a, step: r.label })))
  if (decisions.approval === 'yes' && shown.some((r) => r.id === 'execute')) auditLog.splice(auditLog.length - 1, 0, { a: 'approved_by_operator', step: 'Human approval' })
  if (failure === 'budget' && decisions.cap === 'yes' && shown.some((r) => r.id === 'tool')) auditLog.splice(auditLog.findIndex((x) => x.a === 'tool_called'), 0, { a: 'cap_raised_by_operator', step: 'Delegate to a specialist' })

  const nodeState = (id: NodeId): { on: boolean; seen: boolean; st: StepStatus } => {
    let seen = false
    let st: StepStatus = 'ok'
    for (const r of shown) {
      if (r.nodes.includes(id)) {
        seen = true
        st = r.status
      }
    }
    const on = !!last && last.nodes.includes(id) && !complete
    return { on, seen, st }
  }

  const viewStep = sel !== null ? shown[sel] : last
  const nodeInfo = NODES.find((n) => n.id === (selNode ?? viewStep?.nodes[viewStep.nodes.length - 1] ?? 'request'))

  const result = (() => {
    if (!complete) return null
    const rejected = decisions.approval === 'no' && failure !== 'timeout'
    const stopped = failure === 'budget' && decisions.cap === 'no'
    const outcome = stopped
      ? 'Spend stopped at the cap and the operator did not raise it. The run ended at its checkpoint with nothing executed.'
      : rejected
        ? 'The operator rejected the action. Nothing was executed, and the rejection was logged.'
        : fail
          ? fail.outcome
          : scenario.result
    const executed = !rejected && !stopped && failure !== 'timeout'
    return { outcome, executed }
  })()

  const stCls: Record<StepStatus, string> = { ok: 'var(--color-accent)', warn: 'hsl(40 95% 60%)', block: 'hsl(0 72% 58%)' }
  const radio = (on: boolean) =>
    `flex w-full cursor-pointer items-start gap-3 rounded-lg border px-3 py-2.5 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
      on ? 'border-accent bg-accent-soft text-ink' : 'border-line bg-bg text-muted hover:border-ink/30 hover:text-ink'
    }`
  const ctlBase =
    'inline-flex min-h-10 cursor-pointer items-center justify-center rounded-full border px-4 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'
  const ctl = `${ctlBase} border-line text-ink hover:border-accent/60`
  const ctlPrimary = `${ctlBase} border-accent bg-accent text-bg hover:brightness-110`

  return (
    <div data-studio className="rounded-2xl border border-ink/15 bg-bg">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3 md:px-5">
        <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-ink/80">
          <span aria-hidden="true" className="sdot" data-s={waiting ? 'warn' : complete ? 'ok' : playing ? 'ok' : undefined} />
          {scenario.id} · {failure === 'none' ? 'normal run' : `failure: ${failure}`}
        </p>
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
          Step {Math.min(pos, total)} / {total} · {fmt(ms)} · {tokens} tokens (sample)
        </p>
      </div>

      <div className="grid lg:grid-cols-[17rem_minmax(0,1fr)_21rem]">
        {/* Left: scenario, failure, controls */}
        <div className="space-y-6 border-b border-line p-4 md:p-5 lg:border-b-0 lg:border-r">
          <fieldset>
            <legend className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">1 · Request</legend>
            <div className="mt-3 grid gap-2" role="group" aria-label="Scenario">
              {SCENARIOS.map((s) => (
                <button key={s.id} type="button" aria-pressed={s.id === scenarioId} onClick={() => loadCompleted(s.id, failure)} className={radio(s.id === scenarioId)}>
                  <span>
                    <span className="block font-semibold">{s.name}</span>
                    <span className="mt-0.5 block text-xs leading-snug text-muted">{s.request}</span>
                  </span>
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">2 · Inject a failure</legend>
            <div className="mt-3 grid gap-2" role="group" aria-label="Failure simulation">
              <button type="button" aria-pressed={failure === 'none'} onClick={() => loadCompleted(scenarioId, 'none')} className={radio(failure === 'none')}>
                <span className="font-semibold">None, a normal run</span>
              </button>
              {FAILURES.map((f) => (
                <button key={f.id} type="button" aria-pressed={failure === f.id} onClick={() => loadCompleted(scenarioId, f.id)} className={radio(failure === f.id)}>
                  <span>
                    <span className="block font-semibold">{f.name}</span>
                    <span className="mt-0.5 block text-xs leading-snug text-muted">{f.short}</span>
                  </span>
                </button>
              ))}
            </div>
          </fieldset>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">3 · Run</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button type="button" onClick={togglePlay} className={ctlPrimary} aria-pressed={playing}>
                {playing ? 'Pause' : complete ? 'Replay' : 'Play'}
              </button>
              <button type="button" onClick={advance} disabled={!canStep} className={ctl}>Step</button>
              <button type="button" onClick={back} disabled={pos === 0} className={ctl}>Back</button>
              <button type="button" onClick={reset} className={ctl}>Reset</button>
            </div>
          </div>
        </div>

        {/* Centre: canvas and inspector */}
        <div className="min-w-0 border-b border-line lg:border-b-0 lg:border-r">
          <div className="p-4 md:p-5">
            <div className="hidden md:block">
              <svg viewBox="0 0 960 420" role="group" aria-label="Agent architecture canvas" className="h-auto w-full">
                {EDGES.map(([a, b]) => {
                  const A = NODES.find((n) => n.id === a)!
                  const B = NODES.find((n) => n.id === b)!
                  const act = !!last && last.nodes.includes(a) && last.nodes.includes(b) && !complete
                  const seen = nodeState(a).seen && nodeState(b).seen
                  return (
                    <line key={a + b} x1={A.x} y1={A.y} x2={B.x} y2={B.y} className="studio-edge" data-on={act} stroke={act ? 'var(--color-accent)' : seen ? 'hsl(28 100% 55% / 0.45)' : 'var(--color-line)'} strokeWidth={act ? 2.5 : 1.5} />
                  )
                })}
                {NODES.map((n) => {
                  const s = nodeState(n.id)
                  const stroke = s.on || s.seen ? stCls[s.st] : 'var(--color-line)'
                  const picked = nodeInfo?.id === n.id
                  return (
                    <g
                      key={n.id}
                      className="snode"
                      role="button"
                      tabIndex={0}
                      aria-pressed={picked}
                      aria-label={`${n.label}${s.on ? ', active' : s.seen ? ', used' : ''}`}
                      onClick={() => setSelNode(n.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault()
                          setSelNode(n.id)
                        }
                      }}
                    >
                      <rect className="nbox" x={n.x - 86} y={n.y - 24} width={172} height={48} rx={9} fill={s.on ? 'hsl(28 100% 55% / 0.14)' : 'var(--color-surface)'} stroke={picked ? 'var(--color-ink)' : stroke} strokeWidth={s.on || picked ? 2.5 : 1.5} />
                      <text x={n.x} y={n.y + 5} textAnchor="middle" fontSize={14} fontWeight={600} fill={s.on || s.seen ? 'var(--color-ink)' : 'var(--color-muted)'}>
                        {n.label}
                      </text>
                    </g>
                  )
                })}
              </svg>
            </div>

            {/* Phones: the same nodes as a vertical list. */}
            <ol className="grid gap-2 md:hidden" aria-label="Agent architecture components">
              {NODES.map((n, i) => {
                const s = nodeState(n.id)
                return (
                  <li key={n.id}>
                    <button
                      type="button"
                      onClick={() => setSelNode(n.id)}
                      aria-pressed={nodeInfo?.id === n.id}
                      className={`flex w-full items-center gap-3 rounded-lg border px-3 py-2.5 text-left text-sm ${s.on ? 'border-accent bg-accent-soft' : nodeInfo?.id === n.id ? 'border-ink/50' : 'border-line'} ${s.seen || s.on ? 'text-ink' : 'text-muted'}`}
                    >
                      <span className="font-mono text-[10px] text-accent">{String(i + 1).padStart(2, '0')}</span>
                      <span className="flex-1 font-semibold">{n.label}</span>
                      <span aria-hidden="true" className="sdot" data-s={s.seen || s.on ? s.st : undefined} />
                    </button>
                  </li>
                )
              })}
            </ol>
          </div>

          {/* Inspector */}
          <div className="grid gap-px border-t border-line bg-line md:grid-cols-2">
            <div className="bg-bg p-4 md:p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">Inspector · component</p>
              {nodeInfo && (
                <>
                  <h3 className="mt-2 text-base font-semibold tracking-tight">{nodeInfo.label}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{nodeInfo.plain}</p>
                  <p className="mt-3 font-mono text-[11px] leading-relaxed text-ink/80">{nodeInfo.tech}</p>
                </>
              )}
            </div>
            <div className="min-w-0 bg-bg p-4 md:p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">Inspector · sample payload</p>
              {viewStep ? (
                <>
                  <p className="mt-2 text-sm font-semibold">{viewStep.label}</p>
                  <pre tabIndex={0} aria-label="Sample payload" className="mt-2 max-h-48 overflow-auto rounded-md border border-line bg-surface p-3 font-mono text-[11px] leading-relaxed text-ink/85">
                    {JSON.stringify(viewStep.c.payload, null, 2)}
                  </pre>
                </>
              ) : (
                <p className="mt-2 text-sm text-muted">Press Play or Step to start a run.</p>
              )}
            </div>
          </div>
        </div>

        {/* Right: console and audit */}
        <div className="min-w-0 p-4 md:p-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">Execution console</p>
          {shown.length === 0 ? (
            <p className="mt-3 text-sm text-muted">The run has not started. {scenario.request}</p>
          ) : (
            <ol className="mt-3 max-h-[26rem] space-y-1 overflow-auto pr-1" aria-label="Execution trace">
              {(() => {
                let t = 0
                return shown.map((r, i) => {
                  t += r.c.ms
                  return (
                    <li key={r.id}>
                      <button type="button" onClick={() => setSel(i)} aria-current={viewStep === r ? 'step' : undefined} className={`w-full rounded-md border px-3 py-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-accent ${viewStep === r ? 'border-accent/60 bg-accent-soft' : 'border-transparent hover:border-line'}`}>
                        <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink/70">
                          <span aria-hidden="true" className="sdot" data-s={r.status} />
                          {fmt(t)} · {r.label}
                        </span>
                        <span className="mt-1 block text-[13px] leading-snug text-ink/90">{r.c.says}</span>
                        {r.trace.map((x) => (
                          <span key={x} className="mt-1 block font-mono text-[11px] text-ink/60">› {x}</span>
                        ))}
                      </button>
                    </li>
                  )
                })
              })()}
            </ol>
          )}

          {waiting && gate && (
            <div role="group" aria-label="Decision required" className="mt-4 rounded-lg border border-accent bg-accent-soft p-3">
              <p className="text-sm font-semibold">{gate === 'approval' ? 'Waiting for human approval' : 'Budget cap reached'}</p>
              <p className="mt-1 text-xs leading-relaxed text-ink/80">
                {gate === 'approval' ? 'In a real system a person sees the context here and decides. This choice is simulated.' : 'Continuing needs approval of a higher cap. This choice is simulated.'}
              </p>
              <div className="mt-3 flex gap-2">
                <button type="button" onClick={() => decide(gate, 'yes')} className={ctlPrimary}>{gate === 'approval' ? 'Approve' : 'Raise cap'}</button>
                <button type="button" onClick={() => decide(gate, 'no')} className={ctl}>{gate === 'approval' ? 'Reject' : 'Stop run'}</button>
              </div>
            </div>
          )}

          <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.22em] text-muted">Audit log</p>
          {auditLog.length === 0 ? (
            <p className="mt-2 text-sm text-muted">No entries yet.</p>
          ) : (
            <ol className="mt-2 max-h-40 space-y-0.5 overflow-auto font-mono text-[11px] text-ink/80" aria-label="Audit log">
              {auditLog.map((e, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-muted">{String(i + 1).padStart(2, '0')}</span>
                  <span>{e.a}</span>
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>

      {/* Result */}
      {result && (
        <div className="border-t border-line p-4 md:p-5" data-studio-result>
          <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-start">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">Execution result</p>
              <p className="mt-2 max-w-[72ch] text-sm leading-relaxed text-ink/90">{result.outcome}</p>
              {fail && <p className="mt-2 max-w-[72ch] text-xs leading-relaxed text-muted">{fail.limit}</p>}
              {fail && (
                <ul className="mt-3 flex flex-wrap gap-2" aria-label="What this simulation shows">
                  {fail.shows.map((s) => (
                    <li key={s} className="rounded-full border border-accent/40 bg-accent-soft px-3 py-1 text-xs text-ink/90">{s}</li>
                  ))}
                </ul>
              )}
            </div>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-1 font-mono text-[11px] text-ink/80">
              <dt className="text-muted">Action executed</dt>
              <dd>{result.executed ? 'yes' : 'no'}</dd>
              <dt className="text-muted">Steps</dt>
              <dd>{total}</dd>
              <dt className="text-muted">Audit entries</dt>
              <dd>{auditLog.length}</dd>
              <dt className="text-muted">Time (sample)</dt>
              <dd>{fmt(ms)}</dd>
            </dl>
          </div>
        </div>
      )}

      <p className="border-t border-line px-4 py-3 text-[11px] leading-relaxed text-muted md:px-5">{ILLUSTRATIVE_NOTE}</p>
      <div className="sr-only" role="status" aria-live="polite">{note}</div>
      <noscript>
        <p className="border-t border-line px-4 py-3 text-xs text-muted">The controls need JavaScript. The completed sample run is shown above.</p>
      </noscript>
    </div>
  )
}
