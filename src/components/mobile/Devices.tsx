import type { CSSProperties, ReactNode } from 'react'

/*
  Illustrative app screens for the hero. Three fictional products, each with
  its own visual system (light workforce, warm editorial commerce, calm dark
  assistant), plus the operations console they all feed. All names, people,
  orders and figures are invented. Static markup only: no client JavaScript.
*/

export function Phone({ children, className = '', style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <div className={`m-phone ${className.includes('absolute') ? '' : 'relative'} ${className}`} style={style}>
      {children}
    </div>
  )
}

export const StatusBar = ({ dark = false }: { dark?: boolean }) => (
  <div className="m-sb" style={{ color: dark ? '#f2efe9' : '#17140f' }}>
    <span>9:41</span>
    <svg width="44" height="11" viewBox="0 0 44 11" fill="currentColor" aria-hidden="true">
      <rect x="0" y="7" width="3" height="4" rx="1" />
      <rect x="5" y="5" width="3" height="6" rx="1" />
      <rect x="10" y="2.5" width="3" height="8.5" rx="1" />
      <rect x="15" y="0" width="3" height="11" rx="1" />
      <rect x="23" y="1" width="18" height="9" rx="2.5" fill="none" stroke="currentColor" />
      <rect x="25" y="3" width="12" height="5" rx="1.2" />
      <rect x="42" y="4" width="1.6" height="3" rx=".8" />
    </svg>
  </div>
)

const I = {
  home: <path d="M3 11l9-7 9 7v9H3z" />,
  list: <path d="M4 6h16M4 12h16M4 18h10" />,
  pin: <path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11z" />,
  me: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </>
  ),
}
const Tab = ({ on, icon, label }: { on?: boolean; icon: ReactNode; label: string }) => (
  <span data-on={on ? '' : undefined}>
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      {icon}
    </svg>
    {label}
  </span>
)

/* Fieldline: enterprise workforce (light, utilitarian). */
export function WorkforceScreen() {
  const card = { background: '#fff', borderRadius: 16, border: '1px solid #ebe6de' }
  return (
    <div className="m-scr" style={{ background: '#f4f2ee', color: '#17140f' }}>
      <StatusBar />
      <div style={{ padding: '8px 18px' }}>
        <p style={{ fontSize: 11, color: '#6f685e' }}>Tuesday, 14 April</p>
        <p style={{ fontSize: 21, fontWeight: 600, letterSpacing: '-.02em', marginTop: 2 }}>Good morning, Aisha</p>
        <div style={{ ...card, marginTop: 14, overflow: 'hidden' }}>
          <svg viewBox="0 0 240 110" style={{ display: 'block', background: '#e9e4da' }}>
            <path d="M0 80 C60 60 90 96 150 70 S220 40 240 52" stroke="#fff" strokeWidth="9" fill="none" />
            <path d="M40 0 L70 110" stroke="#fff" strokeWidth="5" fill="none" />
            <circle cx="130" cy="58" r="34" fill="rgb(217 98 10 / .12)" stroke="#d9620a" strokeDasharray="3 3" />
            <circle cx="130" cy="58" r="6" fill="#d9620a" stroke="#fff" strokeWidth="2" />
          </svg>
          <div style={{ padding: '12px 14px' }}>
            <p style={{ fontWeight: 600 }}>Site 14 · Sector B</p>
            <p style={{ color: '#6f685e', fontSize: 11, marginTop: 2 }}>Inside geofence · 40 m from centre</p>
          </div>
        </div>
        <div style={{ marginTop: 12, borderRadius: 14, background: '#17140f', color: '#fff', padding: 14, display: 'flex', alignItems: 'center', gap: 12 }}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#f39a4a" strokeWidth="1.6">
            <path d="M7 3H5a2 2 0 0 0-2 2v2M17 3h2a2 2 0 0 1 2 2v2M7 21H5a2 2 0 0 1-2-2v-2M17 21h2a2 2 0 0 0 2-2v-2M9 10h.01M15 10h.01M9.5 15a3.5 3.5 0 0 0 5 0" />
          </svg>
          <div>
            <p style={{ fontWeight: 600 }}>Check in with face</p>
            <p style={{ fontSize: 10.5, opacity: 0.65 }}>Shift starts 09:00</p>
          </div>
        </div>
        <p style={{ marginTop: 16, fontSize: 10, letterSpacing: '.12em', color: '#6f685e', fontWeight: 600 }}>TODAY · 3 VISITS</p>
        <div style={{ ...card, marginTop: 8, padding: '10px 12px', display: 'flex', justifyContent: 'space-between' }}>
          <span>Collection · R. Mehta</span>
          <span style={{ color: '#257a4c', fontWeight: 600 }}>Done</span>
        </div>
      </div>
      <div className="m-tabs" style={{ background: '#fff', borderTop: '1px solid #e6e1d9', color: '#17140f' }}>
        <span data-on="" style={{ color: '#c2560a' }}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            {I.home}
          </svg>
          Today
        </span>
        <Tab icon={I.list} label="Tasks" />
        <Tab icon={I.pin} label="Map" />
        <Tab icon={I.me} label="Me" />
      </div>
    </div>
  )
}

/* Maison Rue: e-commerce (warm editorial). */
export function CommerceScreen() {
  const chip = (on: boolean) => ({
    border: `1px solid ${on ? '#1d1a16' : '#cfc5b7'}`,
    borderRadius: 99,
    padding: '5px 11px',
    fontSize: 10.5,
    color: on ? '#1d1a16' : '#6d6357',
  })
  return (
    <div className="m-scr" style={{ background: '#efe9e0', color: '#1d1a16' }}>
      <StatusBar />
      <div style={{ padding: '2px 18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M15 5l-7 7 7 7" />
        </svg>
        <span className="m-serif" style={{ fontSize: 19, letterSpacing: '.02em' }}>
          Maison Rue
        </span>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
        </svg>
      </div>
      <div
        style={{
          margin: '12px 14px 0',
          height: 228,
          borderRadius: 22,
          background: 'radial-gradient(120% 80% at 50% 30%,#f6f1e9,#ddd2c2)',
          display: 'grid',
          placeItems: 'center',
          position: 'relative',
        }}
      >
        <svg width="150" height="150" viewBox="0 0 150 150">
          <path d="M45 58c0-22 13-34 30-34s30 12 30 34" stroke="#3b2e22" strokeWidth="5" fill="none" />
          <path d="M28 58h94l-8 74H36z" fill="#7a4b2a" />
          <path d="M28 58h94l-2 14H30z" fill="#6a3f22" />
          <circle cx="75" cy="92" r="5" fill="#d8b06a" />
        </svg>
        <span style={{ position: 'absolute', bottom: 12, display: 'flex', gap: 5 }}>
          <i style={{ width: 16, height: 4, borderRadius: 4, background: '#1d1a16' }} />
          <i style={{ width: 4, height: 4, borderRadius: 4, background: '#1d1a1633' }} />
          <i style={{ width: 4, height: 4, borderRadius: 4, background: '#1d1a1633' }} />
        </span>
      </div>
      <div style={{ padding: '14px 18px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <p className="m-serif" style={{ fontSize: 24, lineHeight: 1 }}>
            The Atelier Tote
          </p>
          <p style={{ fontWeight: 600, fontSize: 15 }}>$240</p>
        </div>
        <p style={{ color: '#6d6357', fontSize: 11, marginTop: 4 }}>Vegetable-tanned leather · Cognac</p>
        <div style={{ display: 'flex', gap: 6, marginTop: 12 }}>
          <span style={chip(true)}>Cognac</span>
          <span style={chip(false)}>Noir</span>
          <span style={chip(false)}>Sand</span>
        </div>
        <div style={{ marginTop: 14, background: '#1d1a16', color: '#efe9e0', borderRadius: 99, padding: 13, textAlign: 'center', fontWeight: 600 }}>
          Add to bag
        </div>
      </div>
    </div>
  )
}

/* Atlas: in-app AI assistant (calm dark). */
export function AssistantScreen() {
  return (
    <div className="m-scr" style={{ background: '#111014', color: '#f2efe9' }}>
      <StatusBar dark />
      <div style={{ padding: '4px 16px', display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ width: 24, height: 24, borderRadius: 8, background: 'conic-gradient(from 200deg,#ff8a2a,#ffcf8a,#ff8a2a)' }} />
        <b style={{ fontSize: 14 }}>Atlas</b>
        <span style={{ marginLeft: 'auto', fontSize: 10, color: '#a49d93' }}>Support assistant</span>
      </div>
      <div style={{ padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <p style={{ alignSelf: 'flex-end', background: '#2a2622', borderRadius: '16px 16px 4px 16px', padding: '10px 12px', maxWidth: '80%' }}>
          Where is my order? It was meant to arrive today.
        </p>
        <p
          className="font-mono"
          style={{ alignSelf: 'flex-start', fontSize: 9.5, color: '#f0a35e', border: '1px solid #3d2c1c', borderRadius: 8, padding: '6px 8px' }}
        >
          ✓ orders.lookup(#48213)
        </p>
        <p
          style={{
            alignSelf: 'flex-start',
            background: '#1b1916',
            border: '1px solid #26221e',
            borderRadius: '16px 16px 16px 4px',
            padding: '10px 12px',
            maxWidth: '86%',
            lineHeight: 1.5,
          }}
        >
          Your order left the hub at 07:40 and is out for delivery. Expected by <b>2:30 pm</b>. Want live tracking?
        </p>
        <div style={{ display: 'flex', gap: 6 }}>
          <span style={{ border: '1px solid #3a342e', borderRadius: 99, padding: '6px 10px', fontSize: 10.5 }}>Track live</span>
          <span style={{ border: '1px solid #3a342e', borderRadius: 99, padding: '6px 10px', fontSize: 10.5 }}>Talk to a person</span>
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          left: 12,
          right: 12,
          bottom: 22,
          border: '1px solid #2c2824',
          borderRadius: 99,
          padding: '11px 14px',
          color: '#958e84',
          display: 'flex',
          justifyContent: 'space-between',
        }}
      >
        Ask anything…<span style={{ color: '#ff8a2a' }}>●</span>
      </div>
    </div>
  )
}

/* The operations console every app reports to. */
const pill = 'rounded-full border px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em]'
export const pillTone = {
  new: `${pill} border-accent bg-accent text-bg`,
  ok: `${pill} border-[hsl(145_40%_30%)] text-[hsl(145_55%_62%)]`,
  plain: `${pill} border-line text-muted`,
}

export function FeedRow({ t, text, tone, label, hl }: { t: string; text: string; tone: keyof typeof pillTone; label: string; hl?: boolean }) {
  return (
    <li
      className={`grid grid-cols-[3.25rem_1fr_auto] items-center gap-2.5 border-t border-line px-4 py-2.5 first:border-t-0 ${
        hl ? 'bg-accent/[0.08] shadow-[inset_2px_0_0_hsl(28_100%_55%)]' : ''
      }`}
    >
      <span className="font-mono text-[10px] text-muted">{t}</span>
      <span className="truncate text-ink/90">{text}</span>
      <span className={pillTone[tone]}>{label}</span>
    </li>
  )
}

export function OpsConsole() {
  return (
    <div className="overflow-hidden rounded-2xl border border-[hsl(24_9%_17%)] bg-[hsl(20_9%_7%)] text-[12px] shadow-[0_50px_120px_-40px_rgb(0_0_0/0.85)]">
      <div className="flex items-center gap-2 border-b border-line px-3.5 py-2.5 text-muted">
        <span className="size-[9px] rounded-full bg-[hsl(24_9%_20%)]" />
        <span className="size-[9px] rounded-full bg-[hsl(24_9%_20%)]" />
        <span className="size-[9px] rounded-full bg-[hsl(24_9%_20%)]" />
        <span className="ml-2.5 font-mono text-[10px] uppercase tracking-[0.16em]">ops.console · live</span>
      </div>
      <div className="grid grid-cols-4 border-b border-line">
        {[
          ['Active staff', '128'],
          ['Orders today', '2,416'],
          ['Assistant chats', '593'],
          ['Crash-free', '99.8%'],
        ].map(([k, v]) => (
          <div key={k} className="border-r border-line px-4 py-3.5 last:border-r-0">
            <p className="text-[10.5px] text-muted">{k}</p>
            <b className="mt-1 block text-[22px] font-semibold tracking-[-0.02em]">{v}</b>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-[1.3fr_1fr]">
        <svg viewBox="0 0 360 210" className="block border-r border-line">
          <defs>
            <pattern id="m-grid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M24 0H0V24" fill="none" stroke="hsl(24 9% 13%)" />
            </pattern>
          </defs>
          <rect width="360" height="210" fill="url(#m-grid)" />
          <path d="M0 150 C80 120 120 170 200 130 S320 90 360 110" stroke="hsl(24 9% 22%)" strokeWidth="10" fill="none" />
          <circle cx="190" cy="96" r="46" fill="hsl(28 100% 55% / .08)" stroke="hsl(28 100% 55% / .5)" strokeDasharray="4 4" />
          <circle cx="190" cy="96" r="5" fill="hsl(28 100% 55%)" />
          <circle cx="214" cy="118" r="4" fill="hsl(145 60% 55%)" />
          <circle cx="92" cy="58" r="4" fill="hsl(145 60% 55%)" />
          <circle cx="300" cy="160" r="4" fill="hsl(32 24% 70%)" />
        </svg>
        <ul>
          <FeedRow t="09:02" text="Check-in · Site 14" tone="new" label="new" hl />
          <FeedRow t="09:01" text="Order #48213 paid" tone="ok" label="ok" />
          <FeedRow t="08:59" text="Refund approved" tone="ok" label="ok" />
          <FeedRow t="08:57" text="Push sent · 4.1k" tone="plain" label="push" />
        </ul>
      </div>
    </div>
  )
}

export function EventTag({ children, accent, className = '', style }: { children: ReactNode; accent?: boolean; className?: string; style?: CSSProperties }) {
  return (
    <span
      className={`absolute flex items-center gap-2 whitespace-nowrap rounded-[10px] border border-line bg-[hsl(20_9%_8%)] px-3 py-2 font-mono text-[10px] text-ink/75 ${className}`}
      style={style}
    >
      <i className={`size-1.5 rounded-full ${accent ? 'bg-accent' : 'bg-[hsl(145_60%_55%)]'}`} />
      {children}
    </span>
  )
}
