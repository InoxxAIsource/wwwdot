'use client'

import { useMemo, useState } from 'react'
import { DRIFT_ALERT, MODELS, SLICES, driftSeries, evaluateModel, gates, serving, type Batch, type ModelId } from '@/data/aiDev/lab/release'
import { AMBER, BAD, COOL, Frame, OK, Panel, Seg, Stat, btnPrimary, pct, useRun, useWidth } from './ui'

const CAPTIONS = ['Candidate and eval set', 'Score 4,000 cases', 'Latency and cost', 'Compare with production', 'Release gates and drift', 'Release owner', 'Canary traffic (illustrative)']
const DISCLAIMER = 'Synthetic evaluation data. Model versions, latencies and prices are invented for this demonstration; the metrics are computed from the synthetic scores. Nothing was trained or deployed for any customer.'

export function ReleaseLab() {
  const run = useRun()
  const [candidate, setCandidate] = useState<ModelId>('v14')
  const [canary, setCanary] = useState<'1' | '10' | '50'>('10')
  const [batch, setBatch] = useState<'1' | '8' | '32'>('8')
  const [inputs, setInputs] = useState<'stable' | 'shifted'>('stable')

  const b = Number(batch) as Batch
  const prod = useMemo(() => evaluateModel('v12'), [])
  const cand = useMemo(() => evaluateModel(candidate), [candidate])
  const serve = useMemo(() => serving(candidate, b), [candidate, b])
  const checks = useMemo(() => gates(candidate, b), [candidate, b])
  const drift = useMemo(() => driftSeries(inputs === 'shifted'), [inputs])
  const alarm = drift.findIndex((v) => v > DRIFT_ALERT)
  const failed = checks.filter((g) => !g.ok)
  const [ref, w] = useWidth()
  const H = 120
  const top = Math.max(0.45, ...drift)
  const x = (i: number) => 8 + (i * (w - 16)) / 29
  const y = (v: number) => H - 8 - (v / top) * (H - 20)

  const change = () => run.reset()
  const blocker =
    alarm >= 0
      ? { stage: 4, message: `Drift alarm on day ${alarm + 1}: inputs no longer match the evaluation set. Traffic stays on v12, the release rolls back and a retraining ticket is opened (illustrative).` }
      : failed.length
        ? { stage: 4, message: `${MODELS[candidate].name} is blocked by ${failed.length} gate${failed.length > 1 ? 's' : ''}: ${failed.map((g) => g.label.toLowerCase()).join('; ')}. Production stays on v12.` }
        : null
  const onRun = () => run.start(blocker, `All gates pass. The release owner can send ${canary}% of traffic to ${MODELS[candidate].name}, with rollback if a gate fails later.`)
  const share = run.phase === 'done' ? Number(canary) : 0
  const judged = run.stage >= 4

  const log = [
    run.stage >= 1 && `eval: ${MODELS[candidate].name} scored 4,000 synthetic cases`,
    run.stage >= 2 && `serving: batch ${batch}, p95 ${Math.round(serve.p95)} ms`,
    judged && `gates: ${4 - failed.length} of 4 pass`,
    judged && alarm >= 0 && `monitor: drift index ${drift[alarm].toFixed(2)} over ${DRIFT_ALERT} on day ${alarm + 1}`,
    run.phase === 'error' && 'router: 100% v12 (rollback rule)',
    run.phase === 'done' && `router: ${canary}% ${MODELS[candidate].name}, ${100 - Number(canary)}% v12`,
  ].filter(Boolean) as string[]

  return (
    <Frame
      run={run}
      captions={CAPTIONS}
      onRun={onRun}
      runLabel="Run release check"
      disclaimer={DISCLAIMER}
      controls={
        <>
          <Seg name="rel-model" label="Candidate" value={candidate} onChange={(v) => { setCandidate(v); change() }} options={(['v13', 'v14'] as ModelId[]).map((id) => ({ id, label: MODELS[id].name, sub: MODELS[id].note }))} />
          <Seg name="rel-batch" label="Batch size" value={batch} onChange={(v) => { setBatch(v); change() }} options={[{ id: '1', label: '1' }, { id: '8', label: '8' }, { id: '32', label: '32' }]} />
          <Seg name="rel-canary" label="Canary traffic" value={canary} onChange={(v) => { setCanary(v); change() }} options={[{ id: '1', label: '1%' }, { id: '10', label: '10%' }, { id: '50', label: '50%' }]} />
          <Seg name="rel-inputs" label="Live inputs" value={inputs} onChange={(v) => { setInputs(v); change() }} options={[{ id: 'stable', label: 'Stable' }, { id: 'shifted', label: 'Shifted', sub: 'error path' }]} />
        </>
      }
      instrument={
        <>
          <Panel title="Traffic" kicker={share ? `${share}% canary` : '100% production'} id="rel-traffic-title">
            <div className="flex h-12 overflow-hidden rounded-lg border border-line font-mono text-[11px]" role="img" aria-label={`Traffic: ${100 - share}% to v12, ${share}% to ${MODELS[candidate].name}.`}>
              <div className="flex items-center overflow-hidden whitespace-nowrap bg-ink/10 pl-3" style={{ width: `${100 - share}%`, transition: 'width .6s' }}>v12 · {100 - share}%</div>
              <div className="flex items-center justify-center overflow-hidden whitespace-nowrap text-bg" style={{ width: `${share}%`, minWidth: share ? '5rem' : 0, background: AMBER, transition: 'width .6s' }}>{share ? `${MODELS[candidate].name} · ${share}%` : ''}</div>
            </div>
          </Panel>
          <Panel title="Performance by slice" kicker="F1, higher is better" id="rel-slices-title">
            <ul className="space-y-3">
              {SLICES.map((s, i) => {
                const a = prod.slices[i].f1
                const c = cand.slices[i].f1
                const bad = c - a < -0.03
                return (
                  <li key={s} data-slice={s} className="grid grid-cols-[5.5rem_minmax(0,1fr)_4.5rem] items-center gap-3 text-[12px]">
                    <span className="text-muted">{s}</span>
                    <span className="space-y-1" aria-hidden="true">
                      <span className="block h-1.5 rounded-full bg-ink/10"><span className="block h-full rounded-full bg-ink/50" style={{ width: `${a * 100}%` }} /></span>
                      <span className="block h-1.5 rounded-full bg-ink/10"><span className="block h-full rounded-full" style={{ width: `${c * 100}%`, background: bad ? BAD : AMBER, transition: 'width .4s' }} /></span>
                    </span>
                    <span className="text-right font-mono tabular-nums" style={{ color: bad ? BAD : 'inherit' }}>{c.toFixed(2)}<span className="sr-only">, version 12 scores {a.toFixed(2)}</span><span className="block text-[10px] text-muted">v12 {a.toFixed(2)}</span></span>
                  </li>
                )
              })}
            </ul>
          </Panel>
          <Panel title="Input drift, 30 days" kicker={`alert at ${DRIFT_ALERT}`} id="rel-drift-title">
            <div ref={ref}>
              <svg width={w} height={H} viewBox={`0 0 ${w} ${H}`} role="img" aria-label={alarm >= 0 ? `Drift index crosses the alert line on day ${alarm + 1}.` : 'Drift index stays below the alert line for all 30 days.'} style={{ display: 'block', maxWidth: '100%' }}>
                <line x1={8} x2={w - 8} y1={y(DRIFT_ALERT)} y2={y(DRIFT_ALERT)} stroke={BAD} strokeDasharray="4 4" />
                <polyline points={drift.map((v, i) => `${x(i)},${y(v)}`).join(' ')} fill="none" stroke={alarm >= 0 ? AMBER : COOL} strokeWidth={2} />
                {alarm >= 0 && <circle cx={x(alarm)} cy={y(drift[alarm])} r={4.5} fill={BAD} />}
                <text x={8} y={y(DRIFT_ALERT) - 5} fontSize={10} fill="hsl(28 7% 58%)">alert</text>
              </svg>
            </div>
          </Panel>
        </>
      }
      results={
        <>
          <Panel title="Release gates" kicker={`${4 - failed.length} of 4 pass`} id="rel-gates-title">
            <ul className="space-y-2">
              {checks.map((g) => (
                <li key={g.id} data-gate={g.id} data-ok={g.ok} className="flex gap-2.5 text-[12.5px] leading-snug">
                  <span aria-hidden="true" className="mt-0.5 font-mono" style={{ color: g.ok ? OK : BAD }}>{g.ok ? '✓' : '✕'}</span>
                  <span>{g.label}<span className="sr-only">{g.ok ? ', passes' : ', fails'}</span><span className="block font-mono text-[11px] text-muted">{g.detail}</span></span>
                </li>
              ))}
            </ul>
          </Panel>
          <div className="grid grid-cols-2 gap-2">
            <Stat label="Precision" value={pct(cand.all.precision)} sub={`v12 ${pct(prod.all.precision)}`} />
            <Stat label="Recall" value={pct(cand.all.recall)} sub={`v12 ${pct(prod.all.recall)}`} />
            <Stat label="p95 latency" value={`${Math.round(serve.p95)} ms`} sub={`median ${Math.round(serve.p50)} ms`} />
            <Stat label="Per 1,000" value={`$${serve.price.toFixed(2)}`} sub="assumed price" />
          </div>
          <Panel title="Confusion matrix" kicker={MODELS[candidate].name} id="rel-matrix-title">
            <table className="w-full border-separate border-spacing-1 text-center font-mono text-[12px] tabular-nums">
              <thead><tr className="text-[10px] uppercase text-muted"><td /><th scope="col" className="font-normal">Flagged</th><th scope="col" className="font-normal">Passed</th></tr></thead>
              <tbody>
                <tr><th scope="row" className="text-left text-[10px] font-normal uppercase text-muted">Positive</th><td className="rounded-md bg-ink/10 py-2">{cand.all.tp}</td><td className="rounded-md border border-line py-2" style={{ color: AMBER }}>{cand.all.fn}</td></tr>
                <tr><th scope="row" className="text-left text-[10px] font-normal uppercase text-muted">Negative</th><td className="rounded-md border border-line py-2" style={{ color: AMBER }}>{cand.all.fp}</td><td className="rounded-md bg-ink/10 py-2">{cand.all.tn}</td></tr>
              </tbody>
            </table>
          </Panel>
          <Panel title="Release owner" kicker={run.phase === 'idle' ? 'waiting' : run.phase} id="rel-owner-title">
            {run.phase === 'review' ? (
              <button type="button" className={btnPrimary} onClick={() => run.release(`Canary started (illustrative): ${canary}% of traffic to ${MODELS[candidate].name}. v12 keeps the rest.`)}>Approve canary</button>
            ) : (
              <p className="text-[12px] text-muted">{run.phase === 'done' ? 'Canary running. Change an input to start again.' : run.phase === 'error' ? 'Blocked. Production unchanged.' : 'Run the release check to reach approval.'}</p>
            )}
            <ol className="mt-3 min-h-[3rem] space-y-1 rounded-lg bg-bg p-2.5 font-mono text-[11px] leading-snug text-muted" aria-label="Release log">
              {log.length ? log.map((l) => <li key={l}>{l}</li>) : <li>log: nothing run yet</li>}
            </ol>
          </Panel>
        </>
      }
    />
  )
}
