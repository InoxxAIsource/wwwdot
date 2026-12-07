'use client'

import { useState } from 'react'
import { StatusBar } from '../Devices'
import type { AppProps, ConsoleProps, Scenario } from './types'
import { ConsoleFrame, Feed, Kpi, Spinner, TabBar, icons, type Row } from './ui'

/* Maison Rue: premium editorial commerce. Warm paper, serif display, ink buttons. */
const C = { bg: '#efe9e0', ink: '#1d1a16', muted: '#625849', line: '#dcd2c4', bad: '#a3271d', ok: '#2c6a45' }
const serif = 'm-serif'
type Tab = 'shop' | 'bag' | 'orders'
type View = 'product' | 'checkout'

const btn = (dark = true) =>
  ({
    width: '100%',
    borderRadius: 99,
    padding: 13,
    fontWeight: 600,
    textAlign: 'center',
    background: dark ? C.ink : 'transparent',
    color: dark ? C.bg : C.ink,
    border: dark ? 'none' : `1px solid ${C.ink}`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  }) as const

function Tote({ size = 150 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 150 150" aria-hidden="true">
      <path d="M45 58c0-22 13-34 30-34s30 12 30 34" stroke="#3b2e22" strokeWidth="5" fill="none" />
      <path d="M28 58h94l-8 74H36z" fill="#7a4b2a" />
      <path d="M28 58h94l-2 14H30z" fill="#6a3f22" />
      <circle cx="75" cy="92" r="5" fill="#d8b06a" />
    </svg>
  )
}

function Header({ title, back }: { title: string; back?: () => void }) {
  return (
    <div style={{ padding: '2px 18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 28 }}>
      {back ? (
        <button type="button" onClick={back} aria-label="Back" className="cursor-pointer" style={{ padding: 4, margin: -4 }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </button>
      ) : (
        <span style={{ width: 18 }} />
      )}
      <span className={serif} style={{ fontSize: 19, letterSpacing: '.02em' }}>
        {title}
      </span>
      <span style={{ width: 18 }} />
    </div>
  )
}

export function MaisonRueApp({ status, ok, run, retry }: AppProps) {
  const [tab, setTab] = useState<Tab>('shop')
  const [view, setView] = useState<View>('product')
  const [inBag, setInBag] = useState(false)
  const [colour, setColour] = useState('Cognac')
  const ordered = status === 'success'

  let body
  if (tab === 'shop' && view === 'product') {
    body = (
      <>
        <Header title="Maison Rue" />
        <div style={{ margin: '10px 14px 0', height: 206, borderRadius: 22, background: 'radial-gradient(120% 80% at 50% 30%,#f6f1e9,#ddd2c2)', display: 'grid', placeItems: 'center' }}>
          <Tote size={136} />
        </div>
        <div style={{ padding: '12px 18px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <p className={serif} style={{ fontSize: 23, lineHeight: 1 }}>
              The Atelier Tote
            </p>
            <p style={{ fontWeight: 600, fontSize: 15 }}>$240</p>
          </div>
          <p style={{ color: C.muted, fontSize: 11, marginTop: 4 }}>Vegetable-tanned leather · {ordered ? '10' : '11'} left</p>
          <div role="group" aria-label="Colour" style={{ display: 'flex', gap: 6, marginTop: 10 }}>
            {['Cognac', 'Noir', 'Sand'].map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={colour === c}
                onClick={() => setColour(c)}
                className="cursor-pointer"
                style={{ border: `1px solid ${colour === c ? C.ink : '#c9bead'}`, borderRadius: 99, padding: '5px 11px', fontSize: 10.5, color: colour === c ? C.ink : C.muted }}
              >
                {c}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="cursor-pointer"
            style={{ ...btn(), marginTop: 12 }}
            onClick={() => (inBag ? setTab('bag') : setInBag(true))}
          >
            {inBag ? 'View bag' : 'Add to bag'}
          </button>
          {inBag && (
            <p role="status" style={{ fontSize: 11, color: C.ok, textAlign: 'center', marginTop: 7 }}>
              Added to your bag
            </p>
          )}
        </div>
      </>
    )
  } else if (tab === 'shop' && view === 'checkout') {
    const card = ok ? '4242' : '0002'
    body =
      status === 'success' ? (
        <div style={{ padding: '4px 20px' }}>
          <p className={serif} style={{ fontSize: 34, lineHeight: 1.05, marginTop: 14 }}>
            Merci, Léa.
          </p>
          <p style={{ color: C.muted, marginTop: 8 }}>Order MR-48213 is confirmed. A receipt is on its way.</p>
          <ol style={{ marginTop: 22, borderLeft: `1px solid ${C.line}`, paddingLeft: 16 }}>
            {[
              ['Confirmed', '09:02', true],
              ['Packed in atelier', 'Today', false],
              ['With courier', 'Tomorrow', false],
              ['Delivered', 'Thu 16 Apr', false],
            ].map(([s, w, done]) => (
              <li key={s as string} style={{ position: 'relative', padding: '0 0 16px' }}>
                <span style={{ position: 'absolute', left: -21, top: 3, width: 9, height: 9, borderRadius: 9, background: done ? C.ok : C.bg, border: `1.5px solid ${done ? C.ok : '#b3a794'}` }} />
                <b style={{ fontWeight: done ? 600 : 500 }}>{s}</b>
                <span style={{ color: C.muted, fontSize: 11, marginLeft: 6 }}>{w}</span>
              </li>
            ))}
          </ol>
          <button type="button" className="cursor-pointer" style={btn(false)} onClick={() => setTab('orders')}>
            View order
          </button>
        </div>
      ) : (
        <>
          <Header title="Checkout" back={status === 'running' ? undefined : () => { setView('product'); setTab('bag') }} />
          <div style={{ padding: '10px 18px' }}>
            <p style={{ fontSize: 10, letterSpacing: '.14em', color: C.muted, fontWeight: 600 }}>DELIVER TO</p>
            <p style={{ marginTop: 5 }}>Léa Martin · 14 Rue des Tanneurs</p>
            <div style={{ height: 1, background: C.line, margin: '14px 0' }} />
            <p style={{ fontSize: 10, letterSpacing: '.14em', color: C.muted, fontWeight: 600 }}>PAY WITH</p>
            <p style={{ marginTop: 5, display: 'flex', justifyContent: 'space-between' }}>
              <span>Test card •••• {card}</span>
              <span style={{ color: C.muted, fontSize: 11 }}>test mode</span>
            </p>
            <div style={{ height: 1, background: C.line, margin: '14px 0' }} />
            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <div style={{ width: 54, height: 54, borderRadius: 12, background: '#e2d8ca', display: 'grid', placeItems: 'center' }}>
                <Tote size={44} />
              </div>
              <div style={{ flex: 1 }}>
                <p className={serif} style={{ fontSize: 16 }}>
                  The Atelier Tote
                </p>
                <p style={{ fontSize: 11, color: C.muted }}>{colour} · qty 1</p>
              </div>
              <b>$240</b>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 14, fontSize: 11.5, color: C.muted }}>
              <span>Delivery</span>
              <span>Complimentary</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6, fontWeight: 600, fontSize: 15 }}>
              <span>Total</span>
              <span>$240.00</span>
            </div>
            {status === 'error' && (
              <div role="alert" style={{ marginTop: 12, borderRadius: 12, background: '#f7e3df', border: '1px solid #e7bfb7', padding: '10px 12px', color: C.bad, fontSize: 11.5, lineHeight: 1.45 }}>
                Card declined by the test gateway. No charge was made and your bag is saved.
              </div>
            )}
            <button
              type="button"
              className="cursor-pointer disabled:cursor-wait"
              disabled={status === 'running'}
              onClick={status === 'error' ? retry : run}
              style={{ ...btn(), marginTop: status === 'error' ? 10 : 16 }}
            >
              {status === 'running' ? (
                <>
                  <Spinner className="size-4" /> Processing…
                </>
              ) : status === 'error' ? (
                'Try again'
              ) : (
                'Pay $240.00'
              )}
            </button>
          </div>
        </>
      )
  } else if (tab === 'bag') {
    body = (
      <>
        <Header title="Your bag" />
        {inBag && !ordered ? (
          <div style={{ padding: '14px 18px' }}>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center', paddingBottom: 14, borderBottom: `1px solid ${C.line}` }}>
              <div style={{ width: 72, height: 72, borderRadius: 14, background: '#e2d8ca', display: 'grid', placeItems: 'center' }}>
                <Tote size={60} />
              </div>
              <div style={{ flex: 1 }}>
                <p className={serif} style={{ fontSize: 18 }}>
                  The Atelier Tote
                </p>
                <p style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>{colour} · qty 1</p>
              </div>
              <b>$240</b>
            </div>
            <p style={{ fontSize: 11.5, color: C.muted, marginTop: 12, lineHeight: 1.5 }}>Complimentary delivery and returns within 30 days.</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 14, fontWeight: 600, fontSize: 15 }}>
              <span>Subtotal</span>
              <span>$240.00</span>
            </div>
            <button
              type="button"
              className="cursor-pointer"
              style={{ ...btn(), marginTop: 16 }}
              onClick={() => {
                setTab('shop')
                setView('checkout')
              }}
            >
              Checkout
            </button>
          </div>
        ) : (
          <div style={{ padding: '60px 24px', textAlign: 'center' }}>
            <p className={serif} style={{ fontSize: 22 }}>
              {ordered ? 'Your order is on its way.' : 'Your bag is empty.'}
            </p>
            <button type="button" className="cursor-pointer" style={{ ...btn(false), marginTop: 18 }} onClick={() => { setTab('shop'); setView('product') }}>
              Continue shopping
            </button>
          </div>
        )}
      </>
    )
  } else {
    const orders = [
      ...(ordered ? [{ id: 'MR-48213', what: 'The Atelier Tote', s: 'Confirmed', c: C.ok }] : []),
      { id: 'MR-47702', what: 'Linen Day Scarf', s: 'Delivered', c: C.muted },
      { id: 'MR-46118', what: 'Card Case · Noir', s: 'Delivered', c: C.muted },
    ]
    body = (
      <>
        <Header title="Orders" />
        <ul style={{ padding: '10px 18px' }}>
          {orders.map((o) => (
            <li key={o.id} style={{ padding: '13px 0', borderBottom: `1px solid ${C.line}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span>
                <span className={serif} style={{ display: 'block', fontSize: 16 }}>
                  {o.what}
                </span>
                <span style={{ fontSize: 11, color: C.muted }}>{o.id}</span>
              </span>
              <span style={{ fontSize: 11.5, fontWeight: 600, color: o.c }}>{o.s}</span>
            </li>
          ))}
        </ul>
      </>
    )
  }

  return (
    <div className="m-scr" style={{ background: C.bg, color: C.ink }}>
      <StatusBar />
      {body}
      <TabBar<Tab>
        label="Maison Rue sections"
        tabs={[
          { id: 'shop', label: 'Shop', icon: icons.shop },
          { id: 'bag', label: 'Bag', icon: icons.bag, badge: inBag && !ordered ? 1 : 0 },
          { id: 'orders', label: 'Orders', icon: icons.box },
        ]}
        active={tab}
        onSelect={(t) => {
          if (status === 'running') return
          setTab(t)
          if (t === 'shop' && status !== 'success' && status !== 'error') setView('product')
        }}
        style={{ background: C.bg, borderTop: `1px solid ${C.line}`, color: C.ink }}
        activeColor={C.ink}
      />
    </div>
  )
}

const BASE: Row[] = [
  { t: '09:01', text: 'MR-48207 · J. Okafor · $96', pill: 'paid', tone: 'ok' },
  { t: '08:57', text: 'MR-48201 · S. Duval · $410', pill: 'packed', tone: 'plain' },
  { t: '08:49', text: 'Refund · MR-47990 · $58', pill: 'done', tone: 'plain' },
  { t: '08:40', text: 'Back-in-stock push · 1.2k', pill: 'push', tone: 'plain' },
]
const BARS = [32, 44, 38, 52, 47, 61, 55, 70, 64, 78, 72]

export function MaisonRueConsole({ synced, outcome }: ConsoleProps) {
  const ok = synced && outcome === 'ok'
  const bad = synced && outcome === 'fail'
  const fresh: Row | undefined = ok
    ? { t: '09:02', text: <><b>MR-48213</b> · Léa M. · $240</>, pill: 'paid', tone: 'new' }
    : bad
      ? { t: '09:02', text: <>Payment declined · Léa M. · $240</>, pill: 'failed', tone: 'warn' }
      : undefined
  const stock = ok ? 10 : 11
  return (
    <ConsoleFrame title="Maison Rue · commerce admin" label="Maison Rue commerce admin (illustrative)">
      <div className="grid grid-cols-3 border-b border-line">
        <Kpi label="Orders today" value={ok ? '87' : '86'} delta="+1" changed={ok} />
        <Kpi label="Revenue today" value={ok ? '$18,660' : '$18,420'} delta="+$240" changed={ok} />
        <Kpi label="Failed payments" value={bad ? '4' : '3'} delta="+1" changed={bad} tone="warn" />
      </div>
      <div className="grid sm:grid-cols-[1fr_1.2fr]">
        <div className="hidden border-r border-line p-4 sm:block">
          <p className="text-[10.5px] text-muted">Revenue by hour</p>
          <svg viewBox="0 0 132 60" preserveAspectRatio="none" className="mt-2 block h-24 w-full" aria-hidden="true">
            {[...BARS, ok ? 90 : 18].map((h, i) => (
              <rect key={i} x={i * 11} y={60 - h * 0.62} width="7" height={h * 0.62} rx="1.5" fill={i === BARS.length ? 'hsl(28 100% 55%)' : 'hsl(24 9% 24%)'} />
            ))}
          </svg>
          <div className={`mt-4 rounded-lg border border-line p-3 ${ok ? 'st-flash' : ''}`}>
            <p className="flex justify-between text-[11px]">
              <span className="text-ink/90">Atelier Tote · Cognac</span>
              <b>{stock} in stock</b>
            </p>
            <div className="mt-2 h-1.5 rounded-full bg-[hsl(24_9%_16%)]">
              <div className="h-full rounded-full bg-accent transition-[width] duration-500" style={{ width: `${(stock / 24) * 100}%` }} />
            </div>
            <p className="mt-1.5 font-mono text-[9.5px] text-muted">{ok ? 'reserved 1 · shipped from atelier' : bad ? 'reservation released' : 'reorder at 6'}</p>
          </div>
        </div>
        <Feed rows={BASE} fresh={fresh} label="Order feed" />
      </div>
    </ConsoleFrame>
  )
}

export const maisonRue: Omit<Scenario, 'App' | 'Console'> = {
  id: 'commerce',
  tab: 'E-commerce',
  app: 'Maison Rue',
  kind: 'Premium e-commerce app',
  hint: 'Add the tote to your bag, open the bag and check out.',
  condition: { label: 'Test card', ok: '4242 accepted', fail: '0002 declined' },
  request: 'POST /v1/orders',
  running: 'Order sent. Checking stock and authorising the test payment.',
  layers: [
    { id: 'app', name: 'Mobile app', tech: 'Cross-platform · catalogue · bag' },
    { id: 'api', name: 'API and auth', tech: 'REST · customer sessions' },
    { id: 'logic', name: 'Checkout rules', tech: 'Pricing · stock · payments (test mode)' },
    { id: 'db', name: 'Database', tech: 'Orders · inventory' },
    { id: 'admin', name: 'Commerce admin', tech: 'Orders · stock · refunds' },
    { id: 'notify', name: 'Notifications', tech: 'Receipt email · push' },
  ],
  trace: {
    ok: [
      { layer: 'app', text: 'POST /v1/orders { items: 1, total: $240.00 }' },
      { layer: 'api', text: 'Customer session verified' },
      { layer: 'logic', text: 'Price confirmed · 11 in stock · test payment authorised', tone: 'ok' },
      { layer: 'db', text: 'Order MR-48213 created · stock 11 → 10', tone: 'ok' },
      { layer: 'admin', text: 'New paid order · revenue today +$240' },
      { layer: 'notify', text: 'Receipt email and push notification queued' },
    ],
    fail: [
      { layer: 'app', text: 'POST /v1/orders { items: 1, total: $240.00 }' },
      { layer: 'api', text: 'Customer session verified' },
      { layer: 'logic', text: 'Test card declined by gateway · 402', tone: 'block' },
      { layer: 'db', text: 'No order created · stock reservation released', tone: 'warn' },
      { layer: 'admin', text: 'Failed payments 3 → 4', tone: 'warn' },
      { layer: 'notify', text: 'Customer asked to try another card · bag kept' },
    ],
  },
  summary: {
    ok: 'Léa’s order is paid and confirmed. Stock dropped by one everywhere at once, and the team sees the order in the admin before the receipt lands.',
    fail: 'The payment was declined, so no order exists and no stock is held. Léa keeps her bag and the team sees the failed payment.',
  },
  outcomes: ['One catalogue and stock for app and web', 'Orders visible the moment they are paid', 'Declines handled without lost carts'],
}
