import type { ReactNode } from 'react'
import { HERO, PAGE } from '@/data/customSoftware/content'
import { ArrowIcon, primaryBtn, wrap } from '@/components/automation/ui'
import { WhatsAppButton } from '@/components/WhatsAppButton'

/*
  Hero: an ecosystem map. Eight working modules plug into one set of shared
  records, and a single order is followed through them underneath. Server
  rendered; the only motion is a slow pulse along the record bus.
*/
const bar = (w: number, hot?: boolean) => <span className={`block h-1.5 rounded-full ${hot ? 'bg-accent' : 'bg-ink/20'}`} style={{ width: `${w}%` }} />

const MODULES: { name: string; line: string; art: ReactNode }[] = [
  { name: 'CRM', line: 'Pipeline and accounts', art: <span className="grid gap-1.5">{bar(92)}{bar(64)}{bar(38, true)}</span> },
  { name: 'Call centre', line: 'Dialer and queues', art: <span className="flex h-7 items-end gap-1">{[40, 70, 50, 100, 60, 85, 45, 75, 35].map((h, n) => <span key={n} className={`w-1.5 rounded-full ${n === 3 ? 'bg-accent' : 'bg-ink/20'}`} style={{ height: `${h}%` }} />)}</span> },
  { name: 'Customer portal', line: 'Orders and requests', art: <span className="block rounded-md border border-line px-2 py-1.5 text-[10.5px] text-muted">Order #2318 confirmed</span> },
  { name: 'Accounting', line: 'Invoices and ledger', art: <span className="grid gap-1 font-mono text-[10px] text-muted"><span className="flex justify-between"><span>Receivable</span><span>4,860</span></span><span className="flex justify-between"><span>Revenue</span><span>4,860</span></span></span> },
  { name: 'ERP', line: 'Purchasing and production', art: <span className="flex gap-1">{['PO', 'WO', 'SO'].map((x, n) => <span key={x} className={`rounded border px-2 py-1 font-mono text-[10px] ${n === 2 ? 'border-accent text-accent' : 'border-line text-muted'}`}>{x}</span>)}</span> },
  { name: 'Inventory', line: 'Stock by location', art: <span className="flex h-7 items-end gap-1">{[90, 60, 30, 75, 50].map((h, n) => <span key={n} className={`w-3 rounded-sm ${n === 2 ? 'bg-accent' : 'bg-ink/20'}`} style={{ height: `${h}%` }} />)}</span> },
  { name: 'Logistics', line: 'Dispatch and delivery', art: <span className="flex items-center">{[0, 1, 2, 3].map((n) => <span key={n} className="flex flex-1 items-center last:flex-none"><span className={`size-2.5 rounded-full ${n < 3 ? 'bg-accent' : 'border border-ink/40'}`} />{n < 3 && <span className="h-px flex-1 bg-ink/25" />}</span>)}</span> },
  { name: 'Reporting', line: 'Live management view', art: <svg viewBox="0 0 100 28" width="100%" height="28" preserveAspectRatio="none"><path d="M0 24 15 20 28 22 42 14 58 16 72 9 85 11 100 3" fill="none" stroke="hsl(28 100% 55%)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" /></svg> },
]

const TRACE = [
  ['Portal', 'Order placed'],
  ['CRM', 'Account updated'],
  ['Inventory', 'Stock reserved'],
  ['Logistics', 'Delivery booked'],
  ['Accounting', 'Invoice raised'],
]

function Module({ m, below }: { m: (typeof MODULES)[number]; below?: boolean }) {
  return (
    <li className="relative min-w-0 rounded-xl border border-line bg-surface p-3 md:p-4">
      <span className={`absolute left-1/2 hidden h-5 w-px bg-accent/60 lg:block ${below ? 'bottom-full' : 'top-full'}`} />
      <p className="text-[13.5px] font-semibold tracking-tight">{m.name}</p>
      <p className="text-[11.5px] text-muted">{m.line}</p>
      <div className="mt-3 min-h-9">{m.art}</div>
    </li>
  )
}

function Ecosystem() {
  return (
    <div role="img" aria-label="Diagram: CRM, call centre, customer portal, accounting, ERP, inventory, logistics and reporting all connected to one set of shared business records.">
      <div aria-hidden="true">
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:gap-5">{MODULES.slice(0, 4).map((m) => <Module key={m.name} m={m} />)}</ul>
        <div className="relative my-3 overflow-hidden rounded-full border border-accent/50 bg-accent/10 px-5 py-2.5 lg:my-5">
          <span className="cs-pulse absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
          <p className="relative flex flex-wrap justify-center gap-x-6 gap-y-1 font-mono text-[10px] uppercase tracking-[0.2em] text-ink">
            <span className="text-accent">Shared records</span><span>Customers</span><span>Orders</span><span>Money</span><span>Documents</span><span>Permissions</span>
          </p>
        </div>
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:gap-5">{MODULES.slice(4).map((m) => <Module key={m.name} m={m} below />)}</ul>
      </div>
    </div>
  )
}

export function SoftwareHero() {
  return (
    <section id="hero" className="relative overflow-hidden border-b border-line">
      <style>{'@keyframes cs-pulse{from{transform:translateX(-100%)}to{transform:translateX(500%)}}@media (prefers-reduced-motion:no-preference){.cs-pulse{animation:cs-pulse 6s linear infinite}}@media (prefers-reduced-motion:reduce){.cs-pulse{display:none}}'}</style>
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[-240px] size-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,hsl(28_100%_55%/0.13),transparent_62%)]" />
      <div className={`relative ${wrap} pb-14 pt-28 md:pb-20 md:pt-36`}>
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="font-semibold">
            <span className="block font-mono text-[11px] uppercase tracking-[0.28em] text-accent">{PAGE.h1}</span>
            <span className="sr-only">: </span>
            <span className="mt-5 block text-[clamp(2.4rem,6vw,5.25rem)] leading-[0.98] tracking-[-0.045em]">
              {HERO.headline[0]} <span className="text-accent">{HERO.headline[1]}</span>
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-[62ch] leading-relaxed text-muted md:text-lg">{HERO.sub}</p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a href="#enquire" data-cursor="hover" className={primaryBtn}>
              {HERO.primary}
              <ArrowIcon />
            </a>
            <a href="#studio" data-cursor="hover" className="rounded-full border border-line px-5 py-3.5 text-sm font-semibold text-ink hover:border-ink/40 md:px-7 md:py-4">{HERO.secondary}</a>
            <WhatsAppButton placement="hero" />
          </div>
        </div>

        <div className="mt-12 md:mt-16">
          <Ecosystem />
          <div className="mt-6 rounded-xl border border-dashed border-line p-4 md:p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">One order, followed through the system · sample</p>
            <ol className="mt-4 grid gap-3 sm:grid-cols-5">
              {TRACE.map(([sys, what], n) => (
                <li key={sys} className="flex items-baseline gap-3 sm:block sm:border-t sm:border-accent/50 sm:pt-3">
                  <p className="w-32 shrink-0 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.16em] text-accent sm:w-auto">{n + 1} · {sys}</p>
                  <p className="text-[13.5px] sm:mt-1">{what}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
