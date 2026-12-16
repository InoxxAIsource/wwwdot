'use client'

import { useState } from 'react'
import { SOURCES, draft, omitted, words, type Channel, type SourceId, type Tone } from '@/data/aiDev/lab/generate'
import { AMBER, BAD, COOL, Frame, OK, Panel, Seg, Stat, btnGhost, btnPrimary, pct, useRun } from './ui'

const CAPTIONS = ['Photo and documents', 'Read image and text', 'Draft the copy', 'Sentences with citations', 'Grounding check', 'Editor decides', 'Listing published (illustrative)']
const DISCLAIMER = 'Fictional product. The photo is a drawing and every sentence is prewritten; no image or language model runs. It shows how a grounded workflow handles a draft, not the quality of any model.'
const COLOR: Record<SourceId, string> = { photo: AMBER, spec: COOL, care: OK }

export function GenerateLab() {
  const run = useRun()
  const [on, setOn] = useState<Record<SourceId, boolean>>({ photo: true, spec: true, care: true })
  const [channel, setChannel] = useState<Channel>('web')
  const [tone, setTone] = useState<Tone>('plain')
  const [mode, setMode] = useState<'grounded' | 'free'>('grounded')
  const [cut, setCut] = useState<string[]>([])
  const [focus, setFocus] = useState<string | null>(null)

  const lines = draft(on, channel, tone, mode === 'grounded')
  const kept = lines.filter((l) => !cut.includes(l.id))
  const flagged = kept.filter((l) => l.issue)
  const supported = kept.length ? (kept.length - flagged.length) / kept.length : 0
  const count = words(kept.map((l) => l.text).join(' '))
  const focused = kept.find((l) => l.id === focus)
  const lit = (s: SourceId) => Boolean(focused && focused.needs.includes(s))

  const change = () => {
    setCut([])
    setFocus(null)
    run.reset()
  }
  const blocker =
    !on.photo && !on.spec
      ? { stage: 1, message: 'Stopped: there is neither a photo nor a spec sheet, so there is nothing reliable to write from. Attach one and run again.' }
      : channel === 'alt' && !on.photo
        ? { stage: 1, message: 'Stopped: image alt text needs the photo. Attach it and run again.' }
        : null
  const onRun = () =>
    run.start(blocker, flagged.length ? `${flagged.length} sentence${flagged.length > 1 ? 's are' : ' is'} not supported by the sources. Remove ${flagged.length > 1 ? 'them' : 'it'} before publishing.` : 'Every sentence traces to a source. An editor approves before publishing.')

  return (
    <Frame
      run={run}
      captions={CAPTIONS}
      onRun={onRun}
      disclaimer={DISCLAIMER}
      controls={
        <>
          <fieldset>
            <legend className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Sources attached</legend>
            <div className="mt-2 space-y-1.5">
              {SOURCES.map((s) => (
                <label key={s.id} className="flex cursor-pointer items-center gap-2.5 rounded-lg border border-line px-3 py-2 text-[13px]">
                  <input id={`gen-src-${s.id}`} type="checkbox" checked={on[s.id]} onChange={(e) => { setOn({ ...on, [s.id]: e.target.checked }); change() }} className="accent-[hsl(28_100%_55%)]" />
                  <span aria-hidden="true" className="size-2 rounded-full" style={{ background: COLOR[s.id] }} />
                  {s.name}
                </label>
              ))}
            </div>
          </fieldset>
          <Seg name="gen-mode" label="Drafting rule" value={mode} onChange={(v) => { setMode(v); change() }} options={[{ id: 'grounded', label: 'Sources only' }, { id: 'free', label: 'Unconstrained', sub: 'shows the risk' }]} />
          <Seg name="gen-channel" label="Output" value={channel} onChange={(v) => { setChannel(v); change() }} options={[{ id: 'web', label: 'Web page' }, { id: 'market', label: 'Marketplace' }, { id: 'alt', label: 'Alt text' }]} />
          <Seg name="gen-tone" label="Tone" value={tone} onChange={(v) => { setTone(v); change() }} options={[{ id: 'plain', label: 'Plain' }, { id: 'warm', label: 'Warm' }]} />
        </>
      }
      instrument={
        <div className="grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)]">
          <Panel title="Sources" kicker="synthetic" id="gen-sources-title">
            <div className={`rounded-lg bg-[hsl(36_20%_92%)] p-2 ${on.photo ? '' : 'opacity-25'}`}>
              <svg viewBox="0 0 220 250" width="100%" role="img" aria-label="Drawing of a moss green bottle with a steel cap and carry loop." style={{ display: 'block', maxHeight: 250 }}>
                <ellipse cx={110} cy={232} rx={56} ry={7} fill="hsl(24 10% 20% / .18)" />
                <path d="M86 64h48c3 14 18 18 18 38v112c0 9-7 14-14 14H82c-7 0-14-5-14-14V102c0-20 15-24 18-38Z" fill="hsl(96 20% 36%)" />
                <path d="M80 104v108" stroke="hsl(96 30% 62%)" strokeWidth={6} strokeLinecap="round" />
                <rect x={88} y={40} width={44} height={24} rx={4} fill="hsl(210 6% 62%)" />
                <path d="M98 40c0-22 24-22 24 0" fill="none" stroke="hsl(210 6% 45%)" strokeWidth={5} />
                {lit('photo') && <rect x={60} y={18} width={100} height={214} rx={10} fill="none" stroke={AMBER} strokeWidth={3} strokeDasharray="6 4" />}
              </svg>
            </div>
            {SOURCES.filter((s) => s.id !== 'photo').map((s) => (
              <div key={s.id} className="mt-2 rounded-lg border p-2.5 transition-colors" style={{ borderColor: lit(s.id) ? COLOR[s.id] : 'hsl(24 9% 20%)' }}>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em]" style={{ color: COLOR[s.id] }}>{s.name}{on[s.id] ? '' : ' · not attached'}</p>
                <ul className={`mt-1 text-[12px] leading-snug text-muted ${on[s.id] ? '' : 'line-through'}`}>{s.facts.map((f) => <li key={f}>{f}</li>)}</ul>
              </div>
            ))}
          </Panel>
          <Panel title={channel === 'alt' ? 'Image alt text' : channel === 'market' ? 'Marketplace listing' : 'Product page copy'} kicker={`${count} words`} id="gen-draft-title">
            <p className="mb-3 text-lg font-semibold tracking-tight">Northwind Ridge bottle</p>
            {kept.length === 0 && <p className="text-[13px] text-muted">Nothing can be written from the sources attached.</p>}
            <ul className="space-y-2" data-draft>
              {kept.map((l) => (
                <li key={l.id} data-claim={l.id} data-flagged={l.issue ? 'true' : undefined} onMouseEnter={() => setFocus(l.id)} className="rounded-lg border p-2.5" style={{ borderColor: l.issue ? BAD : focus === l.id ? 'hsl(28 10% 60%)' : 'hsl(24 9% 20%)', background: l.issue ? 'hsl(8 72% 62% / .08)' : undefined }}>
                  <button type="button" aria-pressed={focus === l.id} onClick={() => setFocus(l.id)} onFocus={() => setFocus(l.id)} className="block w-full cursor-pointer text-left text-[15px] leading-relaxed">{l.text}</button>
                  <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                    {l.needs.map((n) => (
                      <span key={n} className="rounded-full border px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.12em]" style={{ borderColor: COLOR[n], color: COLOR[n] }}>{SOURCES.find((s) => s.id === n)!.name}</span>
                    ))}
                    {l.issue && (
                      <>
                        <span className="min-w-0 flex-1 text-[11.5px] leading-snug" style={{ color: BAD }}>Unsupported. {l.issue}</span>
                        <button type="button" onClick={() => setCut([...cut, l.id])} className={`${btnGhost} !px-3 !py-1`}>Remove</button>
                      </>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      }
      results={
        <>
          <Panel title="Grounding check" id="gen-check-title">
            <div className="grid grid-cols-2 gap-2">
              <Stat label="Supported" value={pct(supported)} sub={`${kept.length - flagged.length} of ${kept.length} sentences`} tone={flagged.length ? BAD : OK} />
              <Stat label="Flagged" value={String(flagged.length)} sub="need a decision" tone={flagged.length ? BAD : OK} />
              <Stat label="Left out" value={String(mode === 'grounded' ? omitted(on, channel) : 0)} sub="no source attached" />
              <Stat label="Removed" value={String(cut.length)} sub="by the editor" />
            </div>
            <p className="mt-3 text-[11px] leading-snug text-muted">A sentence counts as supported only when every source it cites is attached. Select a sentence to see where it came from. A real system also needs checks a rule like this cannot make, such as whether a supplied fact is true.</p>
          </Panel>
          <Panel title="Editor approval" kicker={run.phase === 'idle' ? 'waiting' : run.phase} id="gen-approve-title">
            {run.phase === 'review' ? (
              <>
                <button type="button" className={btnPrimary} disabled={flagged.length > 0 || kept.length === 0} onClick={() => run.release(`Listing published (illustrative): ${kept.length} sentences, each traced to a source.`)}>Approve and publish</button>
                {flagged.length > 0 && <p className="mt-2 text-[12px] text-muted">Remove the unsupported sentences first.</p>}
              </>
            ) : (
              <p className="text-[12px] text-muted">{run.phase === 'done' ? 'Published. Change an input to start again.' : run.phase === 'error' ? 'Held. Attach the missing source.' : 'Run the pipeline to reach the approval step.'}</p>
            )}
          </Panel>
        </>
      }
    />
  )
}
