/*
  Experiment 02: visual inspection.

  A synthetic frame of twelve brackets on a belt. Each part has a known true
  condition. Two imaginary detectors each return a fixed list of candidate
  boxes with a class and a confidence. Nothing is inferred from pixels: the
  precision, recall, review queue and inspection result are all computed from
  these lists, the confidence threshold and the reviewer's decisions, so every
  number on screen agrees with every other.
*/

export const CLASSES = [
  { id: 'scratch', label: 'Scratch' },
  { id: 'dent', label: 'Dent' },
  { id: 'crack', label: 'Crack' },
  { id: 'hole', label: 'Missing hole' },
] as const
export type Cls = (typeof CLASSES)[number]['id']
export const clsLabel = (c: Cls) => CLASSES.find((x) => x.id === c)!.label

export const AUTO_ACCEPT = 0.8 // at or above this a detection needs no review
export const GATE = 0.6 // minimum frame sharpness
export const SHARP = { sharp: 0.88, blurred: 0.31 }
export const LINE_BUDGET_MS = 250
export const FRAMES_PER_DAY = 60 * 480 // 60 frames a minute, one 8-hour shift

export type Part = { id: string; col: number; row: number; truth: Cls | null }
export const PART_W = 84
export const PART_H = 92
export const partX = (c: number) => 30 + c * 100
export const partY = (r: number) => 40 + r * 150

export const PARTS: Part[] = [
  { id: 'P01', col: 0, row: 0, truth: null },
  { id: 'P02', col: 1, row: 0, truth: 'scratch' },
  { id: 'P03', col: 2, row: 0, truth: null },
  { id: 'P04', col: 3, row: 0, truth: 'dent' },
  { id: 'P05', col: 4, row: 0, truth: null },
  { id: 'P06', col: 5, row: 0, truth: null },
  { id: 'P07', col: 0, row: 1, truth: 'crack' },
  { id: 'P08', col: 1, row: 1, truth: null },
  { id: 'P09', col: 2, row: 1, truth: 'hole' },
  { id: 'P10', col: 3, row: 1, truth: null },
  { id: 'P11', col: 4, row: 1, truth: 'scratch' },
  { id: 'P12', col: 5, row: 1, truth: 'dent' },
]

export const DETECTORS = [
  { id: 'edge', name: 'Edge detector', where: 'On the line', latencyMs: 18, costPer1k: 0.02, note: 'Small model next to the camera. Fast and cheap, less certain on faint defects.' },
  { id: 'cloud', name: 'Cloud vision-language model', where: 'Hosted service', latencyMs: 410, costPer1k: 1.8, note: 'Large model behind a network call. More certain, slower and costlier per frame.' },
] as const
export type DetectorId = (typeof DETECTORS)[number]['id']

export type Cand = { id: string; part: string | null; cls: Cls; conf: number; box?: { x: number; y: number; w: number; h: number } }

const edge: Cand[] = [
  { id: 'e1', part: 'P02', cls: 'scratch', conf: 0.91 },
  { id: 'e2', part: 'P04', cls: 'dent', conf: 0.74 },
  { id: 'e3', part: 'P07', cls: 'crack', conf: 0.88 },
  { id: 'e4', part: 'P09', cls: 'hole', conf: 0.83 },
  { id: 'e5', part: 'P11', cls: 'scratch', conf: 0.46 },
  { id: 'e6', part: 'P12', cls: 'scratch', conf: 0.36 }, // right part, wrong class
  { id: 'e7', part: 'P05', cls: 'scratch', conf: 0.52 }, // glare on a good part
  { id: 'e8', part: 'P08', cls: 'dent', conf: 0.41 },
  { id: 'e9', part: null, cls: 'scratch', conf: 0.38, box: { x: 548, y: 156, w: 56, h: 30 } }, // belt reflection
  { id: 'e10', part: 'P03', cls: 'crack', conf: 0.27 },
]
const cloud: Cand[] = [
  { id: 'c1', part: 'P02', cls: 'scratch', conf: 0.96 },
  { id: 'c2', part: 'P04', cls: 'dent', conf: 0.93 },
  { id: 'c3', part: 'P07', cls: 'crack', conf: 0.95 },
  { id: 'c4', part: 'P09', cls: 'hole', conf: 0.97 },
  { id: 'c5', part: 'P11', cls: 'scratch', conf: 0.81 },
  { id: 'c6', part: 'P12', cls: 'dent', conf: 0.62 },
  { id: 'c7', part: 'P05', cls: 'scratch', conf: 0.44 },
  { id: 'c8', part: 'P08', cls: 'dent', conf: 0.29 },
  { id: 'c9', part: 'P06', cls: 'crack', conf: 0.33 },
]
export const candidates = (d: DetectorId) => (d === 'edge' ? edge : cloud)

export const boxOf = (c: Cand) => {
  if (c.box) return c.box
  const p = PARTS.find((x) => x.id === c.part)!
  return { x: partX(p.col) - 5, y: partY(p.row) - 5, w: PART_W + 10, h: PART_H + 10 }
}

export const isTP = (c: Cand) => !!c.part && PARTS.find((p) => p.id === c.part)!.truth === c.cls

export function inspect(det: DetectorId, thr: number, classes: ReadonlySet<Cls>) {
  const shown = candidates(det).filter((c) => c.conf >= thr && classes.has(c.cls))
  const gt = PARTS.filter((p) => p.truth && classes.has(p.truth))
  const tp = shown.filter(isTP).length
  const fp = shown.length - tp
  const fn = gt.length - tp
  const precision = shown.length ? tp / shown.length : null
  const recall = gt.length ? tp / gt.length : null
  const undetected = gt.filter((p) => !shown.some((c) => c.part === p.id)).length
  return {
    shown,
    queue: shown.filter((c) => c.conf < AUTO_ACCEPT),
    auto: shown.filter((c) => c.conf >= AUTO_ACCEPT),
    tp,
    fp,
    fn,
    precision,
    recall,
    gt: gt.length,
    undetected,
  }
}

export type Decision = 'confirm' | 'ok' | Cls
export function disposition(det: DetectorId, thr: number, classes: ReadonlySet<Cls>, decisions: Record<string, Decision | undefined>) {
  const r = inspect(det, thr, classes)
  const failed = new Set<string>()
  const pending = new Set<string>()
  r.auto.forEach((c) => c.part && failed.add(c.part))
  r.queue.forEach((c) => {
    const d = decisions[c.id]
    if (!c.part) return
    if (d === undefined) pending.add(c.part)
    else if (d !== 'ok') failed.add(c.part)
  })
  pending.forEach((p) => failed.delete(p))
  const defective = PARTS.filter((p) => p.truth && classes.has(p.truth))
  const escaped = defective.filter((p) => !failed.has(p.id) && !pending.has(p.id)).length
  const wrongStops = [...failed].filter((id) => !PARTS.find((p) => p.id === id)!.truth).length
  const relabels = r.queue.filter((c) => decisions[c.id] !== undefined && decisions[c.id] !== 'confirm').length
  return { ...r, failed, pending, escaped, wrongStops, relabels, resolved: r.queue.every((c) => decisions[c.id] !== undefined) }
}

export const frameStats = (det: DetectorId) => {
  const d = DETECTORS.find((x) => x.id === det)!
  return { ...d, withinBudget: d.latencyMs <= LINE_BUDGET_MS, dayCost: (FRAMES_PER_DAY / 1000) * d.costPer1k }
}
