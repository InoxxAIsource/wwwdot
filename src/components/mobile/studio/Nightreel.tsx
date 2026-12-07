'use client'

import { useId, useState } from 'react'
import { StatusBar } from '../Devices'
import type { AppProps, ConsoleProps, Scenario } from './types'
import { ConsoleFrame, Feed, Kpi, Spinner, TabBar, icons, type Row } from './ui'

/* Nightreel: cinematic streaming. Near-black, artwork-led, crimson accent. */
const C = { bg: '#07070a', ink: '#f4f1ee', muted: '#a7a1a6', line: '#1d1c22', brand: '#e5484d', brandBtn: '#c22f3c' }
type Tab = 'home' | 'search' | 'downloads' | 'account'

/* Original key art: a fictional series, drawn in SVG. */
function KeyArt({ h = 250, dim = false }: { h?: number; dim?: boolean }) {
  const u = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 250 250" preserveAspectRatio="xMidYMid slice" width="100%" height={h} aria-hidden="true" style={{ display: 'block' }}>
      <defs>
        <linearGradient id={`${u}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0c1830" />
          <stop offset=".6" stopColor="#3a2342" />
          <stop offset="1" stopColor="#7a3340" />
        </linearGradient>
        <linearGradient id={`${u}-fade`} x1="0" y1="0" x2="0" y2="1">
          <stop offset=".45" stopColor="#07070a" stopOpacity="0" />
          <stop offset="1" stopColor="#07070a" />
        </linearGradient>
      </defs>
      <rect width="250" height="250" fill={`url(#${u}-sky)`} />
      <path d="M0 60 C60 40 110 90 170 50 S240 70 250 40" stroke="#5fd3b0" strokeOpacity=".35" strokeWidth="10" fill="none" />
      <path d="M0 80 C70 60 120 110 180 70 S240 90 250 64" stroke="#7aa8ff" strokeOpacity=".25" strokeWidth="7" fill="none" />
      <circle cx="184" cy="92" r="16" fill="#f6e7d2" opacity=".9" />
      <path d="M0 190 L40 140 L70 168 L110 118 L150 170 L190 132 L250 186 V250 H0z" fill="#170f1c" />
      <path d="M0 212 L60 176 L104 204 L160 170 L250 214 V250 H0z" fill="#0b0a10" />
      <rect x="117" y="178" width="3" height="10" fill="#f6c38a" />
      <rect width="250" height="250" fill={`url(#${u}-fade)`} />
      {dim && <rect width="250" height="250" fill="#000" opacity=".35" />}
    </svg>
  )
}

const TILES = [
  { t: 'Saltmarsh', g: 'linear-gradient(160deg,#1f3b3a,#0b1414)', p: 64 },
  { t: 'Glass City', g: 'linear-gradient(160deg,#3b2a55,#120d1c)', p: 22 },
  { t: 'Low Tide', g: 'linear-gradient(160deg,#5a3320,#180c08)', p: 81 },
]

function Home({ play }: { play: () => void }) {
  return (
    <div style={{ marginTop: -44 }}>
      <div style={{ position: 'relative' }}>
        <KeyArt h={316} />
        <div style={{ position: 'absolute', left: 18, right: 18, bottom: 12 }}>
          <p style={{ fontSize: 9.5, letterSpacing: '.2em', color: C.brand, fontWeight: 700 }}>NEW EPISODE</p>
          <p style={{ fontSize: 25, fontWeight: 700, letterSpacing: '.1em', lineHeight: 1, marginTop: 4 }}>NORTHLIGHT</p>
          <p style={{ fontSize: 11, color: '#cfc8cc', marginTop: 6 }}>S1 · E3 “The Crossing” · 48 min · Drama</p>
          <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
            <button type="button" onClick={play} className="cursor-pointer" style={{ flex: 1.3, borderRadius: 10, background: C.ink, color: C.bg, padding: '10px 0', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                {icons.play}
              </svg>
              Play E3
            </button>
            <span style={{ flex: 1, borderRadius: 10, background: 'rgb(255 255 255 / .14)', padding: '10px 0', fontWeight: 600, textAlign: 'center' }}>+ My list</span>
          </div>
        </div>
      </div>
      <p style={{ padding: '14px 18px 8px', fontWeight: 600 }}>Continue watching</p>
      <ul style={{ display: 'flex', gap: 8, padding: '0 18px' }}>
        {TILES.map((x) => (
          <li key={x.t} style={{ flex: 1 }}>
            <div style={{ height: 92, borderRadius: 8, background: x.g, position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'flex-end', padding: 7 }}>
              <span style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: '.06em' }}>{x.t}</span>
              <span style={{ position: 'absolute', left: 0, bottom: 0, height: 3, width: `${x.p}%`, background: C.brand }} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Player({ status, ok, retry }: Pick<AppProps, 'status' | 'ok' | 'retry'>) {
  return (
    <div style={{ position: 'absolute', inset: 0, background: '#000', display: 'flex', flexDirection: 'column' }}>
      <div style={{ position: 'relative', flex: 1, overflow: 'hidden' }}>
        <div className={status === 'success' ? 'st-kenburns' : ''} style={{ position: 'absolute', inset: 0 }}>
          <KeyArt h={538} dim={status !== 'success'} />
        </div>
        <div style={{ position: 'absolute', top: 48, left: 16, right: 16, display: 'flex', justifyContent: 'space-between', fontSize: 11 }}>
          <button type="button" onClick={retry} className="cursor-pointer" style={{ fontWeight: 600 }}>
            ← Close
          </button>
          <span style={{ color: '#d6d0d4' }}>Northlight · S1:E3</span>
        </div>

        {status === 'running' && (
          <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', textAlign: 'center' }}>
            <div>
              <Spinner className="mx-auto size-10" color={C.ink} />
              <p style={{ marginTop: 12, fontWeight: 600 }}>Checking your plan…</p>
              <p style={{ fontSize: 11, color: C.muted, marginTop: 3 }}>Preparing stream · simulated</p>
            </div>
          </div>
        )}

        {status === 'success' && (
          <>
            <p style={{ position: 'absolute', bottom: 92, left: 24, right: 24, textAlign: 'center', fontSize: 13, textShadow: '0 1px 3px #000' }}>“Keep the lights off until we cross.”</p>
            <div style={{ position: 'absolute', left: 16, right: 16, bottom: 34 }}>
              <div style={{ height: 3, borderRadius: 3, background: 'rgb(255 255 255 / .25)', overflow: 'hidden' }}>
                <div className="st-progress" style={{ height: '100%', background: C.brand }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, fontSize: 10.5, color: '#d6d0d4', marginTop: 8 }}>
                <span>Simulated · no video</span>
                <span>HD · 2 of 2 screens</span>
              </div>
            </div>
          </>
        )}

        {status === 'error' && !ok && (
          <div role="alert" style={{ position: 'absolute', left: 10, right: 10, bottom: 10, borderRadius: 22, background: '#141318', border: `1px solid ${C.line}`, padding: '18px 16px' }}>
            <p style={{ fontWeight: 700, fontSize: 16 }}>2 screens are already in use</p>
            <p style={{ fontSize: 11.5, color: C.muted, marginTop: 5, lineHeight: 1.45 }}>Your Standard plan streams on 2 screens at once.</p>
            <ul style={{ marginTop: 12 }}>
              {['Living room TV · Saltmarsh', 'iPad · Glass City'].map((d) => (
                <li key={d} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '7px 0', borderTop: `1px solid ${C.line}`, fontSize: 12 }}>
                  <span style={{ width: 7, height: 7, borderRadius: 7, background: C.brand }} />
                  {d}
                </li>
              ))}
            </ul>
            <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
              <button type="button" onClick={retry} className="cursor-pointer" style={{ flex: 1, borderRadius: 10, background: C.brandBtn, color: '#fff', padding: '10px 0', fontWeight: 700 }}>
                Back to home
              </button>
              <span style={{ flex: 1, borderRadius: 10, border: `1px solid #3a3940`, padding: '10px 0', fontWeight: 600, textAlign: 'center' }}>Upgrade plan</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export function NightreelApp({ status, ok, run, retry }: AppProps) {
  const [tab, setTab] = useState<Tab>('home')
  const playing = status !== 'idle'
  const screens = ok ? '1 of 2' : '2 of 2'
  return (
    <div className="m-scr" style={{ background: C.bg, color: C.ink }}>
      <div style={{ position: 'relative', zIndex: 2 }}>
        <StatusBar dark />
      </div>
      {tab === 'home' && <Home play={run} />}
      {tab === 'search' && (
        <div style={{ padding: '8px 18px' }}>
          <p style={{ fontSize: 22, fontWeight: 700 }}>Search</p>
          <div style={{ marginTop: 12, borderRadius: 10, background: '#16151b', padding: '10px 12px', color: C.muted }}>Titles, people, genres</div>
          <p style={{ marginTop: 18, fontSize: 10, letterSpacing: '.16em', color: C.muted, fontWeight: 700 }}>GENRES</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 8 }}>
            {[
              ['Drama', '#3b1f2b'],
              ['Thriller', '#1d2a3b'],
              ['Documentary', '#23301f'],
              ['Comedy', '#3b321d'],
            ].map(([g, c]) => (
              <span key={g} style={{ borderRadius: 10, background: c, padding: '22px 12px', fontWeight: 700 }}>
                {g}
              </span>
            ))}
          </div>
        </div>
      )}
      {tab === 'downloads' && (
        <div style={{ padding: '8px 18px' }}>
          <p style={{ fontSize: 22, fontWeight: 700 }}>Downloads</p>
          <p style={{ fontSize: 11, color: C.muted, marginTop: 4 }}>Watch offline · 1.2 GB used</p>
          <div style={{ display: 'flex', gap: 12, marginTop: 16, alignItems: 'center' }}>
            <div style={{ width: 96, height: 56, borderRadius: 8, overflow: 'hidden' }}>
              <KeyArt h={56} />
            </div>
            <div>
              <p style={{ fontWeight: 600 }}>Northlight · E1</p>
              <p style={{ fontSize: 11, color: C.muted }}>52 min · expires in 30 days</p>
            </div>
          </div>
        </div>
      )}
      {tab === 'account' && (
        <div style={{ padding: '8px 18px' }}>
          <p style={{ fontSize: 22, fontWeight: 700 }}>Account</p>
          <dl style={{ marginTop: 14, borderRadius: 14, background: '#121117', border: `1px solid ${C.line}` }}>
            {[
              ['Plan', 'Standard · HD · 2 screens'],
              ['Screens in use', screens],
              ['Renews', '2 May · test billing'],
            ].map(([k, v], i) => (
              <div key={k} style={{ padding: '11px 14px', borderTop: i ? `1px solid ${C.line}` : undefined }}>
                <dt style={{ fontSize: 10.5, color: C.muted }}>{k}</dt>
                <dd style={{ fontWeight: 600, marginTop: 2 }}>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
      {playing && <Player status={status} ok={ok} retry={retry} />}
      {!playing && (
        <TabBar<Tab>
          label="Nightreel sections"
          tabs={[
            { id: 'home', label: 'Home', icon: icons.home },
            { id: 'search', label: 'Search', icon: icons.search },
            { id: 'downloads', label: 'Downloads', icon: icons.download },
            { id: 'account', label: 'Account', icon: icons.me },
          ]}
          active={tab}
          onSelect={setTab}
          style={{ background: 'linear-gradient(transparent, #07070a 35%)', color: C.ink }}
          activeColor={C.ink}
        />
      )}
    </div>
  )
}

const BASE: Row[] = [
  { t: '09:01', text: 'Saltmarsh S2:E1 · TV', pill: 'play', tone: 'ok' },
  { t: '08:59', text: 'Download · Northlight E1', pill: 'offline', tone: 'plain' },
  { t: '08:55', text: 'Plan upgrade · Premium', pill: 'billing', tone: 'ok' },
  { t: '08:50', text: 'Glass City E4 · tablet', pill: 'play', tone: 'ok' },
]
const CURVE = [40, 46, 44, 52, 58, 55, 63, 70, 68, 76, 82]

export function NightreelConsole({ synced, outcome }: ConsoleProps) {
  const ok = synced && outcome === 'ok'
  const bad = synced && outcome === 'fail'
  const fresh: Row | undefined = ok
    ? { t: '09:02', text: <>Playback started · <b>Northlight S1:E3</b> · phone</>, pill: 'live', tone: 'new' }
    : bad
      ? { t: '09:02', text: <>Blocked · 2 of 2 screens in use</>, pill: 'limit', tone: 'warn' }
      : undefined
  const pts = [...CURVE, ok ? 88 : 82].map((v, i) => `${i * 12},${70 - v * 0.7}`).join(' ')
  return (
    <ConsoleFrame title="Nightreel · streaming console" label="Nightreel streaming console (illustrative)">
      <div className="grid grid-cols-3 border-b border-line">
        <Kpi label="Live streams" value={ok ? '1,205' : '1,204'} delta="+1" changed={ok} />
        <Kpi label="E3 plays today" value={ok ? '8,913' : '8,912'} delta="+1" changed={ok} />
        <Kpi label="Screen-limit hits" value={bad ? '38' : '37'} delta="+1" changed={bad} tone="warn" />
      </div>
      <div className="grid sm:grid-cols-[1fr_1.2fr]">
        <div className="hidden border-r border-line p-4 sm:block">
          <p className="text-[10.5px] text-muted">Concurrent streams · last hour</p>
          <svg viewBox="0 0 132 72" preserveAspectRatio="none" className="mt-2 block h-24 w-full" aria-hidden="true">
            <polyline points={`0,72 ${pts} 132,72`} fill="hsl(28 100% 55% / .08)" stroke="none" />
            <polyline points={pts} fill="none" stroke="hsl(28 100% 55%)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
          </svg>
          <p className="mt-4 text-[10.5px] text-muted">Top titles today</p>
          <ul className="mt-2 space-y-1.5 text-[11px]">
            {[
              ['Northlight', ok ? 92 : 90],
              ['Saltmarsh', 71],
              ['Glass City', 54],
            ].map(([n, v]) => (
              <li key={n as string} className="grid grid-cols-[4.6rem_1fr] items-center gap-2">
                <span className="text-ink/90">{n}</span>
                <span className="h-1.5 rounded-full bg-[hsl(24_9%_16%)]">
                  <span className="block h-full rounded-full bg-accent/80 transition-[width] duration-500" style={{ width: `${v}%` }} />
                </span>
              </li>
            ))}
          </ul>
        </div>
        <Feed rows={BASE} fresh={fresh} label="Playback events" />
      </div>
    </ConsoleFrame>
  )
}

export const nightreel: Omit<Scenario, 'App' | 'Console'> = {
  id: 'streaming',
  tab: 'Streaming',
  app: 'Nightreel',
  kind: 'OTT and streaming app',
  hint: 'Tap “Play E3”, then switch the screens in use and play again.',
  condition: { label: 'Screens in use', ok: '1 of 2', fail: '2 of 2' },
  request: 'POST /v1/playback/sessions',
  running: 'Play requested. Checking the plan and screen limit.',
  layers: [
    { id: 'app', name: 'Mobile app', tech: 'Player · downloads · profiles' },
    { id: 'api', name: 'API and auth', tech: 'Profile tokens · device registry' },
    { id: 'logic', name: 'Entitlements', tech: 'Plans · screen limits · regions' },
    { id: 'db', name: 'Database', tech: 'Sessions · watch history' },
    { id: 'admin', name: 'Streaming console', tech: 'Live streams · catalogue' },
    { id: 'notify', name: 'Reporting', tech: 'Watch time · completion · upgrades' },
  ],
  trace: {
    ok: [
      { layer: 'app', text: 'POST /v1/playback/sessions { title: northlight-s1e3 }' },
      { layer: 'api', text: 'Profile token verified · plan Standard' },
      { layer: 'logic', text: 'Title in plan · screens 1 of 2 → 2 of 2 · region cleared', tone: 'ok' },
      { layer: 'db', text: 'Playback session PS-90311 stored', tone: 'ok' },
      { layer: 'admin', text: 'Live streams 1,204 → 1,205 · E3 plays +1' },
      { layer: 'notify', text: 'Watch-time events flowing to title reporting' },
    ],
    fail: [
      { layer: 'app', text: 'POST /v1/playback/sessions { title: northlight-s1e3 }' },
      { layer: 'api', text: 'Profile token verified · plan Standard' },
      { layer: 'logic', text: 'Screen limit reached (2 of 2 in use) · 409', tone: 'block' },
      { layer: 'db', text: 'Denied attempt logged · no session created', tone: 'warn' },
      { layer: 'admin', text: 'Screen-limit hits 37 → 38', tone: 'warn' },
      { layer: 'notify', text: 'Counted as an upgrade signal in reporting' },
    ],
  },
  summary: {
    ok: 'Playback started within the plan’s limits. The console counts the stream live, and the episode’s viewing feeds reporting as it happens.',
    fail: 'The plan’s two screens were in use, so playback was refused politely. The blocked attempt is counted, which shows where an upgrade offer makes sense.',
  },
  outcomes: ['Plans and limits enforced on the server', 'Live audience and title performance', 'Upgrade signals from real usage'],
}
