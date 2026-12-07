'use client'

import { useState } from 'react'
import { StatusBar } from '../Devices'
import type { AppProps, ConsoleProps, Scenario } from './types'
import { ConsoleFrame, Kpi, Spinner, TabBar, icons } from './ui'

/* Ledgerly: wallet and payments. Deep green, mint accent, tabular numerals,
   exact amounts. All money is integer cents and fictional. */
const C = { bg: '#0b1512', card: '#12201b', ink: '#eaf5f0', muted: '#9db3aa', line: '#1d2f28', mint: '#7ee2b8', bad: '#ffa29a', warn: '#f5c77a' }
type Tab = 'home' | 'pay' | 'insights'

/* Integer cents → "$1,234.56". No floating-point arithmetic on money. */
export const money = (cents: number) => {
  const neg = cents < 0
  const a = Math.abs(cents)
  const d = Math.floor(a / 100)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  return `${neg ? '−' : ''}$${d}.${String(a % 100).padStart(2, '0')}`
}
const num = { fontVariantNumeric: 'tabular-nums' as const, letterSpacing: '-.01em' }

const START = 428640
const AMOUNT = 6000
const TX = [
  { n: 'Fresh Market', c: 'Groceries', a: -4318 },
  { n: 'Salary · Arcline Ltd', c: 'Income', a: 412500 },
  { n: 'City Transit', c: 'Transport', a: -260 },
  { n: 'Sunday Books', c: 'Shopping', a: -1899 },
]
const SPEND = [
  ['Groceries', 38200, '#7ee2b8'],
  ['Transport', 9600, '#5fb4ff'],
  ['Dining', 14250, '#f5c77a'],
  ['Shopping', 11800, '#c3a6ff'],
] as const

function Home({ sent }: { sent: boolean }) {
  const total = SPEND.reduce((s, x) => s + x[1], 0)
  return (
    <div style={{ padding: '2px 16px' }}>
      <p style={{ fontSize: 11, color: C.muted }}>Available balance</p>
      <p style={{ ...num, fontSize: 30, fontWeight: 600, marginTop: 2 }}>{money(sent ? START - AMOUNT : START)}</p>
      <div style={{ marginTop: 10, borderRadius: 16, padding: '12px 14px', background: 'linear-gradient(135deg,#1d4a3a,#0f2a22)', border: `1px solid ${C.line}` }}>
        <p style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11 }}>
          <b>Ledgerly debit</b>
          <span style={{ color: C.muted }}>virtual · test</span>
        </p>
        <p style={{ ...num, marginTop: 16, letterSpacing: '.18em', fontSize: 13 }}>•••• 2048</p>
      </div>
      <p style={{ marginTop: 12, fontSize: 10, letterSpacing: '.14em', color: C.muted, fontWeight: 600 }}>APRIL SPENDING</p>
      <div aria-hidden="true" style={{ display: 'flex', height: 8, borderRadius: 8, overflow: 'hidden', marginTop: 6, gap: 2 }}>
        {SPEND.map(([n, v, c]) => (
          <span key={n} style={{ flex: v, background: c }} />
        ))}
      </div>
      <p style={{ ...num, fontSize: 11, color: C.muted, marginTop: 5 }}>{money(total)} across 4 categories</p>
      <ul style={{ marginTop: 8 }}>
        {(sent ? [{ n: 'Sam Patel', c: 'Transfer · TX-55120', a: -AMOUNT }, ...TX] : TX).slice(0, 4).map((t, i) => (
          <li key={t.n + i} style={{ display: 'flex', justifyContent: 'space-between', padding: '7px 0', borderTop: `1px solid ${C.line}` }}>
            <span>
              <b style={{ display: 'block', fontSize: 12 }}>{t.n}</b>
              <span style={{ fontSize: 10.5, color: C.muted }}>{t.c}</span>
            </span>
            <span style={{ ...num, fontWeight: 600, color: t.a > 0 ? C.mint : C.ink }}>{t.a > 0 ? '+' : ''}{money(t.a)}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Pay({ status, ok, run, retry, goHome }: AppProps & { goHome: () => void }) {
  const [step, setStep] = useState<'form' | 'review'>('form')
  if (status === 'success')
    return (
      <div style={{ padding: '10px 18px', textAlign: 'center' }}>
        <div style={{ width: 58, height: 58, borderRadius: 58, margin: '14px auto 0', background: C.mint, color: C.bg, display: 'grid', placeItems: 'center', fontSize: 26, fontWeight: 700 }}>✓</div>
        <p style={{ ...num, fontSize: 28, fontWeight: 600, marginTop: 12 }}>{money(AMOUNT)}</p>
        <p style={{ color: C.muted, marginTop: 2 }}>sent to Sam Patel</p>
        <dl style={{ marginTop: 16, borderRadius: 14, background: C.card, border: `1px solid ${C.line}`, textAlign: 'left' }}>
          {[
            ['Reference', 'TX-55120'],
            ['Fee', '$0.00'],
            ['New balance', money(START - AMOUNT)],
          ].map(([k, v], i) => (
            <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '9px 13px', borderTop: i ? `1px solid ${C.line}` : undefined }}>
              <dt style={{ color: C.muted }}>{k}</dt>
              <dd style={{ ...num, fontWeight: 600 }}>{v}</dd>
            </div>
          ))}
        </dl>
        <button type="button" onClick={goHome} className="cursor-pointer" style={{ marginTop: 14, width: '100%', borderRadius: 14, padding: 12, border: `1px solid ${C.mint}`, color: C.mint, fontWeight: 700 }}>
          Done
        </button>
      </div>
    )
  if (status === 'error')
    return (
      <div role="alert" style={{ padding: '10px 18px' }}>
        <div style={{ width: 52, height: 52, borderRadius: 18, marginTop: 10, background: '#3a1f1d', color: C.bad, display: 'grid', placeItems: 'center', fontSize: 24, fontWeight: 700 }}>!</div>
        <p style={{ fontSize: 20, fontWeight: 600, marginTop: 12 }}>Transfer held for review</p>
        <p style={{ color: '#d5e2dc', marginTop: 6, lineHeight: 1.5 }}>
          This is your 6th transfer in 10 minutes, above the safety limit of 5. No money has moved and your balance is unchanged.
        </p>
        <div style={{ marginTop: 12, borderRadius: 12, background: C.card, border: `1px solid ${C.line}`, padding: '10px 12px', fontSize: 11.5, color: C.muted }}>
          Case RC-219 · usually reviewed within 15 minutes
        </div>
        <button type="button" onClick={() => { setStep('form'); retry() }} className="cursor-pointer" style={{ marginTop: 14, width: '100%', borderRadius: 14, padding: 12, background: C.mint, color: C.bg, fontWeight: 700 }}>
          Back to payments
        </button>
      </div>
    )
  if (step === 'form')
    return (
      <div style={{ padding: '2px 18px' }}>
        <p style={{ fontSize: 20, fontWeight: 600 }}>Send money</p>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 12, borderRadius: 14, background: C.card, border: `1px solid ${C.line}`, padding: '10px 12px' }}>
          <span style={{ width: 34, height: 34, borderRadius: 34, background: '#24443a', display: 'grid', placeItems: 'center', fontWeight: 700 }}>SP</span>
          <span>
            <b style={{ display: 'block' }}>Sam Patel</b>
            <span style={{ fontSize: 10.5, color: C.muted }}>Saved payee · paid 4 times</span>
          </span>
        </div>
        <p style={{ ...num, fontSize: 44, fontWeight: 600, textAlign: 'center', marginTop: 22 }}>$60.00</p>
        <p style={{ textAlign: 'center', fontSize: 11, color: C.muted }}>Dinner split · arrives instantly · no fee</p>
        <div style={{ display: 'flex', gap: 6, justifyContent: 'center', marginTop: 14 }}>
          {['$20', '$60', '$100'].map((a) => (
            <span key={a} style={{ borderRadius: 99, padding: '5px 12px', fontSize: 11.5, border: `1px solid ${a === '$60' ? C.mint : C.line}`, color: a === '$60' ? C.mint : C.muted }}>
              {a}
            </span>
          ))}
        </div>
        <button type="button" onClick={() => setStep('review')} className="cursor-pointer" style={{ marginTop: 20, width: '100%', borderRadius: 14, padding: 13, background: C.mint, color: C.bg, fontWeight: 700 }}>
          Review transfer
        </button>
      </div>
    )
  return (
    <div style={{ padding: '2px 18px' }}>
      <p style={{ fontSize: 20, fontWeight: 600 }}>Review</p>
      <dl style={{ marginTop: 12, borderRadius: 14, background: C.card, border: `1px solid ${C.line}` }}>
        {[
          ['To', 'Sam Patel'],
          ['Amount', money(AMOUNT)],
          ['Fee', '$0.00'],
          ['From', `Main · ${money(START)}`],
          ['Risk check', ok ? 'Expected to pass' : '5 transfers in 10 min'],
        ].map(([k, v], i) => (
          <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '9px 13px', borderTop: i ? `1px solid ${C.line}` : undefined }}>
            <dt style={{ color: C.muted }}>{k}</dt>
            <dd style={{ ...num, fontWeight: 600, color: k === 'Risk check' && !ok ? C.warn : C.ink }}>{v}</dd>
          </div>
        ))}
      </dl>
      <button
        type="button"
        onClick={() => run()}
        disabled={status === 'running'}
        aria-busy={status === 'running'}
        className="cursor-pointer disabled:cursor-wait"
        style={{ marginTop: 16, width: '100%', borderRadius: 14, padding: 13, background: C.mint, color: C.bg, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, opacity: status === 'running' ? 0.85 : 1 }}
      >
        {status === 'running' ? (
          <>
            <Spinner className="size-4" /> Confirming…
          </>
        ) : (
          <>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M12 11v3M8 8a4 4 0 0 1 8 0v3M6 12a6 6 0 0 0 12 0M9 18a5 5 0 0 0 6 0" />
            </svg>
            Confirm with fingerprint
          </>
        )}
      </button>
      <p style={{ fontSize: 10.5, color: C.muted, textAlign: 'center', marginTop: 8 }}>Biometric step simulated · one tap sends once</p>
    </div>
  )
}

function Insights() {
  const max = Math.max(...SPEND.map((s) => s[1]))
  return (
    <div style={{ padding: '2px 18px' }}>
      <p style={{ fontSize: 20, fontWeight: 600 }}>Insights</p>
      <p style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>April so far · vs March</p>
      <ul style={{ marginTop: 14 }}>
        {SPEND.map(([n, v, c], i) => (
          <li key={n} style={{ marginTop: 12 }}>
            <p style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
              <span>{n}</span>
              <b style={num}>{money(v)}</b>
            </p>
            <div style={{ height: 6, borderRadius: 6, background: C.line, marginTop: 5 }}>
              <div style={{ height: '100%', width: `${(v / max) * 100}%`, borderRadius: 6, background: c }} />
            </div>
            <p style={{ fontSize: 10.5, color: C.muted, marginTop: 3 }}>{['−6% vs March', '+12% vs March', '−18% vs March', '+3% vs March'][i]}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function LedgerlyApp(p: AppProps) {
  const [tab, setTab] = useState<Tab>('home')
  return (
    <div className="m-scr" style={{ background: C.bg, color: C.ink }}>
      <StatusBar dark />
      {tab === 'home' && <Home sent={p.status === 'success'} />}
      {tab === 'pay' && <Pay {...p} goHome={() => setTab('home')} />}
      {tab === 'insights' && <Insights />}
      <TabBar<Tab>
        label="Ledgerly sections"
        tabs={[
          { id: 'home', label: 'Home', icon: icons.home },
          { id: 'pay', label: 'Pay', icon: <path d="M5 12h14M13 6l6 6-6 6" /> },
          { id: 'insights', label: 'Insights', icon: <path d="M5 20V10M12 20V4M19 20v-7" /> },
        ]}
        active={tab}
        onSelect={(t) => p.status !== 'running' && setTab(t)}
        style={{ background: C.bg, borderTop: `1px solid ${C.line}`, color: C.ink }}
        activeColor={C.mint}
        badgeText={C.bg}
      />
    </div>
  )
}

type Entry = { tx: string; acct: string; dr: number; cr: number; fresh?: boolean }
const LEDGER: Entry[] = [
  { tx: 'TX-55119', acct: 'wallet:jlee', dr: 2500, cr: 0 },
  { tx: 'TX-55119', acct: 'wallet:mross', dr: 0, cr: 2500 },
]

export function LedgerlyConsole({ synced, outcome }: ConsoleProps) {
  const ok = synced && outcome === 'ok'
  const bad = synced && outcome === 'fail'
  const entries: Entry[] = ok
    ? [{ tx: 'TX-55120', acct: 'wallet:dokoye', dr: AMOUNT, cr: 0, fresh: true }, { tx: 'TX-55120', acct: 'wallet:spatel', dr: 0, cr: AMOUNT, fresh: true }, ...LEDGER]
    : LEDGER
  const dr = entries.reduce((s, e) => s + e.dr, 0)
  const cr = entries.reduce((s, e) => s + e.cr, 0)
  const vol = 9642000 + (ok ? AMOUNT : 0)
  const cents = (c: number) => (c ? money(c) : '—')
  return (
    <ConsoleFrame title="Ledgerly · ledger and risk" label="Ledgerly ledger and risk console (illustrative)">
      <div className="grid grid-cols-2 border-b border-line sm:grid-cols-3">
        <Kpi label="Transfers today" value={ok ? '1,943' : '1,942'} delta="+1" changed={ok} />
        <Kpi label="Volume today" value={money(vol)} delta="+$60.00" changed={ok} className="max-sm:order-first max-sm:col-span-2 max-sm:border-b max-sm:border-r-0" />
        <Kpi label="Risk exceptions" value={bad ? '13' : '12'} delta="+1" changed={bad} tone="warn" />
      </div>
      <div className="grid sm:grid-cols-[1.25fr_1fr]">
        <div className="border-line sm:border-r">
          <table className="w-full text-[11px]">
            <caption className="sr-only">Double-entry ledger, latest entries</caption>
            <thead>
              <tr className="text-left font-mono text-[9.5px] uppercase tracking-[0.12em] text-muted">
                <th scope="col" className="px-4 py-2 font-normal">Tx</th>
                <th scope="col" className="py-2 font-normal">Account</th>
                <th scope="col" className="py-2 text-right font-normal">Debit</th>
                <th scope="col" className="px-4 py-2 text-right font-normal">Credit</th>
              </tr>
            </thead>
            <tbody className="font-mono tabular-nums">
              {entries.map((e, i) => (
                <tr key={i} className={`border-t border-line ${e.fresh ? 'st-flash bg-accent/[0.08]' : ''}`}>
                  <td className="px-4 py-2 text-ink/85">{e.tx}</td>
                  <td className="py-2 text-ink/90">{e.acct}</td>
                  <td className="py-2 text-right">{cents(e.dr)}</td>
                  <td className="px-4 py-2 text-right">{cents(e.cr)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className={`flex items-center justify-between border-t border-line px-4 py-2.5 font-mono text-[10.5px] ${dr === cr ? 'text-[hsl(145_55%_66%)]' : 'text-[hsl(0_80%_74%)]'}`}>
            <span>Reconciliation · debits = credits</span>
            <span>{dr === cr ? '✓ balanced' : 'mismatch'}</span>
          </p>
        </div>
        <div className="border-t border-line p-4 sm:border-t-0">
          <p className="text-[10.5px] text-muted">Exceptions queue</p>
          <ul className="mt-2 space-y-2 text-[11.5px]">
            {bad && (
              <li className="st-flash rounded-lg border border-[hsl(0_50%_38%)] bg-[hsl(0_60%_50%/0.08)] p-2.5">
                <b>RC-219</b> · velocity rule · {money(AMOUNT)}
                <span className="mt-0.5 block font-mono text-[10px] text-[hsl(0_80%_78%)]">held · awaiting review</span>
              </li>
            )}
            <li className="rounded-lg border border-line p-2.5">
              <b>RC-218</b> · new payee, large amount
              <span className="mt-0.5 block font-mono text-[10px] text-muted">approved by analyst</span>
            </li>
            <li className="rounded-lg border border-line p-2.5">
              <b>RC-217</b> · card used abroad
              <span className="mt-0.5 block font-mono text-[10px] text-muted">customer confirmed</span>
            </li>
          </ul>
        </div>
      </div>
    </ConsoleFrame>
  )
}

export const ledgerly: Omit<Scenario, 'App' | 'Console'> = {
  id: 'fintech',
  tab: 'Fintech',
  app: 'Ledgerly',
  kind: 'Wallet and payments app',
  hint: 'Open Pay, review and confirm the $60 transfer. Then trip the velocity rule.',
  condition: { label: 'Risk check', ok: 'Passes', fail: 'Velocity rule' },
  request: 'POST /v1/transfers',
  running: 'Transfer sent once with an idempotency key. Running risk checks.',
  layers: [
    { id: 'app', name: 'Mobile app', tech: 'Wallet · payments · insights' },
    { id: 'api', name: 'API and auth', tech: 'Device-bound tokens · idempotency' },
    { id: 'logic', name: 'Risk rules', tech: 'Limits · velocity · payee checks' },
    { id: 'db', name: 'Ledger', tech: 'Double entry · integer cents' },
    { id: 'admin', name: 'Ledger console', tech: 'Monitoring · reconciliation · cases' },
    { id: 'notify', name: 'Notifications', tech: 'Receipts · case updates' },
  ],
  trace: {
    ok: [
      { layer: 'app', text: 'POST /v1/transfers { amount_cents: 6000, idempotency_key: 7f3a…c1 }' },
      { layer: 'api', text: 'Device token verified · fingerprint confirmed (simulated)' },
      { layer: 'logic', text: 'Within limits · velocity 1 of 5 per 10 min · known payee', tone: 'ok' },
      { layer: 'db', text: 'TX-55120 · Dr 6000 / Cr 6000 cents · written once', tone: 'ok' },
      { layer: 'admin', text: 'Ledger balanced · volume +$60.00' },
      { layer: 'notify', text: 'Receipts sent to both parties' },
    ],
    fail: [
      { layer: 'app', text: 'POST /v1/transfers { amount_cents: 6000, idempotency_key: 7f3a…c1 }' },
      { layer: 'api', text: 'Device token verified · fingerprint confirmed (simulated)' },
      { layer: 'logic', text: 'Velocity rule: 6th transfer in 10 min · held · 403', tone: 'block' },
      { layer: 'db', text: 'No ledger entries · risk case RC-219 opened', tone: 'warn' },
      { layer: 'admin', text: 'Risk exceptions 12 → 13 · case in review queue', tone: 'warn' },
      { layer: 'notify', text: 'Customer told why and what happens next' },
    ],
  },
  summary: {
    ok: 'Sixty dollars moved exactly once, recorded as a balanced debit and credit. Finance sees the ledger reconcile as the customer sees the receipt.',
    fail: 'The transfer tripped a risk rule, so no money moved and no ledger entry exists. An analyst gets a case with the reason, and the customer is told plainly.',
  },
  outcomes: ['Every cent traceable', 'Risk rules explainable', 'No duplicate transfers'],
}
