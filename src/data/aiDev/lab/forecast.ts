/*
  Experiment 01: demand forecasting and anomaly detection.

  Everything here is computed, not hard-coded. A synthetic weekly series is
  generated from fixed seeds (156 weeks, four stores, a few injected
  disruptions with known labels). Three small statistical routines are fitted
  to it in the browser; backtest error, interval coverage, anomaly precision
  and recall, and the confusion matrix all follow from those fits. These are
  teaching routines on synthetic data, not production models, and say nothing
  about performance on a real dataset.
*/

export const WEEKS = 156
export const TEST_WEEKS = 26
export const GAP_START = 96
export const GAP_LEN = 6
export const PROMO_WEEKS = [3, 4, 5] // forecast weeks that carry the what-if promotion

export const LEVELS = [50, 80, 90, 95] as const
export type Level = (typeof LEVELS)[number]
const Z: Record<number, number> = { 50: 0.6745, 80: 1.2816, 90: 1.6449, 95: 1.96 }

export const STORES = [
  { id: 'north', name: 'North', base: 520, slope: 0.9, amp: 0.17, seed: 7 },
  { id: 'harbour', name: 'Harbour', base: 410, slope: 0.4, amp: 0.24, seed: 19 },
  { id: 'valley', name: 'Valley', base: 640, slope: 1.3, amp: 0.12, seed: 31 },
  { id: 'central', name: 'Central', base: 780, slope: 0.2, amp: 0.2, seed: 43 },
] as const
export type StoreId = (typeof STORES)[number]['id']

export const MODELS = [
  { id: 'naive', name: 'Seasonal naive', tag: 'Baseline', blurb: 'Repeats the value from 52 weeks earlier.' },
  { id: 'seasonal', name: 'Trend + weekly index', tag: 'Candidate A', blurb: 'A straight-line trend plus an average seasonal index for each week of the year.' },
  { id: 'fourier', name: 'Trend + smooth seasons', tag: 'Candidate B', blurb: 'A least-squares fit of a trend and two smooth yearly cycles.' },
] as const
export type ModelId = (typeof MODELS)[number]['id']

export type Scenario = 'clean' | 'gaps'
export type Policy = 'none' | 'impute' | 'exclude'
type Maybe = number | null
type Pred = (t: number) => Maybe

function rng(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return s / 2147483647
  }
}

export function genStore(id: StoreId) {
  const st = STORES.find((s) => s.id === id)!
  const r = rng(st.seed)
  const gauss = () => (r() + r() + r() + r() + r() + r() - 3) / 0.7071
  const sigma0 = 0.04 * st.base
  const mags = [2.4, 3.0, 3.4, 4.0, 4.6, 5.2, 6.0, 2.8, 3.8]
  const weeks: number[] = []
  let guard = 0
  while (weeks.length < mags.length && guard++ < 5000) {
    const w = 3 + Math.floor(r() * (WEEKS - 6))
    if (weeks.every((x) => Math.abs(x - w) >= 4) && !(w >= GAP_START - 1 && w <= GAP_START + GAP_LEN)) weeks.push(w)
  }
  const inj = new Map<number, number>()
  weeks.forEach((w, i) => inj.set(w, (r() < 0.65 ? -1 : 1) * mags[i] * sigma0))
  const y: number[] = []
  const truth: boolean[] = []
  for (let t = 0; t < WEEKS; t++) {
    const season = st.base * st.amp * (Math.sin((2 * Math.PI * t) / 52) + 0.4 * Math.sin((4 * Math.PI * t) / 52 + 1))
    const v = st.base + st.slope * t + season + sigma0 * gauss() + (inj.get(t) ?? 0)
    y.push(Math.max(20, Math.round(v)))
    truth.push(inj.has(t))
  }
  return { store: st, y, truth, sigma0 }
}

function interpolate(y: Maybe[]): Maybe[] {
  const o = [...y]
  for (let t = 0; t < o.length; t++) {
    if (o[t] !== null) continue
    let a = t - 1
    let b = t + 1
    while (a >= 0 && y[a] === null) a--
    while (b < y.length && y[b] === null) b++
    if (a >= 0 && b < y.length) o[t] = Math.round((y[a] as number) + (((y[b] as number) - (y[a] as number)) * (t - a)) / (b - a))
  }
  return o
}

function ols(x: number[][], y: number[]): number[] {
  const p = x[0].length
  const a: number[][] = Array.from({ length: p }, (_, i) => Array.from({ length: p }, (_, j) => (i === j ? 1e-6 : 0)))
  const b: number[] = new Array(p).fill(0)
  x.forEach((row, n) => {
    for (let i = 0; i < p; i++) {
      b[i] += row[i] * y[n]
      for (let j = 0; j < p; j++) a[i][j] += row[i] * row[j]
    }
  })
  for (let i = 0; i < p; i++) {
    let m = i
    for (let k = i + 1; k < p; k++) if (Math.abs(a[k][i]) > Math.abs(a[m][i])) m = k
    ;[a[i], a[m]] = [a[m], a[i]]
    ;[b[i], b[m]] = [b[m], b[i]]
    for (let k = i + 1; k < p; k++) {
      const f = a[k][i] / a[i][i]
      for (let j = i; j < p; j++) a[k][j] -= f * a[i][j]
      b[k] -= f * b[i]
    }
  }
  const w: number[] = new Array(p).fill(0)
  for (let i = p - 1; i >= 0; i--) {
    let s = b[i]
    for (let j = i + 1; j < p; j++) s -= a[i][j] * w[j]
    w[i] = s / a[i][i]
  }
  return w
}

const feat = (t: number) => [1, t / 52, Math.sin((2 * Math.PI * t) / 52), Math.cos((2 * Math.PI * t) / 52), Math.sin((4 * Math.PI * t) / 52), Math.cos((4 * Math.PI * t) / 52)]

export function fitModel(id: ModelId, y: Maybe[], upto: number): Pred {
  if (id === 'naive') {
    return (t) => {
      let u = t - 52
      while (u >= upto) u -= 52
      return u >= 0 ? y[u] : null
    }
  }
  const pts: number[] = []
  for (let t = 0; t < upto; t++) if (y[t] !== null) pts.push(t)
  if (id === 'fourier') {
    const w = ols(pts.map((t) => feat(t)), pts.map((t) => y[t] as number))
    return (t) => feat(t).reduce((s, f, i) => s + f * w[i], 0)
  }
  const w = ols(pts.map((t) => [1, t / 52]), pts.map((t) => y[t] as number))
  const trend = (t: number) => w[0] + w[1] * (t / 52)
  const sum = new Array(52).fill(0)
  const cnt = new Array(52).fill(0)
  pts.forEach((t) => {
    sum[t % 52] += (y[t] as number) - trend(t)
    cnt[t % 52]++
  })
  const idx = sum.map((s, i) => (cnt[i] ? s / cnt[i] : 0))
  return (t) => trend(t) + idx[t % 52]
}

const median = (a: number[]) => {
  const s = [...a].sort((p, q) => p - q)
  const m = s.length >> 1
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2
}

const sigmaAt = (sd: number, k: number) => sd * Math.sqrt(1 + 0.05 * (k - 1))

export type ModelFit = {
  id: ModelId
  mape: number
  mae: number
  rmse: number
  bias: number
  pred: Pred
  btPred: Pred
  score: Maybe[]
  evaluated: number
  robustSigma: number
}

export function prepare(storeId: StoreId, scenario: Scenario, policy: Policy) {
  const raw = genStore(storeId)
  let y: Maybe[] = [...raw.y]
  const gapWeeks: number[] = []
  if (scenario === 'gaps') {
    for (let t = GAP_START; t < GAP_START + GAP_LEN; t++) {
      y[t] = null
      gapWeeks.push(t)
    }
    if (policy === 'impute') y = interpolate(y)
  }
  const imputed = scenario === 'gaps' && policy === 'impute'
  const truth = raw.truth.map((v, t) => v && !(imputed && gapWeeks.includes(t)))
  const upto = WEEKS - TEST_WEEKS

  const models: ModelFit[] = MODELS.map((m) => {
    const btPred = fitModel(m.id, y, upto)
    const errs: number[] = []
    const pct: number[] = []
    for (let t = upto; t < WEEKS; t++) {
      const a = y[t]
      const p = btPred(t)
      if (a === null || p === null) continue
      errs.push(a - p)
      pct.push(Math.abs(a - p) / a)
    }
    const n = errs.length || 1
    const pred = fitModel(m.id, y, WEEKS)
    const res: Maybe[] = y.map((a, t) => {
      const p = pred(t)
      return a === null || p === null ? null : a - p
    })
    const defined = res.filter((v): v is number => v !== null)
    const med = median(defined)
    const robustSigma = Math.max(1, 1.4826 * median(defined.map((v) => Math.abs(v - med))))
    const score = res.map((v) => (v === null ? null : Math.abs(v) / robustSigma))
    return {
      id: m.id,
      mape: pct.reduce((s, v) => s + v, 0) / n,
      mae: errs.reduce((s, v) => s + Math.abs(v), 0) / n,
      rmse: Math.sqrt(errs.reduce((s, v) => s + v * v, 0) / n),
      bias: errs.reduce((s, v) => s + v, 0) / n,
      pred,
      btPred,
      score,
      evaluated: score.filter((v) => v !== null).length,
      robustSigma,
    }
  })
  /* Capacity sits 12% above the best clean-data forecast peak over 26 weeks, so the default plan fits and a large promotion does not. */
  const ref = fitModel('fourier', raw.y, WEEKS)
  let peak = 0
  for (let t = WEEKS; t < WEEKS + 26; t++) peak = Math.max(peak, ref(t) ?? 0)
  const cap = Math.round((peak * 1.12) / 10) * 10
  return { store: raw.store, y, truth, gapWeeks, cap, models, upto, scenario, policy }
}
export type Prepared = ReturnType<typeof prepare>

export function bestModel(p: Prepared): ModelId {
  return [...p.models].sort((a, b) => a.mape - b.mape)[0].id
}

export function forecast(p: Prepared, id: ModelId, horizon: number, level: Level, uplift: number) {
  const m = p.models.find((x) => x.id === id)!
  const out: { k: number; t: number; point: number; lo: number; hi: number; lo50: number; hi50: number; promo: boolean }[] = []
  for (let k = 1; k <= horizon; k++) {
    const t = WEEKS + k - 1
    const promo = PROMO_WEEKS.includes(k) && uplift > 0
    const f = promo ? 1 + uplift / 100 : 1
    const c = m.pred(t) ?? 0
    const s = sigmaAt(m.rmse, k)
    out.push({
      k,
      t,
      point: Math.round(c * f),
      lo: Math.round(Math.max(0, c - Z[level] * s) * f),
      hi: Math.round((c + Z[level] * s) * f),
      lo50: Math.round(Math.max(0, c - Z[50] * s) * f),
      hi50: Math.round((c + Z[50] * s) * f),
      promo,
    })
  }
  const pointBreach = out.filter((r) => r.point > p.cap).map((r) => r.k)
  const possibleBreach = out.filter((r) => r.hi > p.cap).map((r) => r.k)
  let coverHit = 0
  let coverN = 0
  for (let t = p.upto; t < WEEKS; t++) {
    const a = p.y[t]
    const c = m.btPred(t)
    if (a === null || c === null) continue
    const s = sigmaAt(m.rmse, t - p.upto + 1)
    coverN++
    if (a >= c - Z[level] * s && a <= c + Z[level] * s) coverHit++
  }
  const total = out.reduce((s, r) => s + r.point, 0)
  const peak = out.reduce((a, r) => (r.point > a.point ? r : a), out[0])
  return {
    rows: out,
    pointBreach,
    possibleBreach,
    coverage: coverN ? coverHit / coverN : 0,
    coverN,
    total,
    peak,
    status: pointBreach.length ? ('breach' as const) : possibleBreach.length ? ('possible' as const) : ('clear' as const),
  }
}

export function confusion(p: Prepared, id: ModelId, thr: number) {
  const m = p.models.find((x) => x.id === id)!
  let tp = 0
  let fp = 0
  let fn = 0
  let tn = 0
  const alerts: number[] = []
  m.score.forEach((s, t) => {
    if (s === null) return
    const flagged = s >= thr
    const real = p.truth[t]
    if (flagged) alerts.push(t)
    if (flagged && real) tp++
    else if (flagged && !real) fp++
    else if (!flagged && real) fn++
    else tn++
  })
  const precision = tp + fp ? tp / (tp + fp) : null
  const recall = tp + fn ? tp / (tp + fn) : null
  const f1 = precision !== null && recall !== null && precision + recall > 0 ? (2 * precision * recall) / (precision + recall) : null
  return { tp, fp, fn, tn, precision, recall, f1, alerts, real: tp + fn, evaluated: tp + fp + fn + tn }
}

export function sweep(p: Prepared, id: ModelId) {
  const pts: { thr: number; precision: number | null; recall: number | null }[] = []
  for (let i = 10; i <= 50; i++) {
    const thr = i / 10
    const c = confusion(p, id, thr)
    pts.push({ thr, precision: c.precision, recall: c.recall })
  }
  return pts
}

/* Shares of variation in the synthetic history, from the same fit the page uses. */
export function drivers(p: Prepared) {
  const pts: number[] = []
  p.y.forEach((v, t) => v !== null && pts.push(t))
  const w = ols(pts.map((t) => [1, t / 52]), pts.map((t) => p.y[t] as number))
  const trend = (t: number) => w[0] + w[1] * (t / 52)
  const sum = new Array(52).fill(0)
  const cnt = new Array(52).fill(0)
  pts.forEach((t) => {
    sum[t % 52] += (p.y[t] as number) - trend(t)
    cnt[t % 52]++
  })
  const idx = sum.map((s, i) => (cnt[i] ? s / cnt[i] : 0))
  const variance = (a: number[]) => {
    const m = a.reduce((s, v) => s + v, 0) / a.length
    return a.reduce((s, v) => s + (v - m) ** 2, 0) / a.length
  }
  const vTrend = variance(pts.map(trend))
  const vSeason = variance(pts.map((t) => idx[t % 52]))
  const res = pts.map((t) => (p.y[t] as number) - trend(t) - idx[t % 52])
  const ss = res.reduce((s, v) => s + v * v, 0)
  const ssTruth = pts.reduce((s, t, i) => s + (p.truth[t] ? res[i] * res[i] : 0), 0)
  const vRes = ss / res.length
  const dis = ss ? vRes * (ssTruth / ss) : 0
  const tot = vTrend + vSeason + vRes
  return [
    { name: 'Seasonality', share: vSeason / tot },
    { name: 'Trend', share: vTrend / tot },
    { name: 'Disruptions', share: dis / tot },
    { name: 'Unexplained noise', share: (vRes - dis) / tot },
  ].sort((a, b) => b.share - a.share)
}
