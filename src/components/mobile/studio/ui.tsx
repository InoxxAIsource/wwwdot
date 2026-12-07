import type { CSSProperties, ReactNode } from 'react'

/* Shared admin-console primitives, in the site's own dark palette. */

export function ConsoleFrame({ title, children, label }: { title: string; children: ReactNode; label: string }) {
  return (
    <section aria-label={label} className="overflow-hidden rounded-2xl border border-[hsl(24_9%_17%)] bg-[hsl(20_9%_7%)] text-[12px] shadow-[0_40px_100px_-50px_rgb(0_0_0/0.9)]">
      <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
        <span aria-hidden="true" className="size-[9px] rounded-full bg-[hsl(24_9%_20%)]" />
        <span aria-hidden="true" className="size-[9px] rounded-full bg-[hsl(24_9%_20%)]" />
        <span aria-hidden="true" className="size-[9px] rounded-full bg-[hsl(24_9%_20%)]" />
        <span className="ml-2 truncate font-mono text-[10px] uppercase tracking-[0.16em] text-muted">{title}</span>
        <span className="ml-auto flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[hsl(145_55%_62%)]">
          <span aria-hidden="true" className="sdot" data-s="ok" />
          live
        </span>
      </div>
      {children}
    </section>
  )
}

export function Kpi({ label, value, delta, changed, tone = 'accent', className = '' }: { label: string; value: string; delta?: string; changed?: boolean; tone?: 'accent' | 'warn'; className?: string }) {
  return (
    <div className={`min-w-0 border-r border-line px-3 py-3 last:border-r-0 sm:px-4 ${changed ? 'st-flash' : ''} ${className}`}>
      <p className="truncate text-[10.5px] text-muted">{label}</p>
      <p className="mt-1 flex flex-wrap items-baseline gap-x-1.5">
        <b className="text-lg font-semibold tracking-[-0.02em] sm:text-[22px]">{value}</b>
        {changed && delta && (
          <span className={`font-mono text-[10.5px] ${tone === 'warn' ? 'text-[hsl(0_80%_72%)]' : 'text-accent'}`}>
            <span className="sr-only">changed by </span>
            {delta}
          </span>
        )}
      </p>
    </div>
  )
}

export type Row = { t: string; text: ReactNode; pill: string; tone: 'new' | 'ok' | 'warn' | 'plain' }
const pillTone: Record<Row['tone'], string> = {
  new: 'border-accent bg-accent text-bg',
  ok: 'border-[hsl(145_40%_30%)] text-[hsl(145_55%_62%)]',
  warn: 'border-[hsl(0_50%_38%)] text-[hsl(0_80%_74%)]',
  plain: 'border-line text-muted',
}
export function Feed({ rows, fresh, label }: { rows: Row[]; fresh?: Row; label: string }) {
  const all = fresh ? [fresh, ...rows] : rows
  return (
    <ul aria-label={label}>
      {all.map((r, i) => (
        <li
          key={i === 0 && fresh ? 'fresh' : `${r.t}-${i}`}
          className={`grid grid-cols-[2.9rem_1fr_auto] items-center gap-2 border-t border-line px-4 py-2.5 first:border-t-0 ${
            i === 0 && fresh ? 'st-flash bg-accent/[0.08] shadow-[inset_2px_0_0_hsl(28_100%_55%)]' : ''
          }`}
        >
          <span className="font-mono text-[10px] text-muted">{r.t}</span>
          <span className="min-w-0 truncate text-ink/90">{r.text}</span>
          <span className={`rounded-full border px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] ${pillTone[r.tone]}`}>{r.pill}</span>
        </li>
      ))}
    </ul>
  )
}

export function Spinner({ className = '', color = 'currentColor' }: { className?: string; color?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={`st-spin ${className}`} fill="none">
      <circle cx="12" cy="12" r="9" stroke={color} strokeOpacity=".2" strokeWidth="2.5" />
      <path d="M21 12a9 9 0 0 0-9-9" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  )
}

/* App tab bar: real buttons, so the phone is navigable by keyboard and touch. */
export function TabBar<T extends string>({
  tabs,
  active,
  onSelect,
  style,
  activeColor,
  label,
  badgeText = '#fff',
}: {
  tabs: { id: T; label: string; icon: ReactNode; badge?: number }[]
  active: T
  onSelect: (t: T) => void
  style: CSSProperties
  activeColor: string
  label: string
  badgeText?: string
}) {
  return (
    <nav aria-label={label} className="absolute inset-x-0 bottom-0 flex justify-around px-2.5 pb-5 pt-2" style={style}>
      {tabs.map((t) => {
        const on = t.id === active
        return (
          <button
            key={t.id}
            type="button"
            aria-current={on ? 'page' : undefined}
            onClick={() => onSelect(t.id)}
            className="relative flex min-w-12 cursor-pointer flex-col items-center gap-1 rounded-lg py-1 text-[10px] font-medium focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-current"
            style={{ color: on ? activeColor : undefined, opacity: on ? 1 : 0.72 }}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              {t.icon}
            </svg>
            {t.label}
            {!!t.badge && (
              <span className="absolute right-1.5 top-0 grid size-4 place-items-center rounded-full text-[9px] font-semibold" style={{ background: activeColor, color: badgeText }}>
                {t.badge}
              </span>
            )}
          </button>
        )
      })}
    </nav>
  )
}

export const icons = {
  home: <path d="M3 11l9-7 9 7v9H3z" />,
  list: <path d="M4 6h16M4 12h16M4 18h10" />,
  me: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </>
  ),
  bag: (
    <>
      <path d="M5 8h14l-1 12H6z" />
      <path d="M9 8a3 3 0 0 1 6 0" />
    </>
  ),
  shop: (
    <>
      <path d="M4 9l1.5-5h13L20 9" />
      <path d="M4 9h16v11H4zM9 20v-6h6v6" />
    </>
  ),
  box: (
    <>
      <path d="M3 7l9-4 9 4v10l-9 4-9-4z" />
      <path d="M3 7l9 4 9-4M12 11v10" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-3.5-3.5" />
    </>
  ),
  download: <path d="M12 4v11m-5-5l5 5 5-5M5 20h14" />,
  play: <path d="M7 4l13 8-13 8z" />,
}
