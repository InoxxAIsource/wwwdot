'use client'

import { useReducer, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { INDUSTRIES, available, industry, initialState, money, reduce, report, type Industry, type Rec, type Slice } from '@/data/customSoftware/studio'

/*
  Business Software Studio: pick an industry and the interface changes shape,
  because a claims desk, a dispatch board and a dialer are not the same screen.
  Every action is checked against the role and the business rule, then shows
  which connected systems it updated.
*/
const VIEWS = ['Workspace', 'Reports', 'Permissions', 'Integrations'] as const
type View = (typeof VIEWS)[number]
type Act = (record: string, action: string) => void
type ViewProps = { i: Industry; s: Slice; act: Act }

const Label = ({ children }: { children: ReactNode }) => <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">{children}</p>
const chip = 'rounded-full border border-line px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.14em]'

function Actions({ i, r, act, big }: { i: Industry; r: Rec; act: Act; big?: boolean }) {
  const list = available(i, r)
  if (!list.length) return <p className="text-[12px] text-muted">No further steps.</p>
  return (
    <div className="flex flex-wrap gap-2">
      {list.map((a) => (
        <button key={a.id} type="button" data-action={a.id} onClick={() => act(r.id, a.id)} className={`cursor-pointer rounded-lg border border-line font-medium text-ink transition-colors hover:border-accent/70 ${big ? 'px-4 py-2.5 text-[14px]' : 'px-2.5 py-1.5 text-[12px]'}`}>
          {a.label}<span className="sr-only">, {r.id}</span>
        </button>
      ))}
    </div>
  )
}

/* Claims desk: list on the left, the open file on the right. */
function Queue({ i, s, act }: ViewProps) {
  const [open, setOpen] = useState(s.records[0].id)
  const r = s.records.find((x) => x.id === open) ?? s.records[0]
  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <ul className="divide-y divide-line border-y border-line">
        {s.records.map((x) => (
          <li key={x.id}>
            <button type="button" data-open={x.id} aria-pressed={x.id === r.id} onClick={() => setOpen(x.id)} className={`flex w-full cursor-pointer items-center justify-between gap-3 px-2 py-3 text-left ${x.id === r.id ? 'bg-accent/10' : ''}`}>
              <span className="min-w-0"><span className="block font-mono text-[10px] text-muted">{x.id}</span><span className="block text-[13.5px] font-medium">{x.title}</span></span>
              <span className="text-right"><span className="block font-mono text-[12.5px] tabular-nums">{money(x.value!)}</span><span className="block font-mono text-[9.5px] uppercase tracking-[0.14em] text-accent">{i.stages[x.stage]}</span></span>
            </button>
          </li>
        ))}
      </ul>
      <div data-record={r.id} className="rounded-xl border border-line bg-bg p-4 md:p-5">
        <Label>Claim file · {r.id}</Label>
        <p className="mt-2 text-lg font-semibold tracking-tight">{r.title}</p>
        <p className="mt-1 text-[13px] text-muted">{r.note}</p>
        <ol className="mt-5 grid grid-cols-4 gap-1">
          {i.stages.map((st, n) => <li key={st} className={`border-t-2 pt-2 text-[10.5px] ${n <= r.stage ? 'border-accent text-ink' : 'border-ink/15 text-muted'}`}>{st}</li>)}
        </ol>
        <p className="mt-4 flex gap-2"><span className={chip}>{money(r.value!)}</span><span className={chip}>{r.docs ? 'Documents complete' : 'Invoice missing'}</span></p>
        <div className="mt-5"><Actions i={i} r={r} act={act} big /></div>
      </div>
    </div>
  )
}

function Worklist({ i, s, act }: ViewProps) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {s.records.map((r) => (
        <li key={r.id} data-record={r.id} className="grid gap-3 py-4 md:grid-cols-[6rem_minmax(0,1fr)_auto] md:items-center md:gap-5">
          <p className="font-mono text-xl font-semibold tabular-nums">{money(r.value!)}</p>
          <div>
            <p className="flex flex-wrap items-center gap-2 text-[13.5px] font-medium">{r.title} <span className="font-mono text-[10px] text-muted">{r.id}</span>
              <span className={`${chip} text-accent`}>{i.stages[r.stage]}</span>
              {r.disputed && <span className={`${chip} text-[hsl(8_72%_66%)]`}>Disputed</span>}
            </p>
            <p className="mt-1 text-[12.5px] text-muted">{r.note}</p>
          </div>
          <Actions i={i} r={r} act={act} />
        </li>
      ))}
    </ul>
  )
}

function Board({ i, s, act }: ViewProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {i.stages.map((st, n) => (
        <div key={st} data-column={st} className="min-w-0 rounded-xl border border-line bg-bg p-3">
          <p className="flex justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-muted"><span>{st}</span><span>{s.records.filter((r) => r.stage === n).length}</span></p>
          <ul className="mt-3 space-y-2">
            {s.records.filter((r) => r.stage === n).map((r) => (
              <li key={r.id} data-record={r.id} className="rounded-lg border-l-2 border-accent bg-surface p-3">
                <p className="text-[13px] font-medium leading-snug">{r.title}</p>
                <p className="mt-1 text-[11.5px] text-muted">{r.note}</p>
                <p className="mt-2 font-mono text-[10.5px] text-muted">{r.id} · {money(r.value!)}{r.driver ? ` · ${r.driver}` : ''}</p>
                <div className="mt-3"><Actions i={i} r={r} act={act} /></div>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

function Schedule({ i, s, act }: ViewProps) {
  return (
    <ol className="border-l border-line">
      {s.records.map((r) => (
        <li key={r.id} data-record={r.id} className="relative grid gap-2 py-3 pl-5 md:grid-cols-[4rem_minmax(0,1fr)_auto] md:items-center md:gap-4">
          <span aria-hidden="true" className={`absolute -left-[5px] top-5 size-2.5 rounded-full ${r.stage === 3 ? 'bg-ink/30' : 'bg-accent'}`} />
          <span className="font-mono text-[15px] tabular-nums">{r.time}</span>
          <div className="rounded-lg border border-line bg-bg px-3 py-2.5">
            <p className="text-[13.5px] font-medium">{r.title}</p>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">{i.stages[r.stage]} · {r.note}</p>
          </div>
          <Actions i={i} r={r} act={act} />
        </li>
      ))}
    </ol>
  )
}

/* Agent screen: the live call is large, the queue is small. */
function Console({ i, s, act }: ViewProps) {
  const [picked, setPicked] = useState<string | null>(null)
  const live = s.records.find((r) => r.stage === 1 || r.stage === 2)
  const r = s.records.find((x) => x.id === picked) ?? live ?? s.records.find((x) => x.stage === 0) ?? s.records[0]
  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
      <div data-record={r.id} className="rounded-xl border border-line bg-bg p-5 text-center">
        <Label>{i.stages[r.stage]}</Label>
        <p className="mt-3 text-3xl font-semibold tracking-tight">{r.title}</p>
        <p className="mx-auto mt-2 max-w-sm text-[13px] text-muted">{r.note}</p>
        <div aria-hidden="true" className="mx-auto mt-5 flex h-10 max-w-xs items-center justify-center gap-1">
          {[3, 6, 4, 9, 5, 10, 7, 4, 8, 3, 6, 9, 4, 7, 3].map((h, n) => <span key={n} className={`w-1.5 rounded-full ${r.stage === 1 ? 'bg-accent' : 'bg-ink/15'}`} style={{ height: `${h * 10}%` }} />)}
        </div>
        <div className="mt-5 flex justify-center"><Actions i={i} r={r} act={act} big /></div>
      </div>
      <div>
        <Label>Queue</Label>
        <ul className="mt-3 divide-y divide-line border-y border-line">
          {s.records.map((x) => (
            <li key={x.id}>
              <button type="button" data-open={x.id} aria-pressed={x.id === r.id} onClick={() => setPicked(x.id)} className={`flex w-full cursor-pointer justify-between gap-3 px-2 py-3 text-left text-[13px] ${x.id === r.id ? 'bg-accent/10' : ''}`}>
                <span>{x.title}{x.dnc && <span className="ml-2 text-[hsl(8_72%_66%)]">· do not call</span>}</span>
                <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">{i.stages[x.stage]}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function Stock({ i, s, act }: ViewProps) {
  const ledger = s.log.filter((e) => e.system === 'General ledger')
  return (
    <div className="grid gap-5 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
      <ul className="divide-y divide-line border-y border-line">
        {s.records.map((r) => (
          <li key={r.id} data-record={r.id} className="py-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-[13.5px] font-medium">{r.title} <span className="font-mono text-[10px] text-muted">{r.id} · {i.stages[r.stage]}</span></p>
              <p className="font-mono text-[12.5px] tabular-nums"><span data-qty>{r.qty}</span> <span className="text-muted">/ reorder at {r.reorder}</span></p>
            </div>
            <div aria-hidden="true" className="relative mt-2 h-2 rounded-full bg-ink/10">
              <div className={`h-full rounded-full transition-[width] duration-500 ${r.qty! < r.reorder! ? 'bg-[hsl(8_72%_58%)]' : 'bg-accent'}`} style={{ width: `${Math.min(100, (r.qty! / 300) * 100)}%` }} />
              <span className="absolute -top-1 h-4 w-px bg-ink/60" style={{ left: `${(r.reorder! / 300) * 100}%` }} />
            </div>
            <div className="mt-2.5"><Actions i={i} r={r} act={act} /></div>
          </li>
        ))}
      </ul>
      <div className="rounded-xl border border-line bg-bg p-4">
        <Label>General ledger</Label>
        {ledger.length ? (
          <ul className="mt-3 space-y-2 font-mono text-[12px]" data-ledger>{ledger.map((e, n) => <li key={n} className="flex justify-between gap-3 border-b border-dashed border-line pb-2"><span>{e.text}</span><span className="text-muted">{e.ref}</span></li>)}</ul>
        ) : <p className="mt-3 text-[12.5px] leading-relaxed text-muted">Receive an approved order and both sides of the entry appear here.</p>}
      </div>
    </div>
  )
}

function Catalogue({ i, s, act }: ViewProps) {
  const art = ['from-[hsl(206_40%_28%)] to-[hsl(24_9%_10%)]', 'from-[hsl(28_60%_30%)] to-[hsl(24_9%_10%)]', 'from-[hsl(150_28%_24%)] to-[hsl(24_9%_10%)]']
  return (
    <ul className="grid gap-4 sm:grid-cols-3">
      {s.records.map((r, n) => (
        <li key={r.id} data-record={r.id} className="min-w-0">
          <div className={`flex aspect-[4/5] flex-col justify-between rounded-xl border border-line bg-gradient-to-b p-4 sm:aspect-[3/4] lg:aspect-[4/3] ${art[n % 3]}`}>
            <span className={`${chip} self-start bg-bg/70`}>{i.stages[r.stage]}</span>
            <div><p className="text-xl font-semibold leading-tight tracking-tight">{r.title}</p><p className="mt-1 text-[11.5px] text-ink/80">{r.note}</p></div>
          </div>
          <p className="mt-2 font-mono text-[10.5px] text-muted">Captions {r.captions ? 'ready' : 'missing'} · Rights {r.rights ? 'current' : 'expired'}</p>
          <div className="mt-2"><Actions i={i} r={r} act={act} /></div>
        </li>
      ))}
    </ul>
  )
}

const LAYOUTS = { queue: Queue, worklist: Worklist, board: Board, schedule: Schedule, console: Console, stock: Stock, catalogue: Catalogue }

export default function Studio() {
  const [state, dispatch] = useReducer(reduce, undefined, initialState)
  const [id, setId] = useState(INDUSTRIES[0].id)
  const [view, setView] = useState<View>('Workspace')
  const tabs = useRef<Record<string, HTMLButtonElement | null>>({})
  const i = industry(id)
  const s = state[id]
  const act: Act = (record, action) => dispatch({ type: 'act', industry: id, record, action })
  const Workspace = LAYOUTS[i.layout]
  const rep = report(i, s.records)
  const hasValue = rep.some((r) => r.value > 0)
  const max = Math.max(1, ...rep.map((r) => (hasValue ? r.value : r.count)))

  const move = (e: KeyboardEvent, n: number) => {
    const len = INDUSTRIES.length
    const to = e.key === 'ArrowRight' ? (n + 1) % len : e.key === 'ArrowLeft' ? (n + len - 1) % len : e.key === 'Home' ? 0 : e.key === 'End' ? len - 1 : -1
    if (to < 0) return
    e.preventDefault()
    setId(INDUSTRIES[to].id)
    tabs.current[INDUSTRIES[to].id]?.focus()
  }

  return (
    <div className="overflow-hidden rounded-[20px] border border-line bg-surface shadow-[0_40px_120px_-60px_hsl(28_100%_55%/0.35)]">
      <div role="tablist" aria-label="Industry" className="grid grid-cols-2 gap-px border-b border-line bg-line sm:grid-cols-4 lg:grid-cols-8">
        {INDUSTRIES.map((x, n) => (
          <button key={x.id} ref={(el) => { tabs.current[x.id] = el }} type="button" role="tab" id={`bs-tab-${x.id}`} aria-selected={id === x.id} aria-controls="bs-panel" tabIndex={id === x.id ? 0 : -1} onClick={() => setId(x.id)} onKeyDown={(e) => move(e, n)} className={`cursor-pointer px-3 py-3.5 text-[12.5px] font-semibold transition-colors ${id === x.id ? 'bg-surface text-ink shadow-[inset_0_-2px_0_hsl(28_100%_55%)]' : 'bg-bg text-muted hover:text-ink'}`}>
            {x.tab}
          </button>
        ))}
      </div>

      <div role="tabpanel" id="bs-panel" aria-labelledby={`bs-tab-${id}`}>
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line bg-raised/60 px-4 py-4 md:px-6">
          <div>
            <Label>Fictional company · sample data</Label>
            <p className="mt-1 text-lg font-semibold tracking-tight">{i.company}</p>
          </div>
          <label className="grid gap-1.5">
            <Label>Signed in as</Label>
            <select id="bs-role" value={s.role} onChange={(e) => dispatch({ type: 'role', industry: id, role: e.target.value })} className="rounded-lg border border-line bg-bg px-3 py-2 text-[13px] text-ink">
              {i.roles.map((r) => <option key={r}>{r}</option>)}
            </select>
          </label>
        </div>

        <div role="group" aria-label="View" className="flex flex-wrap gap-1 border-b border-line px-3 py-2 md:px-5">
          {VIEWS.map((v) => (
            <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)} className={`cursor-pointer rounded-lg px-3 py-1.5 text-[12.5px] font-medium ${view === v ? 'bg-accent/12 text-ink' : 'text-muted hover:text-ink'}`}>{v}</button>
          ))}
        </div>

        <div className="min-h-[400px] min-w-0 p-4 md:p-6">
          {view === 'Workspace' && <Workspace key={id} i={i} s={s} act={act} />}

          {view === 'Reports' && (
            <div>
              <Label>{hasValue ? 'Value' : 'Count'} by stage · updates as you work</Label>
              <ul className="mt-5 space-y-4" data-report>
                {rep.map((r) => (
                  <li key={r.stage} data-stage={r.stage} className="grid grid-cols-[7rem_minmax(0,1fr)_6rem] items-center gap-3 text-[12.5px] md:grid-cols-[10rem_minmax(0,1fr)_9rem]">
                    <span className="text-muted">{r.stage}</span>
                    <span aria-hidden="true" className="h-6 rounded bg-ink/5"><span className="block h-full rounded bg-gradient-to-r from-accent/40 to-accent transition-[width] duration-500" style={{ width: `${((hasValue ? r.value : r.count) / max) * 100}%` }} /></span>
                    <span className="text-right font-mono tabular-nums">{hasValue ? `${money(r.value)} · ${r.count}` : r.count}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {view === 'Permissions' && (
            <div>
              <Label>Who can do what</Label>
              <table className="mt-3 w-full table-fixed text-[12.5px]">
                <thead><tr className="border-b border-line">
                  <th scope="col" className="w-[40%] pb-2 text-left font-normal text-muted">Permission</th>
                  {i.roles.map((r) => <th key={r} scope="col" className={`pb-2 text-[11px] font-medium ${r === s.role ? 'text-accent' : 'text-muted'}`}>{r}</th>)}
                </tr></thead>
                <tbody>
                  {i.perms.map((p) => (
                    <tr key={p.id} className="border-b border-line">
                      <th scope="row" className="py-3 pr-2 text-left font-normal leading-snug">{p.label}</th>
                      {i.roles.map((r) => (
                        <td key={r} className={`text-center ${r === s.role ? 'bg-accent/[0.07]' : ''}`}>
                          <span aria-hidden="true" className={p.roles.includes(r) ? 'text-ink' : 'text-muted'}>{p.roles.includes(r) ? '●' : '–'}</span>
                          <span className="sr-only">{p.roles.includes(r) ? 'Allowed' : 'Not allowed'}</span>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-4 text-[12px] leading-relaxed text-muted">Change “Signed in as” and try a step your role does not have. It is refused, not just hidden.</p>
            </div>
          )}

          {view === 'Integrations' && (
            <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
              <div>
                <Label>Connected systems</Label>
                <ul className="mt-3 border-l-2 border-accent/50">
                  {i.systems.map((sys) => {
                    const n = s.log.filter((e) => e.system === sys).length
                    return <li key={sys} data-system={sys} className="flex items-center justify-between gap-3 py-2.5 pl-4 text-[13.5px]"><span>{sys}</span><span className={`font-mono text-[11px] ${n ? 'text-accent' : 'text-muted'}`}>{n} update{n === 1 ? '' : 's'}</span></li>
                  })}
                </ul>
                <p className="mt-3 text-[12px] leading-relaxed text-muted">Simulated. No outside service is contacted.</p>
              </div>
              <div>
                <Label>Event log, newest first</Label>
                <ol className="mt-3 divide-y divide-line border-y border-line" data-log>
                  {s.log.map((e, n) => <li key={n} className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-3 py-2 text-[12.5px]"><span className="font-mono text-[10.5px] text-muted">{e.ref}</span><span><strong className="font-semibold">{e.system}:</strong> <span className="text-muted">{e.text}</span></span></li>)}
                  {!s.log.length && <li className="py-3 text-[12.5px] text-muted">Nothing yet. Take a step in the workspace.</li>}
                </ol>
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-bg px-4 py-3.5 md:px-6">
          <p role="status" aria-live="polite" data-ok={s.status?.ok} className={`min-w-0 flex-1 text-[13px] ${s.status && !s.status.ok ? 'text-[hsl(8_72%_66%)]' : 'text-muted'}`}>
            {s.status?.text ?? `Take any step on ${/^[aeiou]/.test(i.noun) ? 'an' : 'a'} ${i.noun}. Rules and permissions apply.`}
          </p>
          <button type="button" onClick={() => dispatch({ type: 'reset', industry: id })} className="cursor-pointer rounded-lg border border-line px-3 py-1.5 text-[12px] text-muted hover:text-ink">Reset sample</button>
        </div>
      </div>
    </div>
  )
}
