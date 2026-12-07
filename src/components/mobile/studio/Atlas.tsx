'use client'

import { useState } from 'react'
import { StatusBar } from '../Devices'
import type { AppProps, ConsoleProps, Scenario } from './types'
import { ConsoleFrame, Feed, Kpi, Spinner, TabBar, icons, type Row } from './ui'

/* Atlas: AI knowledge assistant. Soft graphite, ivory type, a peach-to-lilac
   mark and lilac tool chips. Conversational, calm, generous spacing. */
const C = { bg: '#121116', ink: '#f2efe9', muted: '#a8a2ad', line: '#26242c', bubble: '#1c1b21', me: '#2b2833', lilac: '#c9b8ff', peach: '#ffb38a', bad: '#ff9b93' }
type Tab = 'chat' | 'history' | 'tasks'

const Mark = ({ s = 24 }: { s?: number }) => (
  <span aria-hidden="true" style={{ width: s, height: s, borderRadius: s / 3, background: 'conic-gradient(from 210deg,#ff9a62,#ffd1a8,#c9b8ff,#ff9a62)', flex: 'none' }} />
)

function DocCard({ locked }: { locked: boolean }) {
  return (
    <div style={{ display: 'flex', gap: 10, alignItems: 'center', background: C.bubble, border: `1px solid ${C.line}`, borderRadius: 14, padding: '9px 11px' }}>
      <span style={{ width: 30, height: 36, borderRadius: 6, background: '#f2efe9', color: '#121116', display: 'grid', placeItems: 'center', fontSize: 8.5, fontWeight: 700 }}>{locked ? (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-label="Locked"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
      ) : 'PDF'}</span>
      <span style={{ minWidth: 0 }}>
        <b style={{ display: 'block', fontSize: 12 }}>Supplier agreement · Northwind.pdf</b>
        <span style={{ fontSize: 10.5, color: C.muted }}>{locked ? 'Password-protected · 12 pages' : '12 pages · 340 KB · sample'}</span>
      </span>
    </div>
  )
}

const TASKS = [
  'Renew insurance certificate by 30 Apr',
  'Review the 4% price-increase clause',
  'Diary the 90-day termination notice window',
]

function Chat({ status, ok, run, retry }: AppProps) {
  return (
    <div style={{ padding: '2px 14px 0', display: 'flex', flexDirection: 'column', gap: 10, height: 418, overflow: 'hidden' }}>
      <p style={{ alignSelf: 'flex-end', background: C.me, borderRadius: '16px 16px 4px 16px', padding: '9px 12px', maxWidth: '84%', lineHeight: 1.45 }}>
        What do we have to do under this contract, and by when?
      </p>
      <div style={{ alignSelf: 'flex-end', width: '84%' }}>
        <DocCard locked={!ok} />
      </div>

      {status === 'idle' && (
        <button
          type="button"
          onClick={() => run()}
          className="cursor-pointer"
          style={{ alignSelf: 'flex-start', marginTop: 4, display: 'flex', alignItems: 'center', gap: 8, borderRadius: 99, padding: '9px 14px', background: 'linear-gradient(90deg,#ffb38a,#c9b8ff)', color: '#151318', fontWeight: 700 }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" />
          </svg>
          Extract obligations
        </button>
      )}

      {status === 'running' && (
        <div style={{ alignSelf: 'flex-start', width: '88%' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Mark s={20} />
            <span style={{ fontWeight: 600 }}>Working on it</span>
            <Spinner className="size-3.5" color={C.lilac} />
          </div>
          <ol style={{ marginTop: 8, fontSize: 11.5, color: C.muted, lineHeight: 1.9 }}>
            <li>✓ Reading 12 pages</li>
            <li style={{ color: C.lilac }}>● Finding obligations and dates</li>
            <li>○ Creating tasks</li>
          </ol>
        </div>
      )}

      {status === 'success' && (
        <div style={{ alignSelf: 'flex-start', width: '92%' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Mark s={20} />
            <b>Atlas</b>
            <span className="font-mono" style={{ fontSize: 9.5, color: C.lilac, border: '1px solid #3b3452', borderRadius: 6, padding: '2px 6px' }}>
              contract.extract ✓
            </span>
          </div>
          <div style={{ marginTop: 8, background: C.bubble, border: `1px solid ${C.line}`, borderRadius: '4px 16px 16px 16px', padding: '10px 12px', lineHeight: 1.5 }}>
            Three obligations, all with dates:
            <ul style={{ marginTop: 6 }}>
              {TASKS.map((t) => (
                <li key={t} style={{ display: 'flex', gap: 7 }}>
                  <span style={{ color: C.peach }}>›</span>
                  {t}
                </li>
              ))}
            </ul>
            <p style={{ fontSize: 10.5, color: C.muted, marginTop: 7 }}>Sources: clauses 7.2, 11.4, 15.1</p>
          </div>
          <p style={{ marginTop: 8, fontSize: 11.5, color: '#b8f0cf' }}>✓ 3 tasks added to your list</p>
        </div>
      )}

      {status === 'error' && (
        <div role="alert" style={{ alignSelf: 'flex-start', width: '92%', background: '#241619', border: '1px solid #4a2a2f', borderRadius: '4px 16px 16px 16px', padding: '11px 12px', lineHeight: 1.5 }}>
          <b style={{ color: C.bad }}>I can’t open this file.</b>
          <p style={{ marginTop: 4, fontSize: 11.5, color: '#e5d6d8' }}>It is password-protected, so nothing was read or sent to a model. Ask the owner for an unlocked copy.</p>
          <button type="button" onClick={retry} className="cursor-pointer" style={{ marginTop: 9, borderRadius: 99, border: '1px solid #5a3a40', padding: '6px 12px', fontWeight: 600 }}>
            Try another file
          </button>
        </div>
      )}
      <div style={{ marginTop: 'auto' }} />
    </div>
  )
}

function History() {
  const items = [
    ['Supplier agreement · Northwind', 'Today', 'Obligations and dates'],
    ['Q1 board pack', 'Mon', 'Summary for finance'],
    ['Employee handbook v6', 'Last week', 'Leave policy questions'],
    ['Lease · Unit 4B', 'March', 'Break clause and rent review'],
  ]
  return (
    <div style={{ padding: '2px 18px' }}>
      <p style={{ fontSize: 22, fontWeight: 600, letterSpacing: '-.02em' }}>History</p>
      <ul style={{ marginTop: 10 }}>
        {items.map(([t, w, d]) => (
          <li key={t} style={{ padding: '11px 0', borderBottom: `1px solid ${C.line}` }}>
            <span style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
              <b style={{ fontSize: 12.5 }}>{t}</b>
              <span style={{ fontSize: 10.5, color: C.muted, whiteSpace: 'nowrap' }}>{w}</span>
            </span>
            <span style={{ fontSize: 11, color: C.muted }}>{d}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Tasks({ added }: { added: boolean }) {
  const [done, setDone] = useState<string[]>([])
  const list = [...(added ? TASKS : []), 'Send Q1 summary to finance']
  return (
    <div style={{ padding: '2px 18px' }}>
      <p style={{ fontSize: 22, fontWeight: 600, letterSpacing: '-.02em' }}>Tasks</p>
      <p style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>{added ? '3 new from Northwind.pdf' : 'Nothing new'}</p>
      <ul style={{ marginTop: 10 }}>
        {list.map((t) => {
          const on = done.includes(t)
          return (
            <li key={t} style={{ borderBottom: `1px solid ${C.line}` }}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => setDone((d) => (on ? d.filter((x) => x !== t) : [...d, t]))}
                className="cursor-pointer"
                style={{ display: 'flex', gap: 10, alignItems: 'flex-start', padding: '11px 0', width: '100%', textAlign: 'left' }}
              >
                <span aria-hidden="true" style={{ width: 16, height: 16, marginTop: 1, borderRadius: 5, border: `1.5px solid ${on ? '#b8f0cf' : '#6d6773'}`, background: on ? '#b8f0cf' : 'transparent', color: '#121116', fontSize: 11, display: 'grid', placeItems: 'center', flex: 'none' }}>
                  {on ? '✓' : ''}
                </span>
                <span style={{ textDecoration: on ? 'line-through' : undefined, color: on ? C.muted : C.ink }}>{t}</span>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export function AtlasApp(p: AppProps) {
  const [tab, setTab] = useState<Tab>('chat')
  return (
    <div className="m-scr" style={{ background: C.bg, color: C.ink }}>
      <StatusBar dark />
      <div style={{ padding: '2px 16px 10px', display: 'flex', alignItems: 'center', gap: 8 }}>
        <Mark />
        <b style={{ fontSize: 14 }}>Atlas</b>
        <span style={{ marginLeft: 'auto', fontSize: 10, color: C.muted }}>Knowledge assistant</span>
      </div>
      {tab === 'chat' && <Chat {...p} />}
      {tab === 'history' && <History />}
      {tab === 'tasks' && <Tasks added={p.status === 'success'} />}
      <TabBar<Tab>
        label="Atlas sections"
        tabs={[
          { id: 'chat', label: 'Chat', icon: <path d="M4 5h16v11H9l-5 4z" /> },
          { id: 'history', label: 'History', icon: <><circle cx="12" cy="12" r="8" /><path d="M12 8v4l3 2" /></> },
          { id: 'tasks', label: 'Tasks', icon: icons.list, badge: p.status === 'success' ? 3 : 0 },
        ]}
        active={tab}
        onSelect={setTab}
        style={{ background: C.bg, borderTop: `1px solid ${C.line}`, color: C.ink }}
        activeColor={C.lilac}
        badgeText="#151318"
      />
    </div>
  )
}

const BASE: Row[] = [
  { t: '09:01', text: 'J-8811 · policy Q&A · fast model', pill: 'ok', tone: 'ok' },
  { t: '08:58', text: 'J-8810 · invoice extract · 4 fields', pill: 'ok', tone: 'ok' },
  { t: '08:55', text: 'Fallback used · provider timeout', pill: 'route', tone: 'plain' },
  { t: '08:49', text: 'J-8806 · blocked by data policy', pill: 'guard', tone: 'warn' },
]

export function AtlasConsole({ synced, outcome }: ConsoleProps) {
  const ok = synced && outcome === 'ok'
  const bad = synced && outcome === 'fail'
  const fresh: Row | undefined = ok
    ? { t: '09:02', text: <><b>J-8812</b> · contract extract · 3 tasks · $0.05</>, pill: 'done', tone: 'new' }
    : bad
      ? { t: '09:02', text: <><b>J-8812</b> · locked PDF · no model call</>, pill: 'failed', tone: 'warn' }
      : undefined
  const costCents = ok ? 1847 : 1842
  const fmt = (c: number) => `$${Math.floor(c / 100)}.${String(c % 100).padStart(2, '0')}`
  const routes: [string, number, boolean][] = [
    ['Fast model', 71, false],
    ['Reasoning model', 24, ok],
    ['Fallback', 5, false],
  ]
  return (
    <ConsoleFrame title="Atlas · AI operations" label="Atlas AI operations console (illustrative)">
      <div className="grid grid-cols-3 border-b border-line">
        <Kpi label="Jobs today" value={ok ? '413' : '412'} delta="+1" changed={ok} />
        <Kpi label="Cost today" value={fmt(costCents)} delta="+$0.05" changed={ok} />
        <Kpi label="Failed jobs" value={bad ? '7' : '6'} delta="+1" changed={bad} tone="warn" />
      </div>
      <div className="grid sm:grid-cols-[1fr_1.2fr]">
        <div className="border-b border-line p-4 sm:border-b-0 sm:border-r">
          <p className="text-[10.5px] text-muted">Model routing · last 24 h</p>
          <div className="mt-3 flex items-center gap-2 font-mono text-[10px]">
            <span className="rounded border border-line px-1.5 py-1 text-ink/80">request</span>
            <span aria-hidden="true" className="h-px flex-1 bg-line" />
            <span className={`rounded border px-1.5 py-1 ${ok ? 'border-accent text-accent' : 'border-line text-ink/80'}`}>router</span>
            <span aria-hidden="true" className="h-px flex-1 bg-line" />
            <span className="rounded border border-line px-1.5 py-1 text-ink/80">model</span>
          </div>
          <ul className="mt-3 space-y-2 text-[11px]">
            {routes.map(([n, v, hit]) => (
              <li key={n} className="grid grid-cols-[6.6rem_1fr_2rem] items-center gap-2">
                <span className={hit ? 'font-semibold text-ink' : 'text-ink/85'}>{n}</span>
                <span className="h-1.5 rounded-full bg-[hsl(24_9%_16%)]">
                  <span className={`block h-full rounded-full ${hit ? 'bg-accent' : 'bg-ink/45'}`} style={{ width: `${v}%` }} />
                </span>
                <span className="text-right font-mono text-[10px] text-muted">{v}%</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 flex justify-between text-[10.5px] text-muted">
            <span>Daily budget</span>
            <span className="font-mono">{fmt(costCents)} / $40.00</span>
          </p>
          <div className="mt-1.5 h-1.5 rounded-full bg-[hsl(24_9%_16%)]">
            <div className="h-full rounded-full bg-accent transition-[width] duration-500" style={{ width: `${(costCents / 4000) * 100}%` }} />
          </div>
        </div>
        <Feed rows={BASE} fresh={fresh} label="Job log" />
      </div>
    </ConsoleFrame>
  )
}

export const atlas: Omit<Scenario, 'App' | 'Console'> = {
  id: 'assistant',
  tab: 'AI assistant',
  app: 'Atlas',
  kind: 'AI knowledge assistant',
  hint: 'Tap “Extract obligations”, then try the password-protected file.',
  condition: { label: 'Document', ok: 'Readable PDF', fail: 'Password-protected' },
  request: 'POST /v1/jobs',
  running: 'Document job sent. Reading the file and extracting obligations.',
  layers: [
    { id: 'app', name: 'Mobile app', tech: 'Chat · documents · tasks' },
    { id: 'api', name: 'API and auth', tech: 'Workspace tokens · scopes' },
    { id: 'logic', name: 'AI pipeline', tech: 'Model router · retrieval · guardrails' },
    { id: 'db', name: 'Database', tech: 'Jobs · tasks · audit' },
    { id: 'admin', name: 'AI operations', tech: 'Routing · usage · cost' },
    { id: 'notify', name: 'Notifications', tech: 'Task owners · digests' },
  ],
  trace: {
    ok: [
      { layer: 'app', text: 'POST /v1/jobs { type: contract.extract, doc: DOC-2291 }' },
      { layer: 'api', text: 'Workspace token verified · scope documents:read' },
      { layer: 'logic', text: '12 pages read · routed to reasoning model · 3 obligations found', tone: 'ok' },
      { layer: 'db', text: 'Job J-8812 stored · 3 tasks created · sources kept', tone: 'ok' },
      { layer: 'admin', text: 'Jobs +1 · cost $0.05 logged against budget' },
      { layer: 'notify', text: 'Task owners notified' },
    ],
    fail: [
      { layer: 'app', text: 'POST /v1/jobs { type: contract.extract, doc: DOC-2291 }' },
      { layer: 'api', text: 'Workspace token verified · scope documents:read' },
      { layer: 'logic', text: 'File is password-protected · stopped before any model call · 422', tone: 'block' },
      { layer: 'db', text: 'Job J-8812 marked failed · no cost incurred', tone: 'warn' },
      { layer: 'admin', text: 'Failed jobs 6 → 7', tone: 'warn' },
      { layer: 'notify', text: 'User asked for an unlocked copy' },
    ],
  },
  summary: {
    ok: 'A twelve-page contract became three dated tasks with their sources. Operations can see which model did the work and what it cost.',
    fail: 'The file could not be read, so no model was called and nothing was spent. The failed job is visible to operations with its reason.',
  },
  outcomes: ['Answers with sources', 'Every job routed, logged and costed', 'Spend capped by budget'],
}
