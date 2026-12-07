'use client'

import { useState } from 'react'
import { StatusBar } from '../Devices'
import type { AppProps, ConsoleProps, Scenario } from './types'
import { ConsoleFrame, Feed, Kpi, Spinner, TabBar, icons, type Row } from './ui'

/* Fixwell: home-services marketplace. Bright white, deep teal, rounded and
   friendly, photo-free provider avatars and a real week calendar. */
const C = { bg: '#ffffff', soft: '#f1f6f5', ink: '#10201e', muted: '#55625f', line: '#e2eae8', teal: '#0d6b63', tealSoft: '#d9efec', bad: '#b42318', star: '#a85f00' }
type Tab = 'discover' | 'bookings' | 'account'
type View = 'list' | 'provider'

const DAYS = [
  ['Tue', 14],
  ['Wed', 15],
  ['Thu', 16],
  ['Fri', 17],
  ['Sat', 18],
] as const
const SLOTS = ['08:30', '10:30', '11:30', '13:00', '15:30', '17:00']
/* Marco's Thursday: already-booked one-hour visits, shared by app and console. */
const BASE_TAKEN = ['08:30', '15:30']

function Avatar({ i, s = 40 }: { i: string; s?: number }) {
  return (
    <span aria-hidden="true" style={{ width: s, height: s, borderRadius: s / 2.6, background: 'linear-gradient(140deg,#bfe4de,#7cc4b9)', color: '#0a3f3a', display: 'grid', placeItems: 'center', fontWeight: 700, fontSize: s / 2.9, flex: 'none' }}>
      {i}
    </span>
  )
}
const Stars = ({ r }: { r: string }) => (
  <span style={{ color: C.star, fontWeight: 600, fontSize: 11 }}>
    ★ {r}
  </span>
)

export function FixwellApp({ status, ok, runAs, retry }: AppProps) {
  const [tab, setTab] = useState<Tab>('discover')
  const [view, setView] = useState<View>('list')
  const [day, setDay] = useState(2)
  const [slot, setSlot] = useState('10:30')
  const [taken, setTaken] = useState<string[]>(BASE_TAKEN)
  const [booked, setBooked] = useState<string | null>(null)

  const confirmed = status === 'success'
  if (confirmed && booked !== slot) setBooked(slot)

  const book = () => {
    runAs(!(slot === '10:30' && !ok), { slot, held: taken.filter((t) => !BASE_TAKEN.includes(t)).join(',') })
  }
  const recover = () => {
    setTaken((t) => [...t, '10:30'])
    setSlot('11:30')
    retry()
  }

  let body
  if (tab === 'discover' && view === 'list') {
    const pros = [
      { n: 'Marco Ruiz', i: 'MR', r: '4.9', j: '212 jobs', p: '$85 / visit', next: 'Thu 10:30' },
      { n: 'Ana Silva', i: 'AS', r: '4.8', j: '148 jobs', p: '$79 / visit', next: 'Fri 09:00' },
      { n: 'Kofi Mensah', i: 'KM', r: '4.7', j: '96 jobs', p: '$72 / visit', next: 'Sat 11:00' },
    ]
    body = (
      <div style={{ padding: '2px 16px' }}>
        <p style={{ fontSize: 11, color: C.muted }}>Home in Riverside</p>
        <p style={{ fontSize: 21, fontWeight: 700, letterSpacing: '-.02em', marginTop: 1 }}>Find a plumber</p>
        <div style={{ display: 'flex', gap: 6, marginTop: 10, overflow: 'hidden' }}>
          {['Plumbing', 'Electrical', 'Cleaning', 'Painting'].map((c, i) => (
            <span key={c} style={{ borderRadius: 99, padding: '6px 11px', fontSize: 11, fontWeight: 600, background: i === 0 ? C.teal : C.soft, color: i === 0 ? '#fff' : C.ink, whiteSpace: 'nowrap' }}>
              {c}
            </span>
          ))}
        </div>
        <ul style={{ marginTop: 12 }}>
          {pros.map((p, k) => (
            <li key={p.n} style={{ marginTop: 8 }}>
              <button
                type="button"
                onClick={() => k === 0 && setView('provider')}
                aria-disabled={k !== 0}
                className={k === 0 ? 'cursor-pointer' : 'cursor-default'}
                style={{ width: '100%', textAlign: 'left', display: 'flex', gap: 11, alignItems: 'center', border: `1px solid ${k === 0 ? '#bfdcd8' : C.line}`, borderRadius: 16, padding: 11, background: k === 0 ? '#f7fcfb' : C.bg }}
              >
                <Avatar i={p.i} />
                <span style={{ flex: 1, minWidth: 0 }}>
                  <span style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <b>{p.n}</b>
                    <Stars r={p.r} />
                  </span>
                  <span style={{ display: 'block', fontSize: 11, color: C.muted, marginTop: 2 }}>
                    {p.j} · {p.p}
                  </span>
                  <span style={{ display: 'block', fontSize: 11, color: C.teal, fontWeight: 600, marginTop: 3 }}>Next: {p.next}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    )
  } else if (tab === 'discover' && confirmed) {
    body = (
      <div style={{ padding: '6px 18px', textAlign: 'center' }}>
        <div style={{ width: 62, height: 62, borderRadius: 22, background: C.tealSoft, color: C.teal, display: 'grid', placeItems: 'center', margin: '18px auto 0', fontSize: 28, fontWeight: 700 }}>✓</div>
        <p style={{ fontSize: 22, fontWeight: 700, letterSpacing: '-.02em', marginTop: 12 }}>You’re booked</p>
        <p style={{ color: C.muted, marginTop: 4 }}>Marco Ruiz · Thu 16 Apr · {slot}</p>
        <div style={{ marginTop: 16, borderRadius: 16, background: C.soft, padding: '12px 14px', textAlign: 'left' }}>
          {[
            ['Booking', 'BK-3307'],
            ['Deposit', '$20.00 · test mode'],
            ['Reminder', 'Wed 18:00'],
          ].map(([k, v]) => (
            <p key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0' }}>
              <span style={{ color: C.muted }}>{k}</span>
              <b>{v}</b>
            </p>
          ))}
        </div>
        <button type="button" onClick={() => setTab('bookings')} className="cursor-pointer" style={{ marginTop: 14, width: '100%', borderRadius: 14, padding: 12, fontWeight: 700, border: `1.5px solid ${C.teal}`, color: C.teal }}>
          View my bookings
        </button>
      </div>
    )
  } else if (tab === 'discover') {
    body = (
      <div style={{ padding: '0 16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button type="button" aria-label="Back to results" onClick={() => setView('list')} disabled={status === 'running'} className="cursor-pointer" style={{ width: 30, height: 30, borderRadius: 10, background: C.soft, display: 'grid', placeItems: 'center' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <Avatar i="MR" s={38} />
          <span>
            <b style={{ display: 'block', fontSize: 14 }}>Marco Ruiz</b>
            <span style={{ fontSize: 11, color: C.muted }}>
              Licensed plumber · <Stars r="4.9" />
            </span>
          </span>
        </div>
        <p style={{ fontSize: 11.5, color: C.muted, marginTop: 10, lineHeight: 1.45 }}>Leaks, boilers and bathroom fit-outs. Arrives with parts for common repairs.</p>
        <p style={{ marginTop: 12, fontSize: 10, letterSpacing: '.14em', fontWeight: 700, color: C.muted }}>APRIL · AVAILABILITY</p>
        <div role="group" aria-label="Day" style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 5, marginTop: 7 }}>
          {DAYS.map(([d, n], i) => (
            <button
              key={n}
              type="button"
              aria-pressed={day === i}
              disabled={i !== 2 || status === 'running'}
              onClick={() => setDay(i)}
              className="cursor-pointer disabled:cursor-not-allowed"
              style={{ borderRadius: 12, padding: '7px 0', textAlign: 'center', background: day === i ? C.teal : i === 2 ? C.soft : C.bg, color: day === i ? '#fff' : i === 2 ? C.ink : '#5c6865', border: `1px solid ${day === i ? C.teal : C.line}` }}
            >
              <span style={{ display: 'block', fontSize: 10 }}>{d}</span>
              <b style={{ fontSize: 14 }}>{n}</b>
            </button>
          ))}
        </div>
        <div role="group" aria-label="Time" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 6, marginTop: 10 }}>
          {SLOTS.map((t) => {
            const off = taken.includes(t)
            const on = slot === t
            return (
              <button
                key={t}
                type="button"
                aria-pressed={on}
                disabled={off || status === 'running'}
                onClick={() => {
                  setSlot(t)
                  if (status === 'error') retry()
                }}
                className="cursor-pointer disabled:cursor-not-allowed"
                style={{ borderRadius: 10, padding: '8px 0', fontWeight: 600, fontSize: 12, border: `1px solid ${on ? C.teal : C.line}`, background: on ? C.tealSoft : C.bg, color: off ? '#5c6865' : on ? C.teal : C.ink, textDecoration: off ? 'line-through' : undefined }}
              >
                {t}
              </button>
            )
          })}
        </div>
        {status === 'error' && (
          <div role="alert" style={{ marginTop: 10, borderRadius: 12, background: '#fdeceb', border: '1px solid #f4c7c3', padding: '9px 11px' }}>
            <b style={{ color: C.bad }}>10:30 was just taken.</b>
            <p style={{ fontSize: 11, color: '#6b2a24', marginTop: 2 }}>Nothing was charged. 11:30 is still free.</p>
            <button type="button" onClick={recover} className="cursor-pointer" style={{ marginTop: 7, borderRadius: 10, padding: '7px 11px', background: C.bad, color: '#fff', fontWeight: 700, fontSize: 11.5 }}>
              Switch to 11:30
            </button>
          </div>
        )}
        {status !== 'error' && (
          <button
            type="button"
            onClick={book}
            disabled={status === 'running'}
            className="cursor-pointer disabled:cursor-wait"
            style={{ marginTop: 12, width: '100%', borderRadius: 14, padding: 12, background: C.teal, color: '#fff', fontWeight: 700, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 8 }}
          >
            {status === 'running' ? (
              <>
                <Spinner className="size-4" /> Reserving…
              </>
            ) : (
              <>Book Thu {slot} · $20 deposit</>
            )}
          </button>
        )}
      </div>
    )
  } else if (tab === 'bookings') {
    const list = [
      ...(booked ? [{ w: `Thu 16 Apr · ${booked}`, n: 'Marco Ruiz · plumbing', s: 'Confirmed', c: C.teal }] : []),
      { w: 'Sat 4 Apr · 09:00', n: 'Ana Silva · leak repair', s: 'Completed', c: C.muted },
      { w: '12 Mar · 14:00', n: 'BrightSpark · rewiring', s: 'Completed', c: C.muted },
    ]
    body = (
      <div style={{ padding: '2px 18px' }}>
        <p style={{ fontSize: 21, fontWeight: 700, letterSpacing: '-.02em' }}>Bookings</p>
        <ul style={{ marginTop: 10 }}>
          {list.map((b) => (
            <li key={b.w} style={{ padding: '12px 0', borderBottom: `1px solid ${C.line}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
              <span>
                <b style={{ display: 'block' }}>{b.w}</b>
                <span style={{ fontSize: 11, color: C.muted }}>{b.n}</span>
              </span>
              <span style={{ fontSize: 11, fontWeight: 700, color: b.c }}>{b.s}</span>
            </li>
          ))}
        </ul>
      </div>
    )
  } else {
    body = (
      <div style={{ padding: '2px 18px' }}>
        <p style={{ fontSize: 21, fontWeight: 700, letterSpacing: '-.02em' }}>Account</p>
        <dl style={{ marginTop: 12, borderRadius: 16, background: C.soft }}>
          {[
            ['Name', 'Dana Okoye'],
            ['Home', '22 Willow Lane, Riverside'],
            ['Payment', 'Test card •••• 4242'],
          ].map(([k, v], i) => (
            <div key={k} style={{ padding: '10px 14px', borderTop: i ? `1px solid ${C.line}` : undefined }}>
              <dt style={{ fontSize: 10.5, color: C.muted }}>{k}</dt>
              <dd style={{ fontWeight: 600, marginTop: 2 }}>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    )
  }

  return (
    <div className="m-scr" style={{ background: C.bg, color: C.ink }}>
      <StatusBar />
      {body}
      <TabBar<Tab>
        label="Fixwell sections"
        tabs={[
          { id: 'discover', label: 'Discover', icon: icons.search },
          { id: 'bookings', label: 'Bookings', icon: <><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M4 10h16M9 3v4M15 3v4" /></>, badge: booked ? 1 : 0 },
          { id: 'account', label: 'Account', icon: icons.me },
        ]}
        active={tab}
        onSelect={(t) => status !== 'running' && setTab(t)}
        style={{ background: C.bg, borderTop: `1px solid ${C.line}`, color: C.ink }}
        activeColor={C.teal}
      />
    </div>
  )
}

const BASE: Row[] = [
  { t: '09:01', text: 'BK-3306 · Ana S. · Fri 09:00', pill: 'booked', tone: 'ok' },
  { t: '08:57', text: 'Kofi M. marked on the way', pill: 'dispatch', tone: 'plain' },
  { t: '08:52', text: 'New provider · documents checked', pill: 'review', tone: 'plain' },
  { t: '08:44', text: 'Payout batch · 38 providers', pill: 'paid', tone: 'ok' },
]
/* Half-hour cells 08:00–18:00; every visit is one hour (two cells). */
const HOURS = ['08', '09', '10', '11', '12', '13', '14', '15', '16', '17']
const CELLS = HOURS.flatMap((h) => [`${h}:00`, `${h}:30`])
const at = (t: string) => CELLS.indexOf(t)
const covers = (start: string, i: number) => at(start) >= 0 && i >= at(start) && i < at(start) + 2

export function FixwellConsole({ synced, outcome, detail }: ConsoleProps) {
  const ok = synced && outcome === 'ok'
  const bad = synced && outcome === 'fail'
  const slot = detail?.slot ?? '10:30'
  /* Slots another customer took during this demo (the 10:30 race). */
  const held = (detail?.held ?? '').split(',').filter(Boolean)
  const fresh: Row | undefined = ok
    ? { t: '09:02', text: <><b>BK-3307</b> · Dana O. · Marco R. · Thu {slot}</>, pill: 'booked', tone: 'new' }
    : bad
      ? { t: '09:02', text: <>Conflict · Marco R. Thu {slot} already held</>, pill: 'conflict', tone: 'warn' }
      : undefined
  /* Provider schedule: one-hour visits by start time. Marco's row mirrors the app. */
  const marcoTaken = [...BASE_TAKEN, ...held, ...(bad ? [slot] : [])]
  const rows: { n: string; starts: string[] }[] = [
    { n: 'Marco R.', starts: marcoTaken },
    { n: 'Ana S.', starts: ['09:00', '13:30', '16:00'] },
    { n: 'Kofi M.', starts: ['08:00', '11:00', '14:30'] },
  ]
  const state = (ri: number, i: number) => {
    if (ri === 0 && ok && covers(slot, i)) return 'new'
    if (ri === 0 && bad && covers(slot, i)) return 'conflict'
    return rows[ri].starts.some((st) => covers(st, i)) ? 'booked' : 'free'
  }
  const cellTone = { new: 'st-flash bg-accent', conflict: 'bg-[hsl(0_70%_55%)]', booked: 'bg-[hsl(170_35%_32%)]', free: 'bg-[hsl(24_9%_14%)]' }
  const summary = (ri: number) => {
    const r = rows[ri]
    const list = [...r.starts.filter((st) => !(ri === 0 && bad && st === slot)), ...(ri === 0 && ok ? [slot] : [])].sort()
    return `${r.n}: booked ${list.join(', ')}${ri === 0 && ok ? ` (new booking at ${slot})` : ''}${ri === 0 && bad ? `; conflict at ${slot}` : ''}`
  }

  return (
    <ConsoleFrame title="Fixwell · operations" label="Fixwell marketplace operations (illustrative)">
      <div className="grid grid-cols-3 border-b border-line">
        <Kpi label="Bookings today" value={ok ? '215' : '214'} delta="+1" changed={ok} />
        <Kpi label="Utilisation" value={ok ? '79%' : '78%'} delta="+1 pt" changed={ok} />
        <Kpi label="Slot conflicts" value={bad ? '10' : '9'} delta="+1" changed={bad} tone="warn" />
      </div>
      <div className="grid sm:grid-cols-[1fr_1.2fr]">
        <div className="border-b border-line p-4 sm:border-b-0 sm:border-r">
          <p className="text-[10.5px] text-muted">Thursday · provider schedule</p>
          <div className="mt-3 grid grid-cols-[3.6rem_repeat(20,minmax(0,1fr))] gap-x-px gap-y-1.5 text-[10px]" aria-hidden="true">
            <span />
            {HOURS.map((h) => (
              <span key={h} className="col-span-2 font-mono text-muted">
                {h}
              </span>
            ))}
            {rows.map((r, ri) => (
              <div key={r.n} className="contents">
                <span className="truncate pr-1 text-ink/85">{r.n}</span>
                {CELLS.map((c, i) => {
                  const st = state(ri, i)
                  return <span key={c} data-provider={ri} data-cell={c} data-state={st} className={`h-5 ${i % 2 ? 'rounded-r-[3px]' : 'rounded-l-[3px]'} ${cellTone[st]}`} />
                })}
              </div>
            ))}
          </div>
          <ul className="sr-only">
            {rows.map((r, ri) => (
              <li key={r.n}>{summary(ri)}</li>
            ))}
          </ul>
          <p className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[10px] text-muted">
            <span className="flex items-center gap-1"><i className="size-2 rounded-sm bg-[hsl(170_35%_32%)]" />booked</span>
            <span className="flex items-center gap-1"><i className="size-2 rounded-sm bg-accent" />new</span>
            <span className="flex items-center gap-1"><i className="size-2 rounded-sm bg-[hsl(0_70%_55%)]" />conflict</span>
          </p>
        </div>
        <Feed rows={BASE} fresh={fresh} label="Operations feed" />
      </div>
    </ConsoleFrame>
  )
}

export const fixwell: Omit<Scenario, 'App' | 'Console'> = {
  id: 'booking',
  tab: 'Booking',
  app: 'Fixwell',
  kind: 'Marketplace and booking app',
  hint: 'Open Marco Ruiz, pick a time and book. Then make 10:30 taken and recover.',
  condition: { label: 'Slot 10:30', ok: 'Free', fail: 'Just taken' },
  request: 'POST /v1/bookings',
  running: 'Booking sent. Holding the slot and authorising the test deposit.',
  layers: [
    { id: 'app', name: 'Mobile app', tech: 'Search · calendar · bookings' },
    { id: 'api', name: 'API and auth', tech: 'Customer and provider tokens' },
    { id: 'logic', name: 'Scheduling rules', tech: 'Slot locks · areas · deposits' },
    { id: 'db', name: 'Database', tech: 'Bookings · availability' },
    { id: 'admin', name: 'Operations console', tech: 'Providers · dispatch · payouts' },
    { id: 'notify', name: 'Notifications', tech: 'Confirmations · reminders' },
  ],
  trace: {
    ok: [
      { layer: 'app', text: 'POST /v1/bookings { provider: P-114, day: thu }' },
      { layer: 'api', text: 'Customer token verified' },
      { layer: 'logic', text: 'Slot free · provider covers area · $20 test deposit authorised', tone: 'ok' },
      { layer: 'db', text: 'Booking BK-3307 confirmed · slot locked', tone: 'ok' },
      { layer: 'admin', text: 'Schedule and dispatch board updated' },
      { layer: 'notify', text: 'Provider and customer notified · reminder scheduled' },
    ],
    fail: [
      { layer: 'app', text: 'POST /v1/bookings { provider: P-114, slot: 10:30 }' },
      { layer: 'api', text: 'Customer token verified' },
      { layer: 'logic', text: 'Slot held by another booking 2 s ago · 409 conflict', tone: 'block' },
      { layer: 'db', text: 'No booking created · hold released · alternatives found', tone: 'warn' },
      { layer: 'admin', text: 'Slot conflicts 9 → 10', tone: 'warn' },
      { layer: 'notify', text: 'Customer offered 11:30 and 13:00' },
    ],
  },
  summary: {
    ok: 'Dana has a confirmed visit and Marco’s day updated at once. Operations sees the booking on the schedule with the deposit already authorised.',
    fail: 'Two people tried to book the same slot; only one can win, and nobody was double-booked or charged. Dana is offered the next free time.',
  },
  outcomes: ['No double bookings', 'Live provider schedules', 'Deposits and payouts reconciled'],
}
