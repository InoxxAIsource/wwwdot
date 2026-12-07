'use client'

import { useState } from 'react'
import { StatusBar } from '../Devices'
import type { AppProps, ConsoleProps, Scenario } from './types'
import { ConsoleFrame, Feed, Kpi, Spinner, TabBar, icons, type Row } from './ui'

/* Fieldline: enterprise workforce. Light, clean, utilitarian. */
const C = { bg: '#f4f2ee', ink: '#17140f', muted: '#655e54', line: '#e6e1d9', brand: '#b84f08', ok: '#1f7a48', bad: '#b4231b' }
const card = { background: '#fff', borderRadius: 16, border: `1px solid ${C.line}` }
const eyebrow = { fontSize: 10, letterSpacing: '.12em', color: C.muted, fontWeight: 600 } as const

type Tab = 'today' | 'visits' | 'me'

function GeoMap({ outside }: { outside?: boolean }) {
  return (
    <svg viewBox="0 0 240 104" style={{ display: 'block', background: '#e9e4da' }} aria-hidden="true">
      <path d="M0 78 C60 58 90 94 150 68 S220 38 240 50" stroke="#fff" strokeWidth="9" fill="none" />
      <path d="M40 0 L70 104" stroke="#fff" strokeWidth="5" fill="none" />
      <circle cx="130" cy="54" r="32" fill="rgb(184 79 8 / .1)" stroke={C.brand} strokeDasharray="3 3" />
      {outside ? (
        <>
          <path d="M130 54 L212 22" stroke={C.bad} strokeDasharray="2 3" />
          <circle cx="212" cy="22" r="6" fill={C.bad} stroke="#fff" strokeWidth="2" />
        </>
      ) : (
        <circle cx="130" cy="54" r="6" fill={C.brand} stroke="#fff" strokeWidth="2" />
      )}
    </svg>
  )
}

function Today({ status, ok, run, retry }: AppProps) {
  if (status === 'running')
    return (
      <div style={{ padding: '18px 18px', textAlign: 'center' }}>
        <p style={{ fontSize: 19, fontWeight: 600, letterSpacing: '-.02em' }}>Verifying</p>
        <p style={{ color: C.muted, fontSize: 11, marginTop: 3 }}>Face and location · Site 14</p>
        <div style={{ position: 'relative', width: 168, height: 168, margin: '26px auto 0' }}>
          <svg viewBox="0 0 168 168" width="168" height="168" aria-hidden="true">
            <circle cx="84" cy="84" r="78" fill="#fff" stroke={C.line} strokeWidth="2" />
            <circle cx="84" cy="70" r="22" fill="none" stroke="#c9c1b4" strokeWidth="2" />
            <path d="M44 128a40 40 0 0 1 80 0" fill="none" stroke="#c9c1b4" strokeWidth="2" />
          </svg>
          <svg viewBox="0 0 168 168" width="168" height="168" className="st-spin" style={{ position: 'absolute', inset: 0 }} aria-hidden="true">
            <path d="M84 6a78 78 0 0 1 78 78" stroke={C.brand} strokeWidth="4" strokeLinecap="round" fill="none" />
          </svg>
        </div>
        <p style={{ marginTop: 22, fontSize: 11.5, color: C.muted }}>On-device match · simulated</p>
        <div style={{ ...card, margin: '18px 0 0', padding: '10px 12px', display: 'flex', alignItems: 'center', gap: 8, textAlign: 'left' }}>
          <Spinner className="size-4" color={C.brand} />
          <span>Sending check-in…</span>
        </div>
      </div>
    )

  if (status === 'success')
    return (
      <div style={{ padding: '6px 18px' }}>
        <p style={{ fontSize: 20, fontWeight: 600, letterSpacing: '-.02em' }}>Checked in</p>
        <p style={{ color: C.muted, fontSize: 11, marginTop: 2 }}>Site 14 · Sector B · 09:02</p>
        <div style={{ marginTop: 14, borderRadius: 18, background: '#eaf5ee', border: '1px solid #cfe7d8', padding: 16, textAlign: 'center' }}>
          <div style={{ width: 50, height: 50, borderRadius: '50%', background: C.ok, color: '#fff', display: 'grid', placeItems: 'center', margin: '0 auto', fontSize: 22 }}>✓</div>
          <p style={{ fontWeight: 600, marginTop: 9 }}>Face verified · inside site</p>
          <p style={{ color: '#3f6a51', fontSize: 11, marginTop: 3 }}>Synced to operations · 140 ms</p>
        </div>
        <p style={{ ...eyebrow, marginTop: 16 }}>NEXT VISIT</p>
        <div style={{ ...card, marginTop: 8, padding: '12px 14px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <b>Collection · K. Iyer</b>
            <span style={{ color: C.brand, fontWeight: 600 }}>09:40</span>
          </div>
          <p style={{ color: C.muted, fontSize: 11, marginTop: 3 }}>2.1 km · route ready</p>
        </div>
        <div style={{ ...card, marginTop: 8, padding: '10px 14px', display: 'flex', justifyContent: 'space-between' }}>
          <span>Shift timer</span>
          <span style={{ fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>00:00:12</span>
        </div>
      </div>
    )

  if (status === 'error')
    return (
      <div style={{ padding: '6px 18px' }}>
        <p style={{ fontSize: 20, fontWeight: 600, letterSpacing: '-.02em' }}>Not checked in</p>
        <p style={{ color: C.muted, fontSize: 11, marginTop: 2 }}>Site 14 · Sector B</p>
        <div style={{ ...card, marginTop: 14, overflow: 'hidden' }}>
          <GeoMap outside />
          <div style={{ padding: '12px 14px', background: '#fdf1ef' }}>
            <p style={{ fontWeight: 600, color: C.bad }}>You are 380 m from Site 14</p>
            <p style={{ color: '#6d3a35', fontSize: 11, marginTop: 3, lineHeight: 1.45 }}>Check-in works within 100 m. Your supervisor has been told, so nothing is lost.</p>
          </div>
        </div>
        <button type="button" onClick={retry} style={{ marginTop: 12, width: '100%', borderRadius: 14, background: C.ink, color: '#fff', padding: 13, fontWeight: 600 }} className="cursor-pointer">
          Try again
        </button>
        <p style={{ marginTop: 10, fontSize: 11, color: C.muted, textAlign: 'center' }}>Exception E-311 · awaiting review</p>
      </div>
    )

  return (
    <div style={{ padding: '6px 18px' }}>
      <p style={{ fontSize: 11, color: C.muted }}>Tuesday, 14 April</p>
      <p style={{ fontSize: 20, fontWeight: 600, letterSpacing: '-.02em', marginTop: 2 }}>Good morning, Aisha</p>
      <div style={{ ...card, marginTop: 12, overflow: 'hidden' }}>
        <GeoMap outside={!ok} />
        <div style={{ padding: '10px 14px' }}>
          <p style={{ fontWeight: 600 }}>Site 14 · Sector B</p>
          <p style={{ color: C.muted, fontSize: 11, marginTop: 2 }}>{ok ? 'Inside site · 38 m from centre' : '380 m from site'}</p>
        </div>
      </div>
      <button
        type="button"
        onClick={run}
        className="cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2"
        style={{ marginTop: 12, width: '100%', borderRadius: 14, background: C.ink, color: '#fff', padding: 13, display: 'flex', alignItems: 'center', gap: 12, textAlign: 'left', outlineColor: C.brand }}
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#f3a061" strokeWidth="1.6" aria-hidden="true">
          <path d="M7 3H5a2 2 0 0 0-2 2v2M17 3h2a2 2 0 0 1 2 2v2M7 21H5a2 2 0 0 1-2-2v-2M17 21h2a2 2 0 0 0 2-2v-2M9 10h.01M15 10h.01M9.5 15a3.5 3.5 0 0 0 5 0" />
        </svg>
        <span>
          <span style={{ display: 'block', fontWeight: 600 }}>Check in with face</span>
          <span style={{ display: 'block', fontSize: 10.5, opacity: 0.75 }}>Shift starts 09:00</span>
        </span>
      </button>
      <p style={{ ...eyebrow, marginTop: 14 }}>TODAY · 3 VISITS</p>
      <div style={{ ...card, marginTop: 8, padding: '10px 12px', display: 'flex', justifyContent: 'space-between' }}>
        <span>Collection · R. Mehta</span>
        <span style={{ color: C.ok, fontWeight: 600 }}>Done</span>
      </div>
    </div>
  )
}

function Visits({ checkedIn }: { checkedIn: boolean }) {
  const visits = [
    { who: 'R. Mehta', what: 'Collection', at: '08:30', s: 'Done', c: C.ok },
    { who: 'K. Iyer', what: 'Collection', at: '09:40', s: checkedIn ? 'Ready' : 'Next', c: C.brand },
    { who: 'Lakeside Traders', what: 'Audit', at: '11:15', s: 'Later', c: C.muted },
  ]
  return (
    <div style={{ padding: '6px 18px' }}>
      <p style={{ fontSize: 20, fontWeight: 600, letterSpacing: '-.02em' }}>Visits</p>
      <p style={{ color: C.muted, fontSize: 11, marginTop: 2 }}>Route · 3 stops · 7.4 km</p>
      <svg viewBox="0 0 230 70" style={{ display: 'block', marginTop: 12, width: '100%' }} aria-hidden="true">
        <path d="M14 52 C60 8 120 70 170 26 S215 40 218 18" stroke={C.brand} strokeWidth="2.5" fill="none" strokeDasharray="5 4" />
        {[
          [14, 52, C.ok],
          [118, 44, C.brand],
          [218, 18, '#a39b8f'],
        ].map(([x, y, c], i) => (
          <circle key={i} cx={x as number} cy={y as number} r="6" fill={c as string} stroke="#fff" strokeWidth="2" />
        ))}
      </svg>
      <ol style={{ marginTop: 8 }}>
        {visits.map((v) => (
          <li key={v.who} style={{ ...card, marginTop: 8, padding: '11px 13px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span>
              <b style={{ display: 'block' }}>{v.who}</b>
              <span style={{ fontSize: 11, color: C.muted }}>
                {v.what} · {v.at}
              </span>
            </span>
            <span style={{ fontWeight: 600, color: v.c, fontSize: 11.5 }}>{v.s}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}

function Me({ status }: { status: AppProps['status'] }) {
  const rows: [string, string][] = [
    ['Role', 'Field agent · North zone'],
    ['Device', 'Company Android · managed'],
    ['Attendance today', status === 'success' ? '09:02 · verified' : status === 'error' ? 'Exception pending' : 'Not yet'],
    ['Offline queue', '0 pending'],
  ]
  return (
    <div style={{ padding: '6px 18px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 4 }}>
        <span style={{ width: 46, height: 46, borderRadius: '50%', background: '#e3d7c6', display: 'grid', placeItems: 'center', fontWeight: 600 }}>AK</span>
        <span>
          <b style={{ display: 'block', fontSize: 16 }}>Aisha Khan</b>
          <span style={{ fontSize: 11, color: C.muted }}>Employee 20417</span>
        </span>
      </div>
      <dl style={{ ...card, marginTop: 16 }}>
        {rows.map(([k, v], i) => (
          <div key={k} style={{ padding: '11px 14px', borderTop: i ? `1px solid ${C.line}` : undefined }}>
            <dt style={{ fontSize: 10.5, color: C.muted }}>{k}</dt>
            <dd style={{ fontWeight: 600, marginTop: 2 }}>{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

export function FieldlineApp(p: AppProps) {
  const [tab, setTab] = useState<Tab>('today')
  return (
    <div className="m-scr" style={{ background: C.bg, color: C.ink }}>
      <StatusBar />
      {tab === 'today' && <Today {...p} />}
      {tab === 'visits' && <Visits checkedIn={p.status === 'success'} />}
      {tab === 'me' && <Me status={p.status} />}
      <TabBar<Tab>
        label="Fieldline sections"
        tabs={[
          { id: 'today', label: 'Today', icon: icons.home },
          { id: 'visits', label: 'Visits', icon: icons.list },
          { id: 'me', label: 'Me', icon: icons.me },
        ]}
        active={tab}
        onSelect={setTab}
        style={{ background: '#fff', borderTop: `1px solid ${C.line}`, color: C.ink }}
        activeColor={C.brand}
      />
    </div>
  )
}

const BASE: Row[] = [
  { t: '08:58', text: 'R. Mehta · visit closed', pill: 'done', tone: 'ok' },
  { t: '08:51', text: 'Device synced 3 offline records', pill: 'sync', tone: 'plain' },
  { t: '08:44', text: 'Outside geofence · Site 9', pill: 'review', tone: 'warn' },
  { t: '08:30', text: 'Route plan published', pill: 'push', tone: 'plain' },
]

export function FieldlineConsole({ synced, outcome }: ConsoleProps) {
  const ok = synced && outcome === 'ok'
  const bad = synced && outcome === 'fail'
  const fresh: Row | undefined = ok
    ? { t: '09:02', text: <><b>Aisha K.</b> checked in · Site 14</>, pill: 'now', tone: 'new' }
    : bad
      ? { t: '09:02', text: <><b>Aisha K.</b> 380 m from Site 14</>, pill: 'review', tone: 'warn' }
      : undefined
  return (
    <ConsoleFrame title="Fieldline · operations" label="Fieldline operations dashboard (illustrative)">
      <div className="grid grid-cols-3 border-b border-line">
        <Kpi label="On shift" value={ok ? '127' : '126'} delta="+1" changed={ok} />
        <Kpi label="Visits done" value="318" />
        <Kpi label="Exceptions" value={bad ? '3' : '2'} delta="+1" changed={bad} tone="warn" />
      </div>
      <div className="grid sm:grid-cols-[1fr_1.2fr]">
        <svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" className="hidden h-full w-full border-r border-line sm:block" aria-hidden="true">
          <defs>
            <pattern id="fl-grid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M24 0H0V24" fill="none" stroke="hsl(24 9% 13%)" />
            </pattern>
          </defs>
          <rect width="300" height="200" fill="url(#fl-grid)" />
          <path d="M0 150 C70 120 110 170 180 130 S270 90 300 100" stroke="hsl(24 9% 22%)" strokeWidth="10" fill="none" />
          <path d="M40 0 C60 80 30 120 70 200" stroke="hsl(24 9% 18%)" strokeWidth="7" fill="none" />
          <circle cx="170" cy="88" r="42" fill="hsl(28 100% 55% / .07)" stroke="hsl(28 100% 55% / .55)" strokeDasharray="4 4" />
          <text x="186" y="52" fill="hsl(32 24% 80%)" fontSize="9" fontFamily="JetBrains Mono, monospace">SITE 14</text>
          <circle cx="96" cy="56" r="4" fill="hsl(145 60% 55%)" />
          <circle cx="240" cy="160" r="4" fill="hsl(145 60% 55%)" />
          <circle cx="150" cy="104" r="4" fill="hsl(145 60% 55%)" />
          {ok && (
            <>
              <circle cx="178" cy="92" r="12" fill="hsl(28 100% 55% / .25)" className="st-ping" />
              <circle cx="178" cy="92" r="5" fill="hsl(28 100% 55%)" />
            </>
          )}
          {bad && (
            <>
              <path d="M170 88 L272 30" stroke="hsl(0 70% 62%)" strokeDasharray="3 4" />
              <circle cx="272" cy="30" r="5" fill="hsl(0 70% 62%)" />
            </>
          )}
        </svg>
        <Feed rows={BASE} fresh={fresh} label="Activity feed" />
      </div>
    </ConsoleFrame>
  )
}

export const fieldline: Omit<Scenario, 'App' | 'Console'> = {
  id: 'workforce',
  tab: 'Workforce',
  app: 'Fieldline',
  kind: 'Enterprise workforce app',
  hint: 'Tap “Check in with face”, then switch the location and try again.',
  condition: { label: 'Employee location', ok: 'At Site 14', fail: '380 m away' },
  request: 'POST /v1/attendance',
  running: 'Check-in sent. Verifying face and location.',
  layers: [
    { id: 'app', name: 'Mobile app', tech: 'React Native · camera · offline queue' },
    { id: 'api', name: 'API and auth', tech: 'REST · tokens · roles' },
    { id: 'logic', name: 'Business rules', tech: 'Geofence · shift windows' },
    { id: 'db', name: 'Database', tech: 'PostgreSQL · attendance · audit' },
    { id: 'admin', name: 'Admin dashboard', tech: 'Live map · exceptions' },
    { id: 'notify', name: 'Notifications', tech: 'Supervisor alerts · payroll export' },
  ],
  trace: {
    ok: [
      { layer: 'app', text: 'POST /v1/attendance { site: 14, method: face }' },
      { layer: 'api', text: 'Token verified · role field_agent' },
      { layer: 'logic', text: 'Inside geofence (38 m of 100 m) · shift window open', tone: 'ok' },
      { layer: 'db', text: 'Attendance A-20417 written · 201 Created · 140 ms', tone: 'ok' },
      { layer: 'admin', text: 'On shift 126 → 127 · live map updated' },
      { layer: 'notify', text: 'Supervisor feed updated · hours queued for payroll' },
    ],
    fail: [
      { layer: 'app', text: 'POST /v1/attendance { site: 14, method: face }' },
      { layer: 'api', text: 'Token verified · role field_agent' },
      { layer: 'logic', text: '380 m from site (limit 100 m) · 422 rejected', tone: 'block' },
      { layer: 'db', text: 'Exception E-311 logged · no attendance written', tone: 'warn' },
      { layer: 'admin', text: 'Exceptions 2 → 3 · flagged for review', tone: 'warn' },
      { layer: 'notify', text: 'Supervisor alerted · employee shown next steps' },
    ],
  },
  summary: {
    ok: 'Aisha is on record as on shift at Site 14. Her supervisor sees it on the live map, and the hours flow into payroll without a spreadsheet.',
    fail: 'No attendance was recorded because Aisha was outside the site. The exception waits for a supervisor, so nothing is approved silently.',
  },
  outcomes: ['Attendance verified at the point of work', 'Field activity visible as it happens', 'Payroll-ready records'],
}
