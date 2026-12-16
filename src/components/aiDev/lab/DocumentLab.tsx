'use client'

import { useMemo, useRef, useState } from 'react'
import { LINES, fieldsFor, stateOf, validate, type FieldKey, type Quality } from '@/data/aiDev/lab/documents'
import { AMBER, BAD, COOL, Frame, OK, Panel, Range, Seg, Stat, btnGhost, btnPrimary, pct, useRun } from './ui'

const CAPTIONS = ['Page image loaded', 'OCR and layout analysis', 'Field extraction', 'Per-field confidence', 'Rule validation', 'Uncertain fields to a person', 'Record to accounts payable (illustrative)']
const DISCLAIMER =
  'Fictional supplier and synthetic invoice. The extracted values and confidences are fixed for this demonstration; no OCR or model reads the page. Nothing is uploaded and nothing was trained or validated for any customer.'

const tone = { auto: OK, review: AMBER, confirmed: COOL, edited: COOL } as const
const fmt = (n: number) => n.toLocaleString('en-US', { minimumFractionDigits: 2 })

export function DocumentLab() {
  const run = useRun()
  const [quality, setQuality] = useState<Quality>('clean')
  const [thr, setThr] = useState(0.7)
  const fields = useMemo(() => fieldsFor(quality), [quality])
  const [values, setValues] = useState<Record<FieldKey, string>>(() => Object.fromEntries(fieldsFor('clean').map((f) => [f.key, f.value])) as Record<FieldKey, string>)
  const [touched, setTouched] = useState<Partial<Record<FieldKey, 'confirmed' | 'edited'>>>({})
  const [active, setActive] = useState<FieldKey | null>(null)
  const inputs = useRef<Partial<Record<FieldKey, HTMLInputElement | null>>>({})

  const states = Object.fromEntries(fields.map((f) => [f.key, stateOf(f, values[f.key], touched[f.key], thr)])) as Record<FieldKey, ReturnType<typeof stateOf>>
  const open = fields.filter((f) => states[f.key] === 'review')
  const rules = validate(values)
  const failing = rules.filter((x) => !x.ok)
  const blocking = rules.filter((x) => x.blocks && !x.ok)
  const autoCount = fields.filter((f) => f.value !== '' && f.conf >= thr).length
  const straight = autoCount / fields.length
  const canPost = open.length === 0 && failing.length === 0

  const resetValues = (q: Quality) => {
    setValues(Object.fromEntries(fieldsFor(q).map((f) => [f.key, f.value])) as Record<FieldKey, string>)
    setTouched({})
    setActive(null)
  }
  const changeQuality = (q: Quality) => {
    setQuality(q)
    resetValues(q)
    run.reset()
  }
  const edit = (k: FieldKey, v: string) => {
    const orig = fields.find((f) => f.key === k)!
    setValues({ ...values, [k]: v })
    setTouched({ ...touched, [k]: v === orig.value && orig.value !== '' ? touched[k] : 'edited' })
  }

  const reviewNote = open.length
    ? `${open.length} field${open.length > 1 ? 's' : ''} fall below the ${thr.toFixed(2)} confidence threshold or are empty. A person checks ${open.length > 1 ? 'them' : 'it'} before the record is posted.`
    : 'Every field cleared the threshold and the rules passed. Approve to post the record.'
  const onRun = () =>
    run.start(blocking.length ? { stage: 4, message: `Document held at validation: ${blocking.map((x) => x.label.toLowerCase()).join('; ')}. Correct the value in the record, then run again.` } : null, reviewNote)

  const post = () => run.release(`Record ${values.invoice} posted to accounts payable (illustrative): ${values.supplier}, total ${values.total}, due ${values.due}, ${values.po}.`)

  const record = fields.reduce<Record<string, string | number | null>>((o, f) => {
    o[f.key === 'invoice' ? 'invoice_number' : f.key === 'issue' ? 'issue_date' : f.key === 'due' ? 'due_date' : f.key === 'po' ? 'po_number' : f.key] = values[f.key] === '' ? null : values[f.key]
    return o
  }, {})
  const json = JSON.stringify(record, null, 2)

  const lineSum = LINES.reduce((s, l) => s + l.amount, 0)
  const act = fields.find((f) => f.key === active)

  return (
    <Frame
      run={run}
      captions={CAPTIONS}
      onRun={onRun}
      disclaimer={DISCLAIMER}
      controls={
        <>
          <Seg
            name="doc-q"
            label="Scan quality"
            value={quality}
            onChange={changeQuality}
            options={[
              { id: 'clean', label: 'Clean scan' },
              { id: 'smudged', label: 'Smudged total', sub: 'error path' },
            ]}
          />
          <Range label="Review threshold" value={thr} min={0.5} max={0.95} step={0.01} onChange={(v) => { setThr(v); run.reset() }} format={(v) => v.toFixed(2)} hint="Fields below this wait for a person. Raise it for more checking, lower it for more automation." />
          <div className="grid grid-cols-2 gap-2">
            <Stat label="Straight through" value={pct(straight)} sub={`${autoCount} of ${fields.length} auto`} />
            <Stat label="To review" value={String(open.length)} sub="fields waiting" tone={open.length ? AMBER : OK} />
          </div>
          <p className="text-[11px] leading-snug text-muted">Edit any value in the record. Edits and confirmations count as a person&rsquo;s decision.</p>
        </>
      }
      instrument={
        <div className="grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)]">
          <Panel title="Invoice INV-0417" kicker="synthetic" id="doc-page-title">
            <div className="overflow-hidden rounded-lg bg-[hsl(36_20%_92%)]">
              <svg viewBox="0 0 460 520" width="100%" role="img" aria-label="A synthetic one-page supplier invoice with eight highlighted fields: supplier, invoice number, issue date, due date, PO number, subtotal, tax and total." style={{ display: 'block', aspectRatio: '460 / 520' }}>
                <g fill="hsl(24 10% 14%)" fontFamily="ui-sans-serif, system-ui" fontSize={13}>
                  <rect x={34} y={34} width={26} height={26} rx={5} fill="hsl(206 30% 40%)" />
                  <text x={70} y={53} fontWeight={700} fontSize={15}>Northwind Ltd</text>
                  <text x={34} y={78} fontSize={10} fill="hsl(24 6% 40%)">12 Example Row · Fictional City</text>
                  <text x={296} y={52} fontWeight={700}>INV-0417</text>
                  <text x={226} y={52} fontSize={9.5} fill="hsl(24 6% 40%)">INVOICE</text>
                  <text x={296} y={99} fontSize={11}>20/10/2025</text>
                  <text x={296} y={123} fontSize={11}>05/11/2025</text>
                  <text x={296} y={147} fontSize={11} fill="hsl(24 6% 50%)">PO ref: ________</text>
                  <text x={226} y={99} fontSize={9.5} fill="hsl(24 6% 40%)">Issued</text>
                  <text x={226} y={123} fontSize={9.5} fill="hsl(24 6% 40%)">Due</text>
                  <text x={34} y={150} fontSize={10} fill="hsl(24 6% 40%)">Bill to: Example Customer Co</text>
                  <line x1={34} x2={426} y1={206} y2={206} stroke="hsl(24 6% 70%)" />
                  <text x={34} y={224} fontSize={9.5} fill="hsl(24 6% 40%)">DESCRIPTION</text>
                  <text x={262} y={224} fontSize={9.5} fill="hsl(24 6% 40%)" textAnchor="end">QTY</text>
                  <text x={340} y={224} fontSize={9.5} fill="hsl(24 6% 40%)" textAnchor="end">UNIT</text>
                  <text x={426} y={224} fontSize={9.5} fill="hsl(24 6% 40%)" textAnchor="end">AMOUNT</text>
                  {LINES.map((l, i) => (
                    <g key={l.name}>
                      <text x={34} y={252 + i * 30} fontSize={12}>{l.name}</text>
                      <text x={262} y={252 + i * 30} fontSize={12} textAnchor="end">{l.qty}</text>
                      <text x={340} y={252 + i * 30} fontSize={12} textAnchor="end">{l.unit}</text>
                      <text x={426} y={252 + i * 30} fontSize={12} textAnchor="end">{fmt(l.amount)}</text>
                      <line x1={34} x2={426} y1={262 + i * 30} y2={262 + i * 30} stroke="hsl(24 6% 82%)" />
                    </g>
                  ))}
                  <text x={296} y={387} fontSize={10.5} textAnchor="end" fill="hsl(24 6% 40%)">Subtotal</text>
                  <text x={424} y={387} fontSize={12} textAnchor="end">3,800.00</text>
                  <text x={296} y={411} fontSize={10.5} textAnchor="end" fill="hsl(24 6% 40%)">VAT 10%</text>
                  <text x={424} y={411} fontSize={12} textAnchor="end">380.00</text>
                  <text x={296} y={441} fontSize={11} textAnchor="end" fontWeight={700}>Total due</text>
                  <text x={424} y={442} fontSize={14} textAnchor="end" fontWeight={700} opacity={quality === 'smudged' ? 0.55 : 1}>4,180.00</text>
                  {quality === 'smudged' && <ellipse cx={392} cy={436} rx={34} ry={13} fill="hsl(24 10% 20% / .28)" />}
                  <text x={34} y={500} fontSize={9.5} fill="hsl(24 6% 50%)">Payment to the bank account on file. Thank you.</text>
                  <text x={226} y={290} fontSize={34} fontWeight={800} fill="hsl(8 70% 45% / .09)" textAnchor="middle" transform="rotate(-18 226 290)">SYNTHETIC SAMPLE</text>
                </g>
                {fields.map((f, i) => {
                  const st = states[f.key]
                  const on = active === f.key
                  const c = tone[st]
                  return (
                    <g key={f.key} onClick={() => { setActive(f.key); inputs.current[f.key]?.focus() }} style={{ cursor: 'pointer' }}>
                      <rect x={f.region.x - 4} y={f.region.y - 3} width={f.region.w + 8} height={f.region.h + 6} rx={4} fill={`${c.replace(')', ' / .16)')}`} stroke={c} strokeWidth={on ? 2.6 : 1.4} strokeDasharray={st === 'review' ? '4 3' : undefined} />
                      <rect x={f.region.x - 22} y={f.region.y + f.region.h / 2 - 7} width={15} height={14} rx={3} fill={c} />
                      <text x={f.region.x - 14.5} y={f.region.y + f.region.h / 2 + 3.5} fontSize={10} fontWeight={700} textAnchor="middle" fill="hsl(24 10% 7%)" fontFamily="ui-monospace, monospace">{i + 1}</text>
                      {on && <line x1={f.region.x + f.region.w + 4} x2={458} y1={f.region.y + f.region.h / 2} y2={f.region.y + f.region.h / 2} stroke={c} strokeWidth={1.6} strokeDasharray="2 3" />}
                    </g>
                  )
                })}
              </svg>
            </div>
            <p className="mt-2 text-[11px] leading-snug text-muted">Select a highlight or a field to link the page and the record. Green is auto-accepted, amber waits for a person, blue was decided by a person.</p>
          </Panel>

          <Panel title="Extracted record" kicker={`${fields.length} fields`} id="doc-fields-title">
            <ul className="space-y-2">
              {fields.map((f, i) => {
                const st = states[f.key]
                const c = tone[st]
                const id = `doc-f-${f.key}`
                return (
                  <li key={f.key} className={`rounded-lg border p-2.5 ${active === f.key ? 'border-ink/50 bg-ink/5' : 'border-line'}`}>
                    <div className="flex items-center justify-between gap-2">
                      <label htmlFor={id} className="flex items-center gap-2 text-[12px] text-muted">
                        <span className="grid h-4 w-4 place-items-center rounded-[4px] font-mono text-[9.5px] font-bold text-bg" style={{ background: c }}>{i + 1}</span>
                        {f.label}
                      </label>
                      <span className="flex items-center gap-1.5 font-mono text-[10.5px] tabular-nums" style={{ color: c }}>
                        <span className="h-1 w-10 overflow-hidden rounded-full bg-ink/10" aria-hidden="true"><span className="block h-full" style={{ width: `${f.conf * 100}%`, background: c }} /></span>
                        {f.value === '' ? 'not found' : f.conf.toFixed(2)}
                      </span>
                    </div>
                    <div className="mt-1.5 flex items-center gap-1.5">
                      <input
                        id={id}
                        ref={(el) => { inputs.current[f.key] = el }}
                        value={values[f.key]}
                        placeholder={f.key === 'po' ? 'Enter PO-0000' : ''}
                        onFocus={() => setActive(f.key)}
                        onChange={(e) => edit(f.key, e.target.value)}
                        aria-describedby={`${id}-s`}
                        className="min-w-0 flex-1 rounded-md border border-line bg-bg px-2.5 py-1.5 font-mono text-[13px] text-ink placeholder:text-muted"
                      />
                      {st === 'review' && f.value !== '' && (
                        <button type="button" onClick={() => setTouched({ ...touched, [f.key]: 'confirmed' })} className={`${btnGhost} !px-3 !py-1.5`}>Confirm</button>
                      )}
                    </div>
                    <p id={`${id}-s`} className="mt-1 text-[11px] leading-snug" style={{ color: st === 'review' ? AMBER : 'hsl(28 7% 58%)' }}>
                                            {st === 'auto' && <span className="sr-only">Auto-accepted.</span>}
                      {st === 'review' && (f.value === '' ? 'Missing: nothing was found on the page. Enter it to continue.' : `Below threshold. ${f.hint ?? ''}`)}
                      {st === 'confirmed' && 'Confirmed by a person.'}
                      {st === 'edited' && 'Edited by a person.'}
                    </p>
                  </li>
                )
              })}
            </ul>
          </Panel>
        </div>
      }
      results={
        <>
          <Panel title="Validation rules" kicker={`${rules.length - failing.length} of ${rules.length} pass`} id="doc-rules-title">
            <ul className="space-y-2">
              {rules.map((x) => (
                <li key={x.id} className="flex gap-2.5 text-[12.5px] leading-snug">
                  <span aria-hidden="true" className="mt-0.5 font-mono" style={{ color: x.ok ? OK : x.blocks ? BAD : AMBER }}>{x.ok ? '✓' : '✕'}</span>
                  <span>
                    {x.label}
                    <span className="sr-only">{x.ok ? ', passes' : ', fails'}</span>
                    <span className="block font-mono text-[11px] text-muted">{x.detail}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[11px] leading-snug text-muted">Line items on the page add to {fmt(lineSum)}. Rules re-check as you edit.</p>
          </Panel>

          <Panel title="Structured output" kicker="JSON" id="doc-json-title">
            <pre className="max-h-64 overflow-auto rounded-lg bg-bg p-3 font-mono text-[11.5px] leading-relaxed text-ink/90" tabIndex={0} aria-label="Extracted record as JSON"><code>{json}</code></pre>
          </Panel>

          <Panel title="Human approval" kicker={run.phase === 'idle' ? 'waiting' : run.phase} id="doc-out-title">
            {act && <p className="mb-2 text-[12px] text-muted">Linked field: <b className="text-ink">{act.label}</b>, printed as “{act.docText || 'blank'}”.</p>}
            {run.phase === 'review' ? (
              <>
                <button type="button" className={btnPrimary} disabled={!canPost} onClick={post}>Approve and post</button>
                {!canPost && <p className="mt-2 text-[12px] leading-snug text-muted">{open.length ? `${open.length} field${open.length > 1 ? 's' : ''} still need a decision.` : `${failing.length} rule${failing.length > 1 ? 's' : ''} still failing.`}</p>}
              </>
            ) : (
              <p className="text-[12px] text-muted">{run.phase === 'done' ? 'Posted. Change an input to start again.' : run.phase === 'error' ? 'Held. Fix the value, then run again.' : 'Run the pipeline to reach the approval step.'}</p>
            )}
          </Panel>
        </>
      }
    />
  )
}
