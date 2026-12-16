/*
  Experiment 06: model evaluation, inference and MLOps.

  A synthetic evaluation set of 4,000 cases in four slices, scored by three
  invented model versions with a fixed seed. Metrics, latency percentiles and
  the drift index are computed from those scores. Latency and price figures are
  assumptions for the demonstration, not measurements of any model.
*/
export const SLICES = ['Returning', 'New', 'Mobile', 'Long tail'] as const
export type ModelId = 'v12' | 'v13' | 'v14'
export const MODELS: Record<ModelId, { name: string; note: string; sep: number[]; latency: number; price: number }> = {
  v12: { name: 'v12', note: 'in production', sep: [2.1, 1.8, 1.9, 1.6], latency: 48, price: 0.4 },
  v13: { name: 'v13', note: 'small update', sep: [2.7, 2.4, 2.4, 0.9], latency: 55, price: 0.45 },
  v14: { name: 'v14', note: 'larger model', sep: [2.7, 2.4, 2.4, 2.1], latency: 74, price: 1.1 },
}
export const BUDGET = { p95: 140, price: 1.5, sliceDrop: 0.03 }
const THRESHOLD = 0.5

function rng(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const normal = (r: () => number) => Math.sqrt(-2 * Math.log(r() || 1e-9)) * Math.cos(2 * Math.PI * r())

const CASES = (() => {
  const r = rng(7)
  return Array.from({ length: 4000 }, (_, i) => ({ slice: i % 4, label: r() < 0.25, noise: normal(r), wait: normal(r) }))
})()

export type Metrics = { precision: number; recall: number; f1: number; tp: number; fp: number; fn: number; tn: number }
function measure(model: ModelId, slice?: number): Metrics {
  const m = MODELS[model]
  let tp = 0
  let fp = 0
  let fn = 0
  let tn = 0
  for (const c of CASES) {
    if (slice !== undefined && c.slice !== slice) continue
    const sep = m.sep[c.slice]
    const z = c.noise + (c.label ? sep : 0)
    const score = 1 / (1 + Math.exp(-(z - sep / 2 - 0.35) * sep))
    const flag = score >= THRESHOLD
    if (flag && c.label) tp++
    else if (flag) fp++
    else if (c.label) fn++
    else tn++
  }
  const precision = tp / (tp + fp || 1)
  const recall = tp / (tp + fn || 1)
  return { tp, fp, fn, tn, precision, recall, f1: (2 * precision * recall) / (precision + recall || 1) }
}

export type Batch = 1 | 8 | 32
/* Bigger batches wait longer and cost less per call. */
const BATCH: Record<Batch, { wait: number; price: number }> = { 1: { wait: 0, price: 1.6 }, 8: { wait: 18, price: 1 }, 32: { wait: 62, price: 0.7 } }
export function serving(model: ModelId, batch: Batch) {
  const m = MODELS[model]
  const times = CASES.map((c) => m.latency * Math.exp(0.22 * c.wait) + BATCH[batch].wait).sort((a, b) => a - b)
  return { p50: times[Math.floor(times.length * 0.5)], p95: times[Math.floor(times.length * 0.95)], price: m.price * BATCH[batch].price }
}

export function evaluateModel(model: ModelId) {
  return { all: measure(model), slices: SLICES.map((_, i) => measure(model, i)) }
}

export type Gate = { id: string; label: string; ok: boolean; detail: string }
export function gates(candidate: ModelId, batch: Batch): Gate[] {
  const c = evaluateModel(candidate)
  const p = evaluateModel('v12')
  const s = serving(candidate, batch)
  const worst = c.slices.map((m, i) => ({ slice: SLICES[i], d: m.f1 - p.slices[i].f1 })).reduce((a, b) => (b.d < a.d ? b : a))
  return [
    { id: 'quality', label: 'Overall F1 at least matches v12', ok: c.all.f1 >= p.all.f1, detail: `${c.all.f1.toFixed(3)} vs ${p.all.f1.toFixed(3)}` },
    { id: 'slice', label: `No slice falls more than ${BUDGET.sliceDrop}`, ok: worst.d >= -BUDGET.sliceDrop, detail: `worst: ${worst.slice} ${worst.d >= 0 ? '+' : ''}${worst.d.toFixed(3)}` },
    { id: 'latency', label: `p95 latency within ${BUDGET.p95} ms`, ok: s.p95 <= BUDGET.p95, detail: `${Math.round(s.p95)} ms` },
    { id: 'cost', label: `Cost within $${BUDGET.price.toFixed(2)} per 1,000`, ok: s.price <= BUDGET.price, detail: `$${s.price.toFixed(2)}` },
  ]
}

/* 30 days of one input feature. The population stability index compares each
   day's histogram with the reference the model was evaluated on. */
export const DRIFT_ALERT = 0.2
const EDGES = [-1.5, -0.5, 0.5, 1.5]
const hist = (xs: number[]) => {
  const h = [0, 0, 0, 0, 0]
  for (const x of xs) h[EDGES.filter((e) => x > e).length]++
  return h.map((n) => Math.max(n / xs.length, 1e-4))
}
export function driftSeries(shift: boolean) {
  const r = rng(91)
  const reference = hist(Array.from({ length: 4000 }, () => normal(r)))
  return Array.from({ length: 30 }, (_, day) => {
    const move = shift && day >= 18 ? Math.min(0.9, (day - 17) * 0.11) : 0
    const h = hist(Array.from({ length: 800 }, () => normal(r) + move))
    return h.reduce((s, q, i) => s + (q - reference[i]) * Math.log(q / reference[i]), 0)
  })
}
