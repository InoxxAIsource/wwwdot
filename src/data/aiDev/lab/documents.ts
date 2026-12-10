/*
  Experiment 03: intelligent document processing.

  A fictional invoice drawn as SVG. A fixed "extraction result" is attached to
  each field with a confidence. Everything else is computed from it: which
  fields wait for a person at the chosen review threshold, whether the
  validation rules pass, what the structured record looks like after a
  person edits or confirms values. No OCR or model runs.
*/

export type FieldKey = 'supplier' | 'invoice' | 'issue' | 'due' | 'po' | 'subtotal' | 'tax' | 'total'
export type Field = {
  key: FieldKey
  label: string
  docText: string // what is printed on the page
  value: string // what the extractor returned
  conf: number
  region: { x: number; y: number; w: number; h: number }
  hint?: string
}

export const LINES = [
  { name: 'Model training hours', qty: 2, unit: '750.00', amount: 1500 },
  { name: 'Data pipeline setup', qty: 5, unit: '320.00', amount: 1600 },
  { name: 'Evaluation report', qty: 1, unit: '700.00', amount: 700 },
]
export const TAX_RATE = 0.1

export type Quality = 'clean' | 'smudged'

export function fieldsFor(q: Quality): Field[] {
  return [
    { key: 'supplier', label: 'Supplier', docText: 'Northwind Ltd', value: 'Northwind Ltd', conf: 0.98, region: { x: 34, y: 34, w: 168, h: 26 } },
    { key: 'invoice', label: 'Invoice number', docText: 'INV-0417', value: 'INV-0417', conf: 0.99, region: { x: 296, y: 34, w: 130, h: 24 } },
    { key: 'issue', label: 'Issue date', docText: '20/10/2025', value: '2025-10-20', conf: 0.96, region: { x: 296, y: 84, w: 130, h: 20 } },
    { key: 'due', label: 'Due date', docText: '05/11/2025', value: '2025-11-05', conf: 0.61, region: { x: 296, y: 108, w: 130, h: 20 }, hint: 'Day and month can be read either way round.' },
    { key: 'po', label: 'PO number', docText: '', value: '', conf: 0, region: { x: 296, y: 132, w: 130, h: 20 }, hint: 'Nothing printed in this field on the page.' },
    { key: 'subtotal', label: 'Subtotal', docText: '3,800.00', value: '3,800.00', conf: 0.94, region: { x: 322, y: 372, w: 104, h: 20 } },
    { key: 'tax', label: 'Tax (10%)', docText: '380.00', value: '380.00', conf: 0.91, region: { x: 322, y: 396, w: 104, h: 20 } },
    q === 'smudged'
      ? { key: 'total', label: 'Total', docText: '4,180.00', value: '4,130.00', conf: 0.58, region: { x: 322, y: 424, w: 104, h: 24 }, hint: 'The ink is smudged; a digit was misread.' }
      : { key: 'total', label: 'Total', docText: '4,180.00', value: '4,180.00', conf: 0.93, region: { x: 322, y: 424, w: 104, h: 24 } },
  ]
}

export const num = (s: string) => {
  const n = Number(s.replace(/,/g, '').trim())
  return s.trim() === '' || Number.isNaN(n) ? null : n
}
const isoDate = (s: string) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return null
  const d = new Date(s + 'T00:00:00Z')
  return Number.isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== s ? null : d.getTime()
}

export type Rule = { id: string; label: string; ok: boolean; detail: string; blocks: boolean }
export function validate(v: Record<FieldKey, string>): Rule[] {
  const sub = num(v.subtotal)
  const tax = num(v.tax)
  const tot = num(v.total)
  const lines = LINES.reduce((s, l) => s + l.amount, 0)
  const issue = isoDate(v.issue)
  const due = isoDate(v.due)
  const fmt = (n: number | null) => (n === null ? 'not a number' : n.toLocaleString('en-US', { minimumFractionDigits: 2 }))
  return [
    { id: 'lines', label: 'Line items add up to the subtotal', ok: sub !== null && Math.abs(lines - sub) < 0.005, detail: `Lines ${fmt(lines)} · subtotal ${fmt(sub)}`, blocks: true },
    { id: 'total', label: 'Subtotal plus tax equals the total', ok: sub !== null && tax !== null && tot !== null && Math.abs(sub + tax - tot) < 0.005, detail: `${fmt(sub)} + ${fmt(tax)} = ${sub !== null && tax !== null ? fmt(sub + tax) : '–'} · total ${fmt(tot)}`, blocks: true },
    { id: 'due', label: 'Due date is after the issue date', ok: issue !== null && due !== null && due > issue, detail: `Issued ${v.issue || '–'} · due ${v.due || '–'}`, blocks: true },
    { id: 'po', label: 'PO number matches PO-0000', ok: /^PO-\d{4}$/.test(v.po.trim()), detail: v.po.trim() ? `Entered ${v.po.trim()}` : 'No PO number yet', blocks: false },
  ]
}

export type FieldState = 'auto' | 'review' | 'confirmed' | 'edited'
export function stateOf(f: Field, current: string, touched: 'confirmed' | 'edited' | undefined, threshold: number): FieldState {
  if (touched) return touched
  if (f.value === '' || f.conf < threshold) return 'review'
  return current === f.value ? 'auto' : 'edited'
}
