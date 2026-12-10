'use client'

import { useMemo, useState } from 'react'
import {
  GAP_LEN,
  GAP_START,
  LEVELS,
  MODELS,
  PROMO_WEEKS,
  STORES,
  TEST_WEEKS,
  WEEKS,
  bestModel,
  confusion,
  drivers,
  forecast,
  prepare,
  sweep,
  type Level,
  type ModelId,
  type Policy,
  type Scenario,
  type StoreId,
} from '@/data/aiDev/lab/forecast'
import { AMBER, BAD, COOL, Frame, OK, Panel, Range, Seg, Stat, btnGhost, btnPrimary, pct, useRun, useWidth } from './ui'

const CAPTIONS = ['156 weeks × 4 stores loaded', 'Quality checks on the series', 'Fit and compare candidates', 'Forecast with intervals', 'Backtest the last 26 weeks', 'Capacity and anomaly review', 'Order plan to ERP (illustrative)']
const SHOW = 78
const DISCLAIMER =
  'Synthetic data and simulated results. The three candidates are small statistical routines computed in your browser on a generated series, to show how a backtest, an interval and an alert threshold work. They were not trained on, and say nothing about, any real or customer data.'

type Pt = [number, number | null]
function line(points: Pt[], x: (t: number) => number, y: (v: number) => number) {
  let d = ''
  let pen = false
  points.forEach(([t, v]) => {
    if (v === null) {
      pen = false
      return
    }
    d += `${pen ? 'L' : 'M'}${x(t).toFixed(1)},${y(v).toFixed(1)} `
    pen = true
  })
  return d
}

export function ForecastLab() {
  const run = useRun()
  const [store, setStore] = useState<StoreId>('north')
  const [scenario, setScenario] = useState<Scenario>('clean')
  const [policy, setPolicy] = useState<Policy>('none')
  const [picked, setPicked] = useState<ModelId | null>(null)
  const [horizon, setHorizon] = useState(8)
  const [level, setLevel] = useState<Level>(80)
  const [uplift, setUplift] = useState(0)
  const [thr, setThr] = useState(2)
  const [chartRef, W] = useWidth(640)
  const [sweepRef, SW] = useWidth(300)

  const prep = useMemo(() => prepare(store, scenario, policy), [store, scenario, policy])
  const best = bestModel(prep)
  const active = picked ?? best
  const fc = useMemo(() => forecast(prep, active, horizon, level, uplift), [prep, active, horizon, level, uplift])
  const cf = useMemo(() => confusion(prep, active, thr), [prep, active, thr])
  const sw = useMemo(() => sweep(prep, active), [prep, active])
  const drv = useMemo(() => drivers(prep), [prep])
  const mf = prep.models.find((m) => m.id === active)!
  const baseline = prep.models.find((m) => m.id === 'naive')!
  const storeName = prep.store.name

  const chg = (f: () => void) => {
    f()
    run.reset()
  }
  const gapsOpen = scenario === 'gaps' && policy === 'none'

  const rangeWeeks = (ks: number[]) => (ks.length === 1 ? `week ${ks[0]}` : `weeks ${ks[0]}–${ks[ks.length - 1]}`)
  const reviewNote =
    fc.status === 'clear'
      ? `The forecast and its ${level}% interval stay under the ${prep.cap} unit capacity. Approve the order plan to release it.`
      : fc.status === 'possible'
        ? `The point forecast fits, but the ${level}% upper bound reaches capacity in ${rangeWeeks(fc.possibleBreach.map((k) => k))}. A planner decides whether to hold a buffer.`
        : `The forecast itself exceeds the ${prep.cap} unit capacity in ${rangeWeeks(fc.pointBreach)}. Planner sign-off is needed before anything is ordered.`

  const onRun = () =>
    run.start(
      gapsOpen ? { stage: 1, message: `Process stopped: ${GAP_LEN} weeks of sales are missing (weeks ${GAP_START + 1}–${GAP_START + GAP_LEN}). Impute them or exclude them, then run again.` } : null,
      reviewNote,
    )

  const capped = fc.rows.reduce((s, r) => s + Math.min(r.point, prep.cap), 0)
  const trimmed = fc.rows.filter((r) => r.point > prep.cap).length
  const approve = () => run.release(`Order plan released to the ERP (illustrative): ${capped.toLocaleString()} units over ${horizon} weeks${trimmed ? `, ${trimmed} week${trimmed > 1 ? 's' : ''} limited to capacity` : ''}.`)

  /* ---- chart ---- */
  const H = W < 480 ? 250 : 300
  const pad = { l: 42, r: 12, t: 16, b: 26 }
  const t0 = WEEKS - SHOW
  const t1 = WEEKS + horizon - 1
  const X = (t: number) => pad.l + ((t - t0) / (t1 - t0)) * (W - pad.l - pad.r)
  const vis = prep.y.slice(t0).filter((v): v is number => v !== null)
  const lo = Math.min(...vis, ...fc.rows.map((r) => r.lo)) * 0.92
  const hi = Math.max(...vis, ...fc.rows.map((r) => r.hi), prep.cap) * 1.04
  const Y = (v: number) => pad.t + (1 - (v - lo) / (hi - lo)) * (H - pad.t - pad.b)
  const hist: Pt[] = []
  for (let t = t0; t < WEEKS; t++) hist.push([t, prep.y[t]])
  const back: Pt[] = []
  for (let t = prep.upto; t < WEEKS; t++) back.push([t, mf.btPred(t)])
  const band = (a: 'lo' | 'hi' | 'lo50' | 'hi50', b: 'lo' | 'hi' | 'lo50' | 'hi50') => {
    const up = fc.rows.map((r) => `${X(r.t).toFixed(1)},${Y(r[b]).toFixed(1)}`)
    const dn = fc.rows.map((r) => `${X(r.t).toFixed(1)},${Y(r[a]).toFixed(1)}`).reverse()
    return `M${X(WEEKS - 1).toFixed(1)},${Y(prep.y[WEEKS - 1] ?? fc.rows[0].point).toFixed(1)} L${up.join(' L')} L${dn.join(' L')} Z`
  }
  const fcLine = `M${X(WEEKS - 1).toFixed(1)},${Y(prep.y[WEEKS - 1] ?? fc.rows[0].point).toFixed(1)} ` + fc.rows.map((r) => `L${X(r.t).toFixed(1)},${Y(r.point).toFixed(1)}`).join(' ')
  const ticks: number[] = []
  for (let t = t0; t <= t1; t += 13) ticks.push(t)
  const yt = [0, 1, 2, 3].map((i) => lo + ((hi - lo) * i) / 3)
  const alertSet = new Set(cf.alerts)
  const marks = prep.y
    .map((v, t) => ({ v, t, s: mf.score[t] }))
    .filter((m) => m.t >= t0 && m.v !== null && m.s !== null)
    .map((m) => ({ ...m, flagged: alertSet.has(m.t), real: prep.truth[m.t] }))
    .filter((m) => m.flagged || m.real)
  const gapX0 = prep.gapWeeks.length ? X(prep.gapWeeks[0] - 0.5) : 0
  const gapX1 = prep.gapWeeks.length ? X(prep.gapWeeks[prep.gapWeeks.length - 1] + 0.5) : 0

  const label = `Weekly demand for the ${storeName} store: the last ${SHOW} weeks of synthetic history, a ${horizon}-week forecast from the ${MODELS.find((m) => m.id === active)!.name} candidate with a ${level}% interval, and a capacity line at ${prep.cap} units. ${cf.alerts.length} anomaly alerts at a threshold of ${thr.toFixed(1)} sigma.`

  /* ---- sweep chart ---- */
  const SH = 120
  const sp = { l: 28, r: 8, t: 8, b: 20 }
  const SX = (v: number) => sp.l + ((v - 1) / 4) * (SW - sp.l - sp.r)
  const SY = (v: number) => sp.t + (1 - v) * (SH - sp.t - sp.b)
  const sweepPath = (k: 'precision' | 'recall') => line(sw.map((p) => [p.thr, p[k]] as Pt), SX, SY)

  const perYear = cf.evaluated ? (cf.alerts.length / cf.evaluated) * 52 : 0
  const implication =
    cf.precision !== null && cf.precision < 0.6
      ? `A low threshold catches most disruptions but buries the planner in false alarms: about ${perYear.toFixed(1)} alerts a year, ${cf.fp} of them wrong.`
      : cf.recall !== null && cf.recall < 0.5
        ? `A high threshold keeps alerts clean (${cf.fp} false) but ${cf.fn} of ${cf.real} real disruptions pass without a flag.`
        : `A balanced setting: about ${perYear.toFixed(1)} alerts a year, ${cf.tp} real and ${cf.fp} false, with ${cf.fn} real disruption${cf.fn === 1 ? '' : 's'} missed.`

  const uncertainty = (() => {
    const r = fc.rows[Math.min(3, fc.rows.length - 1)]
    return `For week ${r.k} the ${active === best ? 'selected' : 'chosen'} model expects ${r.point} units, and ${level}% of the time the real value should land between ${r.lo} and ${r.hi}. On the last ${fc.coverN} backtest weeks the interval held ${pct(fc.coverage)} of actuals, so treat it as a guide, not a guarantee.`
  })()

  const statusTone = fc.status === 'clear' ? OK : fc.status === 'possible' ? AMBER : BAD

  return (
    <Frame
      run={run}
      captions={CAPTIONS}
      onRun={onRun}
      disclaimer={DISCLAIMER}
      action={
        run.phase === 'error' && gapsOpen ? (
          <div className="flex flex-wrap gap-2">
            <button type="button" className={btnPrimary} onClick={() => { setPolicy('impute'); run.reset('Missing weeks will be filled by interpolation. Press Run pipeline.') }}>
              Impute missing weeks
            </button>
            <button type="button" className={btnGhost} onClick={() => { setPolicy('exclude'); run.reset('Missing weeks will be left out of the fit. Press Run pipeline.') }}>
              Exclude them
            </button>
          </div>
        ) : null
      }
      controls={
        <>
          <Seg name="fc-store" label="Store" value={store} onChange={(v) => chg(() => setStore(v))} options={STORES.map((s) => ({ id: s.id, label: s.name }))} />
          <Seg
            name="fc-data"
            label="Data quality"
            value={scenario}
            onChange={(v) => chg(() => { setScenario(v); setPolicy('none') })}
            options={[
              { id: 'clean', label: 'Complete' },
              { id: 'gaps', label: `${GAP_LEN} weeks missing`, sub: 'error path' },
            ]}
          />
          {scenario === 'gaps' && (
            <p className="-mt-2 text-[11px] leading-snug text-muted">
              {policy === 'none' ? 'Unresolved: the run will stop at Process.' : policy === 'impute' ? 'Handled by interpolation.' : 'Handled by excluding the weeks.'}
            </p>
          )}
          <Range label="Horizon" value={horizon} min={4} max={26} step={1} onChange={(v) => chg(() => setHorizon(v))} format={(v) => `${v} weeks`} hint="Longer horizons widen the interval." />
          <Range label="Promotion what-if" value={uplift} min={0} max={30} step={1} onChange={(v) => chg(() => setUplift(v))} format={(v) => (v ? `+${v}%` : 'none')} hint={`Lifts weeks ${PROMO_WEEKS[0]}–${PROMO_WEEKS[PROMO_WEEKS.length - 1]} of the forecast. A what-if, not learned from data.`} />
          <Seg name="fc-level" label="Interval" value={String(level) as `${Level}`} onChange={(v) => chg(() => setLevel(Number(v) as Level))} options={LEVELS.filter((l) => l !== 50).map((l) => ({ id: String(l) as `${Level}`, label: `${l}%` }))} />
        </>
      }
      instrument={
        <>
          <Panel title={`${storeName} store · weekly demand`} kicker="EXP-01 · simulated" id="fc-chart-title">
            <div ref={chartRef}>
              <svg viewBox={`0 0 ${W} ${H}`} width="100%" height={H} role="img" aria-label={label} style={{ display: 'block' }}>
                {yt.map((v, i) => (
                  <g key={i}>
                    <line x1={pad.l} x2={W - pad.r} y1={Y(v)} y2={Y(v)} stroke="hsl(24 9% 16%)" strokeDasharray="2 4" />
                    <text x={pad.l - 6} y={Y(v) + 3} textAnchor="end" fontSize={10} fill="hsl(28 7% 58%)" className="font-mono">{Math.round(v)}</text>
                  </g>
                ))}
                <rect x={X(prep.upto)} y={pad.t} width={X(WEEKS - 1) - X(prep.upto)} height={H - pad.t - pad.b} fill="hsl(206 30% 66% / .06)" />
                <text x={X(prep.upto) + 5} y={pad.t + 11} fontSize={9} fill={COOL} className="font-mono">{W < 480 ? 'BACKTEST' : `BACKTEST · ${TEST_WEEKS} WEEKS`}</text>
                {prep.gapWeeks.length > 0 && (
                  <g>
                    <rect x={gapX0} y={pad.t} width={gapX1 - gapX0} height={H - pad.t - pad.b} fill={policy === 'none' ? 'hsl(8 72% 62% / .16)' : 'hsl(26 6% 40% / .18)'} />
                    <text x={(gapX0 + gapX1) / 2} y={H - pad.b - 6} textAnchor="middle" fontSize={9} fill={policy === 'none' ? BAD : 'hsl(28 7% 58%)'} className="font-mono">{policy === 'impute' ? 'IMPUTED' : policy === 'exclude' ? 'EXCLUDED' : 'MISSING'}</text>
                  </g>
                )}
                <path d={band('lo', 'hi')} fill="hsl(28 100% 55% / .16)" />
                <path d={band('lo50', 'hi50')} fill="hsl(28 100% 55% / .24)" />
                <line x1={pad.l} x2={W - pad.r} y1={Y(prep.cap)} y2={Y(prep.cap)} stroke={BAD} strokeDasharray="5 4" strokeWidth={1.2} />
                <text x={pad.l + 4} y={Y(prep.cap) - 5} fontSize={9.5} fill={BAD} className="font-mono">CAPACITY {prep.cap}</text>
                <path d={line(hist, X, Y)} fill="none" stroke="hsl(36 20% 80%)" strokeWidth={1.5} />
                <path d={line(back, X, Y)} fill="none" stroke={COOL} strokeWidth={1.3} strokeDasharray="4 3" />
                <path d={fcLine} fill="none" stroke={AMBER} strokeWidth={2.2} />
                {fc.rows.filter((r) => r.promo).map((r) => (
                  <circle key={r.k} cx={X(r.t)} cy={Y(r.point)} r={3.5} fill="hsl(24 10% 7%)" stroke={AMBER} strokeWidth={1.6} />
                ))}
                {fc.rows.filter((r) => r.point > prep.cap).map((r) => (
                  <circle key={`b${r.k}`} cx={X(r.t)} cy={Y(r.point)} r={5} fill="none" stroke={BAD} strokeWidth={1.8} />
                ))}
                <line x1={X(WEEKS - 0.5)} x2={X(WEEKS - 0.5)} y1={pad.t} y2={H - pad.b} stroke="hsl(26 6% 40%)" strokeDasharray="3 3" />
                <text x={X(WEEKS - 0.5) + 5} y={pad.t + 11} fontSize={9} fill="hsl(28 7% 58%)" className="font-mono">NOW</text>
                {marks.map((m) =>
                  m.flagged ? (
                    <circle key={m.t} cx={X(m.t)} cy={Y(m.v as number)} r={4.2} fill={m.real ? OK : 'transparent'} stroke={m.real ? OK : AMBER} strokeWidth={1.6} />
                  ) : (
                    <g key={m.t} stroke={BAD} strokeWidth={1.6}>
                      <line x1={X(m.t) - 3.5} x2={X(m.t) + 3.5} y1={Y(m.v as number) - 3.5} y2={Y(m.v as number) + 3.5} />
                      <line x1={X(m.t) - 3.5} x2={X(m.t) + 3.5} y1={Y(m.v as number) + 3.5} y2={Y(m.v as number) - 3.5} />
                    </g>
                  ),
                )}
                {ticks.map((t) => (
                  <text key={t} x={X(t)} y={H - 7} textAnchor="middle" fontSize={10} fill="hsl(28 7% 58%)" className="font-mono">{`W${t + 1}`}</text>
                ))}
              </svg>
            </div>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-[11px] text-muted" aria-label="Chart key">
              <li className="flex items-center gap-1.5"><i className="h-0.5 w-4" style={{ background: 'hsl(36 20% 80%)' }} />History</li>
              <li className="flex items-center gap-1.5"><i className="h-0.5 w-4 border-t-2 border-dashed" style={{ borderColor: COOL }} />Backtest prediction</li>
              <li className="flex items-center gap-1.5"><i className="h-0.5 w-4" style={{ background: AMBER }} />Forecast and {level}% interval</li>
              <li className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full" style={{ background: OK }} />Alert, real disruption</li>
              <li className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full border-2" style={{ borderColor: AMBER }} />Alert, false alarm</li>
              <li className="flex items-center gap-1.5"><span style={{ color: BAD }}>✕</span>Real, missed</li>
            </ul>
            <div className="sr-only"><table>
              <caption>Forecast by week for the {storeName} store</caption>
              <thead><tr><th>Week</th><th>Forecast</th><th>Lower {level}%</th><th>Upper {level}%</th></tr></thead>
              <tbody>{fc.rows.map((r) => <tr key={r.k}><td>{r.k}</td><td>{r.point}</td><td>{r.lo}</td><td>{r.hi}</td></tr>)}</tbody>
            </table></div>
          </Panel>

          <Panel title="Anomaly detection" kicker={`${MODELS.find((m) => m.id === active)!.name} · ${cf.evaluated} weeks scored`} id="fc-anom-title">
            <Range label="Alert threshold" value={thr} min={1} max={5} step={0.1} onChange={setThr} format={(v) => `${v.toFixed(1)} σ`} hint="A week is flagged when it lands this many robust standard deviations from the fit." />
            <div className="mt-4 grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
              <div>
                <table className="w-full border-separate border-spacing-1 text-center text-sm" aria-label="Confusion matrix">
                  <thead>
                    <tr className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">
                      <th />
                      <th scope="col" className="font-normal">Flagged</th>
                      <th scope="col" className="font-normal">Not flagged</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row" className="pr-1 text-right font-mono text-[9.5px] font-normal uppercase tracking-[0.14em] text-muted">Real</th>
                      <td className="rounded-lg py-3" style={{ background: 'hsl(150 40% 55% / .14)' }}><b className="font-mono text-lg tabular-nums">{cf.tp}</b><span className="block text-[10px] text-muted">true positive</span></td>
                      <td className="rounded-lg py-3" style={{ background: 'hsl(8 72% 62% / .14)' }}><b className="font-mono text-lg tabular-nums">{cf.fn}</b><span className="block text-[10px] text-muted">missed</span></td>
                    </tr>
                    <tr>
                      <th scope="row" className="pr-1 text-right font-mono text-[9.5px] font-normal uppercase tracking-[0.14em] text-muted">Normal</th>
                      <td className="rounded-lg py-3" style={{ background: 'hsl(28 100% 55% / .13)' }}><b className="font-mono text-lg tabular-nums">{cf.fp}</b><span className="block text-[10px] text-muted">false alarm</span></td>
                      <td className="rounded-lg py-3 bg-ink/5"><b className="font-mono text-lg tabular-nums">{cf.tn}</b><span className="block text-[10px] text-muted">true negative</span></td>
                    </tr>
                  </tbody>
                </table>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  <Stat label="Precision" value={pct(cf.precision)} />
                  <Stat label="Recall" value={pct(cf.recall)} />
                  <Stat label="F1" value={cf.f1 === null ? '–' : cf.f1.toFixed(2)} />
                </div>
              </div>
              <div>
                <div ref={sweepRef}>
                  <svg viewBox={`0 0 ${SW} ${SH}`} width="100%" height={SH} role="img" aria-label={`Precision and recall as the alert threshold moves from 1 to 5 sigma. At ${thr.toFixed(1)} sigma, precision is ${pct(cf.precision)} and recall is ${pct(cf.recall)}.`} style={{ display: 'block' }}>
                    {[0, 0.5, 1].map((v) => (
                      <g key={v}>
                        <line x1={sp.l} x2={SW - sp.r} y1={SY(v)} y2={SY(v)} stroke="hsl(24 9% 16%)" strokeDasharray="2 4" />
                        <text x={sp.l - 5} y={SY(v) + 3} textAnchor="end" fontSize={9} fill="hsl(28 7% 58%)" className="font-mono">{v * 100}</text>
                      </g>
                    ))}
                    <path d={sweepPath('precision')} fill="none" stroke={AMBER} strokeWidth={1.8} />
                    <path d={sweepPath('recall')} fill="none" stroke={COOL} strokeWidth={1.8} />
                    <line x1={SX(thr)} x2={SX(thr)} y1={sp.t} y2={SH - sp.b} stroke="hsl(32 24% 93%)" strokeWidth={1} />
                    {cf.precision !== null && <circle cx={SX(thr)} cy={SY(cf.precision)} r={3.5} fill={AMBER} />}
                    {cf.recall !== null && <circle cx={SX(thr)} cy={SY(cf.recall)} r={3.5} fill={COOL} />}
                    {[1, 2, 3, 4, 5].map((v) => (
                      <text key={v} x={SX(v)} y={SH - 5} textAnchor="middle" fontSize={9} fill="hsl(28 7% 58%)" className="font-mono">{v}σ</text>
                    ))}
                  </svg>
                </div>
                <p className="mt-1 flex gap-4 text-[11px] text-muted"><span><b style={{ color: AMBER }}>━</b> precision</span><span><b style={{ color: COOL }}>━</b> recall</span></p>
              </div>
            </div>
            <p className="mt-4 rounded-lg border border-line bg-surface px-3 py-2.5 text-[13px] leading-relaxed text-ink">{implication}</p>
          </Panel>
        </>
      }
      results={
        <>
          <Panel title="Model comparison" kicker="MAPE · lower is better" id="fc-models-title">
            <fieldset>
              <legend className="sr-only">Choose the model that produces the forecast</legend>
              <div className="space-y-2">
                {prep.models.map((m) => {
                  const meta = MODELS.find((x) => x.id === m.id)!
                  const gain = (baseline.mape - m.mape) / baseline.mape
                  const maxM = Math.max(...prep.models.map((x) => x.mape))
                  return (
                    <label key={m.id} className="relative block">
                      <input type="radio" name="fc-model" checked={active === m.id} onChange={() => chg(() => setPicked(m.id))} className="peer sr-only" />
                      <span className="block cursor-pointer rounded-lg border border-line p-3 peer-checked:border-accent peer-checked:bg-accent/10 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent">
                        <span className="flex items-baseline justify-between gap-2">
                          <span className="text-[13px] font-semibold">{meta.name}</span>
                          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">{meta.tag}{m.id === best ? ' · best' : ''}</span>
                        </span>
                        <span className="mt-2 flex items-center gap-3">
                          <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-ink/10"><span className="block h-full rounded-full" style={{ width: `${(m.mape / maxM) * 100}%`, background: m.id === best ? AMBER : 'hsl(28 7% 58%)' }} /></span>
                          <span className="font-mono text-[13px] tabular-nums">{(m.mape * 100).toFixed(1)}%</span>
                        </span>
                        <span className="mt-1 block text-[11px] leading-snug text-muted">{m.id === 'naive' ? meta.blurb : `${gain >= 0 ? `${(gain * 100).toFixed(0)}% lower` : `${(-gain * 100).toFixed(0)}% higher`} error than the baseline. ${meta.blurb}`}</span>
                      </span>
                    </label>
                  )
                })}
              </div>
            </fieldset>
            <p className="mt-3 text-[11px] leading-snug text-muted">
              Fitted on weeks 1–{prep.upto}, scored on weeks {prep.upto + 1}–{WEEKS}. RMSE {mf.rmse.toFixed(0)} units · bias {mf.bias >= 0 ? '+' : ''}{mf.bias.toFixed(0)}.
            </p>
          </Panel>

          <Panel title="Series drivers" kicker="share of variation" id="fc-drivers-title">
            <ul className="space-y-2">
              {drv.map((d) => (
                <li key={d.name}>
                  <div className="flex justify-between text-[12px]"><span>{d.name}</span><span className="font-mono tabular-nums text-muted">{pct(d.share)}</span></div>
                  <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-ink/10"><div className="h-full rounded-full bg-accent" style={{ width: `${d.share * 100}%` }} /></div>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[11px] leading-snug text-muted">Measured from the generated series, not assumed.</p>
          </Panel>

          <Panel title="Uncertainty, in plain language" id="fc-unc-title">
            <p className="text-[13px] leading-relaxed text-muted">{uncertainty}</p>
          </Panel>

          <Panel title="Human review and outcome" kicker={run.phase === 'idle' ? 'waiting' : run.phase} id="fc-review-title">
            <div className="grid grid-cols-2 gap-2">
              <Stat label="Plan" value={`${fc.total.toLocaleString()}`} sub={`units over ${horizon} weeks`} />
              <Stat label="Peak" value={`${fc.peak.point}`} sub={`week ${fc.peak.k} · cap ${prep.cap}`} tone={statusTone} />
            </div>
            <p className="mt-3 text-[13px] leading-relaxed text-muted">
              {fc.status === 'clear' && 'Within capacity, including the upper bound.'}
              {fc.status === 'possible' && `The upper bound passes capacity in ${rangeWeeks(fc.possibleBreach)}; the forecast itself does not.`}
              {fc.status === 'breach' && `The forecast passes capacity in ${rangeWeeks(fc.pointBreach)}.`}
            </p>
            {run.phase === 'review' ? (
              <div className="mt-3 flex flex-wrap gap-2">
                <button type="button" className={btnPrimary} onClick={approve}>{fc.status === 'clear' ? 'Approve order plan' : 'Approve, limit to capacity'}</button>
                {fc.status !== 'clear' && <button type="button" className={btnGhost} onClick={() => run.hold('Escalated to the planner. Nothing was ordered.')}>Escalate to planner</button>}
              </div>
            ) : (
              <p className="mt-3 text-[12px] text-muted">{run.phase === 'done' ? 'Released. Change an input to start again.' : run.phase === 'held' ? 'Held for the planner.' : 'Run the pipeline to reach the review step.'}</p>
            )}
          </Panel>
        </>
      }
    />
  )
}
