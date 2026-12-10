'use client'

import { useMemo, useState } from 'react'
import {
  AUTO_ACCEPT,
  CLASSES,
  DETECTORS,
  FRAMES_PER_DAY,
  GATE,
  LINE_BUDGET_MS,
  PARTS,
  PART_H,
  PART_W,
  SHARP,
  boxOf,
  candidates,
  clsLabel,
  disposition,
  frameStats,
  isTP,
  partX,
  partY,
  type Cls,
  type Decision,
  type DetectorId,
} from '@/data/aiDev/lab/vision'
import { AMBER, BAD, Frame, OK, Panel, Range, Seg, Stat, btnGhost, btnPrimary, pct, useRun } from './ui'

const CAPTIONS = ['Camera 03 frame captured', 'Frame quality gate', 'Detector selected', 'Boxes, classes, confidence', 'Precision and recall at threshold', 'Low-confidence queue', 'Pass or fail to the line (illustrative)']
const DISCLAIMER =
  'Synthetic frame and simulated detections. The brackets are drawn for this page and the boxes come from a fixed list, not from a model reading pixels. No camera, upload or live inference is involved, and no detector was trained or validated for any customer.'

const hue: Record<Cls, string> = { scratch: 'hsl(28 100% 55%)', dent: 'hsl(206 30% 66%)', crack: 'hsl(8 72% 62%)', hole: 'hsl(150 40% 55%)' }

function Bracket({ x, y, truth, id }: { x: number; y: number; truth: Cls | null; id: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={PART_W} height={PART_H} rx={7} fill="url(#vi-metal)" stroke="hsl(30 8% 30%)" />
      <rect x={6} y={6} width={PART_W - 12} height={14} rx={3} fill="hsl(30 8% 14% / .5)" />
      <circle cx={22} cy={PART_H - 24} r={9} fill="hsl(24 10% 9%)" stroke="hsl(30 8% 36%)" />
      {truth === 'hole' ? <circle cx={PART_W - 22} cy={PART_H - 24} r={9} fill="hsl(30 8% 24%)" /> : <circle cx={PART_W - 22} cy={PART_H - 24} r={9} fill="hsl(24 10% 9%)" stroke="hsl(30 8% 36%)" />}
      <circle cx={PART_W / 2} cy={44} r={11} fill="hsl(24 10% 11%)" stroke="hsl(30 8% 34%)" />
      {truth === 'scratch' && <path d={`M10,${PART_H - 52} L${PART_W - 12},${PART_H - 62}`} stroke="hsl(36 20% 82% / .8)" strokeWidth={1.2} />}
      {truth === 'dent' && <ellipse cx={60} cy={30} rx={13} ry={9} fill="hsl(24 10% 8% / .6)" />}
      {truth === 'crack' && <path d={`M${PART_W / 2 - 14},34 l7,9 l-5,8 l9,10 l-4,9`} fill="none" stroke="hsl(24 10% 5%)" strokeWidth={1.6} />}
      <text x={PART_W - 5} y={PART_H - 4} textAnchor="end" fontSize={8} fill="hsl(28 7% 58%)" className="font-mono">{id}</text>
    </g>
  )
}

export function VisionLab() {
  const run = useRun()
  const [det, setDet] = useState<DetectorId>('edge')
  const [thr, setThr] = useState(0.3)
  const [classes, setClasses] = useState<Set<Cls>>(new Set(CLASSES.map((c) => c.id)))
  const [quality, setQuality] = useState<'sharp' | 'blurred'>('sharp')
  const [key, setKey] = useState(false)
  const [sel, setSel] = useState<string | null>(null)
  const [dec, setDec] = useState<Record<string, Decision | undefined>>({})

  const r = useMemo(() => disposition(det, thr, classes, dec), [det, thr, classes, dec])
  const stats = DETECTORS.map((d) => ({ ...frameStats(d.id), id: d.id }))
  const me = frameStats(det)
  const sharp = SHARP[quality]

  const chg = (f: () => void) => {
    f()
    setDec({})
    run.reset()
  }
  const toggle = (c: Cls) =>
    chg(() => {
      const n = new Set(classes)
      if (n.has(c)) {
        if (n.size > 1) n.delete(c)
      } else n.add(c)
      setClasses(n)
    })

  const reviewNote = r.queue.length
    ? `${r.queue.length} detection${r.queue.length > 1 ? 's' : ''} sit between the ${thr.toFixed(2)} threshold and ${AUTO_ACCEPT.toFixed(2)}. A person confirms or relabels each one before parts are released.`
    : `Every detection is at or above ${AUTO_ACCEPT.toFixed(2)}, so nothing needs relabelling. Approve to release the inspection result.`
  const onRun = () =>
    run.start(quality === 'blurred' ? { stage: 1, message: `Process stopped: frame sharpness ${sharp.toFixed(2)} is below the ${GATE.toFixed(2)} gate. The frame was rejected before inference, so no detections were made.` } : null, reviewNote)

  const release = () => {
    const p = r.failed.size
    run.release(`Inspection released (illustrative): ${p} part${p === 1 ? '' : 's'} sent to reject, ${PARTS.length - p} passed. ${r.relabels} relabelled example${r.relabels === 1 ? '' : 's'} added to the next training batch.`)
  }
  const selCand = candidates(det).find((c) => c.id === sel)

  const shownIds = new Set(r.shown.map((c) => c.id))
  const label = `Synthetic inspection frame, camera 03: twelve brackets on a belt. ${r.shown.length} detections at or above a confidence of ${thr.toFixed(2)}, ${r.tp} correct and ${r.fp} wrong.`

  return (
    <Frame
      run={run}
      captions={CAPTIONS}
      onRun={onRun}
      disclaimer={DISCLAIMER}
      action={
        run.phase === 'error' ? (
          <button type="button" className={btnPrimary} onClick={() => { setQuality('sharp'); setDec({}); run.reset('A sharp frame was captured. Press Run pipeline.') }}>
            Re-capture frame
          </button>
        ) : null
      }
      controls={
        <>
          <Seg name="vi-det" label="Detector" value={det} onChange={(v) => chg(() => setDet(v))} options={DETECTORS.map((d) => ({ id: d.id, label: d.name, sub: d.where }))} />
          <Range label="Confidence threshold" value={thr} min={0.1} max={0.95} step={0.05} onChange={(v) => chg(() => setThr(v))} format={(v) => v.toFixed(2)} hint="Boxes below this are dropped. Between it and 0.80 they wait for review." />
          <fieldset>
            <legend className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Defect types</legend>
            <div className="mt-2 grid grid-cols-2 gap-1.5">
              {CLASSES.map((c) => (
                <label key={c.id} className="relative">
                  <input type="checkbox" checked={classes.has(c.id)} onChange={() => toggle(c.id)} className="peer sr-only" />
                  <span className="flex cursor-pointer items-center gap-2 rounded-lg border border-line px-2.5 py-2 text-[12.5px] text-muted peer-checked:border-ink/40 peer-checked:text-ink peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent">
                    <i className="h-2.5 w-2.5 rounded-sm" style={{ background: hue[c.id], opacity: classes.has(c.id) ? 1 : 0.3 }} />
                    {c.label}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          <Seg
            name="vi-q"
            label="Frame quality"
            value={quality}
            onChange={(v) => chg(() => setQuality(v))}
            options={[
              { id: 'sharp', label: 'Sharp' },
              { id: 'blurred', label: 'Blurred', sub: 'error path' },
            ]}
          />
          <label className="flex cursor-pointer items-center gap-2.5 text-[12.5px] text-muted">
            <input type="checkbox" checked={key} onChange={(e) => setKey(e.target.checked)} className="h-4 w-4 accent-[hsl(28_100%_55%)]" />
            Show the answer key (true defects)
          </label>
        </>
      }
      instrument={
        <>
          <Panel title="Line inspection · camera 03" kicker="EXP-02 · synthetic frame" id="vi-scene-title">
            <div className="overflow-hidden rounded-lg border border-line">
              <svg viewBox="0 0 640 336" width="100%" role="img" aria-label={label} style={{ display: 'block', aspectRatio: '640 / 336', background: 'linear-gradient(#1b1815,#0d0c0b)' }}>
                <defs>
                  <linearGradient id="vi-metal" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="hsl(30 6% 34%)" />
                    <stop offset="1" stopColor="hsl(30 6% 20%)" />
                  </linearGradient>
                </defs>
                {[0, 1].map((rw) => (
                  <g key={rw}>
                    <rect x={0} y={partY(rw) - 14} width={640} height={PART_H + 28} fill="hsl(24 8% 11%)" />
                    <line x1={0} x2={640} y1={partY(rw) - 14} y2={partY(rw) - 14} stroke="hsl(24 9% 20%)" />
                    <line x1={0} x2={640} y1={partY(rw) + PART_H + 14} y2={partY(rw) + PART_H + 14} stroke="hsl(24 9% 20%)" />
                  </g>
                ))}
                <g style={quality === 'blurred' ? { filter: 'blur(3.2px)' } : undefined}>
                  {PARTS.map((p) => (
                    <Bracket key={p.id} x={partX(p.col)} y={partY(p.row)} truth={p.truth} id={p.id} />
                  ))}
                </g>
                {key &&
                  PARTS.filter((p) => p.truth && classes.has(p.truth)).map((p) => (
                    <g key={p.id}>
                      <circle cx={partX(p.col) + PART_W - 8} cy={partY(p.row) + 8} r={7} fill="hsl(24 10% 7%)" stroke="hsl(32 24% 93%)" strokeWidth={1.2} />
                      <text x={partX(p.col) + PART_W - 8} y={partY(p.row) + 11} textAnchor="middle" fontSize={8.5} fill="hsl(32 24% 93%)" className="font-mono">!</text>
                    </g>
                  ))}
                {quality === 'sharp' &&
                  r.shown.map((c) => {
                    const b = boxOf(c)
                    const review = c.conf < AUTO_ACCEPT
                    const col = review ? AMBER : OK
                    const on = sel === c.id
                    const w = Math.max(60, clsLabel(c.cls).length * 5.6 + 34)
                    return (
                      <g key={c.id}>
                        <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={3} fill={on ? `${col.replace(')', ' / .12)')}` : 'none'} stroke={col} strokeWidth={on ? 2.6 : 1.5} strokeDasharray={review ? '5 3' : undefined} />
                        <rect x={b.x} y={b.y - 13} width={w} height={13} fill={col} />
                        <text x={b.x + 3} y={b.y - 3.5} fontSize={8.5} fill="hsl(24 10% 7%)" className="font-mono">{clsLabel(c.cls)} {c.conf.toFixed(2)}</text>
                      </g>
                    )
                  })}
                <rect x={8} y={318} width={282} height={14} fill="rgba(0,0,0,.7)" />
                <text x={14} y={328} fontSize={8.5} fill="hsl(28 7% 58%)" className="font-mono">CAM 03 · SYNTHETIC FRAME · SHARPNESS {sharp.toFixed(2)}</text>
                {quality === 'blurred' && (
                  <g>
                    <rect x={190} y={142} width={260} height={34} rx={4} fill="rgba(0,0,0,.78)" stroke={BAD} />
                    <text x={320} y={163} textAnchor="middle" fontSize={11} fill={BAD} className="font-mono">FRAME REJECTED · TOO BLURRED</text>
                  </g>
                )}
              </svg>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2 md:grid-cols-4">
              <Stat label="Detections" value={String(r.shown.length)} sub={`${r.tp} correct · ${r.fp} wrong`} />
              <Stat label="Precision" value={quality === 'blurred' ? '–' : pct(r.precision)} sub="of boxes shown" />
              <Stat label="Recall" value={quality === 'blurred' ? '–' : pct(r.recall)} sub={`of ${r.gt} true defects`} />
              <Stat label="Undetected" value={quality === 'blurred' ? '–' : String(r.undetected)} sub="defective parts with no box" tone={r.undetected ? BAD : undefined} />
            </div>
            <p className="mt-3 rounded-lg border border-line bg-surface px-3 py-2.5 text-[13px] leading-relaxed">
              {quality === 'blurred'
                ? 'Nothing was inferred. Rejecting a bad frame early is cheaper than trusting a wrong answer.'
                : r.undetected
                  ? `At ${thr.toFixed(2)}, ${r.undetected} defective part${r.undetected > 1 ? 's' : ''} get${r.undetected > 1 ? '' : 's'} no box and would ship. Lowering the threshold finds ${r.undetected > 1 ? 'them' : 'it'} but adds boxes for a person to check.`
                  : r.fp
                    ? `Every true defect has a box. ${r.fp} box${r.fp > 1 ? 'es are' : ' is'} wrong, so ${r.fp > 1 ? 'those parts' : 'that part'} may be stopped for nothing unless a reviewer clears ${r.fp > 1 ? 'them' : 'it'}.`
                    : 'Every true defect has a box and nothing extra is flagged at this setting.'}
            </p>
          </Panel>

          <Panel title="Detections" kicker={`${det === 'edge' ? 'edge detector' : 'cloud model'} · ${r.shown.length} at ≥ ${thr.toFixed(2)}`} id="vi-list-title">
            {quality === 'blurred' ? (
              <p className="text-[13px] text-muted">No detections: the frame did not pass the quality gate.</p>
            ) : r.shown.length === 0 ? (
              <p className="text-[13px] text-muted">No boxes at this threshold. Lower it or select more defect types.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[420px] border-collapse text-left text-[13px]">
                  <caption className="sr-only">Detections at or above the confidence threshold</caption>
                  <thead>
                    <tr className="border-b border-line font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                      <th className="py-2 pr-3 font-normal">Part</th>
                      <th className="py-2 pr-3 font-normal">Class</th>
                      <th className="py-2 pr-3 font-normal">Confidence</th>
                      <th className="py-2 pr-3 font-normal">Status</th>
                      <th className="py-2 font-normal">Truth</th>
                    </tr>
                  </thead>
                  <tbody>
                    {r.shown.map((c) => (
                      <tr key={c.id} className={`border-b border-line ${sel === c.id ? 'bg-accent/10' : ''}`}>
                        <td className="py-1.5 pr-3">
                          <button type="button" onClick={() => setSel(sel === c.id ? null : c.id)} aria-pressed={sel === c.id} className="rounded px-1 py-0.5 font-mono underline-offset-4 hover:underline">
                            {c.part ?? 'belt'}
                          </button>
                        </td>
                        <td className="py-1.5 pr-3">{clsLabel(c.cls)}</td>
                        <td className="py-1.5 pr-3 font-mono tabular-nums">{c.conf.toFixed(2)}</td>
                        <td className="py-1.5 pr-3 text-[12px]" style={{ color: c.conf >= AUTO_ACCEPT ? OK : AMBER }}>{c.conf >= AUTO_ACCEPT ? 'auto-accepted' : 'needs review'}</td>
                        <td className="py-1.5 text-[12px]" style={{ color: isTP(c) ? OK : BAD }}>{isTP(c) ? 'correct' : c.part ? (PARTS.find((p) => p.id === c.part)!.truth ? 'wrong class' : 'false alarm') : 'false alarm'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {selCand && shownIds.has(selCand.id) && (
              <p className="mt-3 text-[12px] leading-relaxed text-muted">
                Selected: {clsLabel(selCand.cls)} on {selCand.part ?? 'the belt'} at {selCand.conf.toFixed(2)}.{' '}
                {isTP(selCand) ? 'This matches a real defect.' : selCand.part && PARTS.find((p) => p.id === selCand.part)!.truth ? `The part is defective but the true class is ${clsLabel(PARTS.find((p) => p.id === selCand.part)!.truth as Cls)}.` : 'Nothing is wrong here; the detector was fooled by glare or a reflection.'}
              </p>
            )}
          </Panel>
        </>
      }
      results={
        <>
          <Panel title="Model comparison" kicker="assumed, not measured" id="vi-cmp-title">
            <div className="space-y-2">
              {stats.map((s) => (
                <div key={s.id} className={`rounded-lg border p-3 ${s.id === det ? 'border-accent bg-accent/10' : 'border-line'}`}>
                  <p className="text-[13px] font-semibold">{s.name}</p>
                  <dl className="mt-2 grid grid-cols-3 gap-2 text-[11px]">
                    <div><dt className="font-mono uppercase tracking-[0.12em] text-muted">Latency</dt><dd className="mt-0.5 font-mono text-[13px] tabular-nums" style={{ color: s.withinBudget ? OK : BAD }}>{s.latencyMs} ms</dd></div>
                    <div><dt className="font-mono uppercase tracking-[0.12em] text-muted">Per 1k</dt><dd className="mt-0.5 font-mono text-[13px] tabular-nums">${s.costPer1k.toFixed(2)}</dd></div>
                    <div><dt className="font-mono uppercase tracking-[0.12em] text-muted">Per shift</dt><dd className="mt-0.5 font-mono text-[13px] tabular-nums">${s.dayCost.toFixed(2)}</dd></div>
                  </dl>
                </div>
              ))}
            </div>
            <p className="mt-3 text-[12px] leading-relaxed text-muted">
              {me.withinBudget ? `${me.name} answers inside the ${LINE_BUDGET_MS} ms line budget.` : `${me.name} takes ${me.latencyMs} ms, longer than the ${LINE_BUDGET_MS} ms line budget, so it would suit batch re-checks rather than the live line.`} A shift is {FRAMES_PER_DAY.toLocaleString()} frames. Latency and cost are assumed for this scenario.
            </p>
          </Panel>

          <Panel title="Human review queue" kicker={`${r.queue.length} waiting`} id="vi-queue-title">
            {quality === 'blurred' ? (
              <p className="text-[13px] text-muted">Nothing to review: the frame was rejected.</p>
            ) : r.queue.length === 0 ? (
              <p className="text-[13px] text-muted">Nothing between {thr.toFixed(2)} and {AUTO_ACCEPT.toFixed(2)} at these settings.</p>
            ) : (
              <ul className="space-y-2">
                {r.queue.map((c) => {
                  const d = dec[c.id]
                  return (
                    <li key={c.id} className="rounded-lg border border-line p-2.5">
                      <p className="flex items-baseline justify-between gap-2 text-[12.5px]">
                        <span><b className="font-mono">{c.part ?? 'belt'}</b> · {clsLabel(c.cls)}</span>
                        <span className="font-mono tabular-nums text-muted">{c.conf.toFixed(2)}</span>
                      </p>
                      <div className="mt-2 flex flex-wrap items-center gap-1.5">
                        <button type="button" aria-pressed={d === 'confirm'} onClick={() => setDec({ ...dec, [c.id]: 'confirm' })} className={`${btnGhost} !px-3 !py-1.5 ${d === 'confirm' ? '!border-accent !bg-accent/15' : ''}`}>Confirm</button>
                        <button type="button" aria-pressed={d === 'ok'} onClick={() => setDec({ ...dec, [c.id]: 'ok' })} className={`${btnGhost} !px-3 !py-1.5 ${d === 'ok' ? '!border-accent !bg-accent/15' : ''}`}>Not a defect</button>
                        <select aria-label={`Relabel ${c.part ?? 'belt'} as another class`} value={d && d !== 'confirm' && d !== 'ok' ? d : ''} onChange={(e) => e.target.value && setDec({ ...dec, [c.id]: e.target.value as Cls })} className="rounded-full border border-line bg-bg px-2.5 py-1.5 text-[12px] text-ink">
                          <option value="">Relabel…</option>
                          {CLASSES.map((k) => (
                            <option key={k.id} value={k.id}>{k.label}</option>
                          ))}
                        </select>
                      </div>
                    </li>
                  )
                })}
              </ul>
            )}
          </Panel>

          <Panel title="Inspection result" kicker={run.phase === 'idle' ? 'waiting' : run.phase} id="vi-out-title">
            <ul className="grid grid-cols-6 gap-1" aria-label="Part results">
              {PARTS.map((p) => {
                const bad = run.phase === 'review' || run.phase === 'done' ? r.failed.has(p.id) : false
                const pend = run.phase === 'review' && r.pending.has(p.id)
                return (
                  <li key={p.id} className="rounded-md border px-1 py-1.5 text-center font-mono text-[9.5px]" style={{ borderColor: bad ? BAD : pend ? AMBER : 'hsl(24 9% 16%)', color: bad ? BAD : pend ? AMBER : 'hsl(28 7% 58%)' }}>
                    {p.id.slice(1)}
                    <span className="sr-only">{bad ? ' fail' : pend ? ' pending review' : ' pass'}</span>
                    <span aria-hidden="true" className="block">{bad ? '✕' : pend ? '?' : '·'}</span>
                  </li>
                )
              })}
            </ul>
            {(run.phase === 'review' || run.phase === 'done') && (
              <div className="mt-3 grid grid-cols-2 gap-2">
                <Stat label="Escaped" value={String(r.escaped)} sub="defective parts passed" tone={r.escaped ? BAD : OK} />
                <Stat label="Relabelled" value={String(r.relabels)} sub="next training batch" />
              </div>
            )}
            {run.phase === 'review' ? (
              <div className="mt-3">
                <button type="button" className={btnPrimary} disabled={!r.resolved} onClick={release}>Approve and release</button>
                {!r.resolved && <p className="mt-2 text-[12px] text-muted">Decide on every queued detection to continue.</p>}
              </div>
            ) : (
              <p className="mt-3 text-[12px] text-muted">{run.phase === 'done' ? 'Released. Change an input to start again.' : 'Run the pipeline to reach the review step.'}</p>
            )}
          </Panel>
        </>
      }
    />
  )
}
