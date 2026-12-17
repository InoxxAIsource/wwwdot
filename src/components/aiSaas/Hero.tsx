import { HERO, PAGE } from '@/data/aiSaas/content'
import { ArrowIcon, primaryBtn, wrap } from '@/components/automation/ui'
import { WhatsAppButton } from '@/components/WhatsAppButton'

/*
  Hero: the headline over one wide product window that bleeds into the next
  section, with the platform layers named beside what they do. Server-rendered
  HTML and SVG only; the numbers are sample data for a fictional product.
*/
const NAV = ['Overview', 'Pipeline', 'Customers', 'Assistant', 'Billing', 'Settings']
const ROWS = [
  ['Harbour office fit-out', 'Proposal', '$48,000'],
  ['Regional warehousing', 'Proposal', '$120,000'],
  ['Clinic reception', 'Lead', '$12,500'],
  ['Café refit', 'Won', '$9,800'],
]
const LAYERS = [
  ['Sign-in', 'SSO, two-factor, sessions'],
  ['Tenancy', 'One workspace per customer'],
  ['Roles', 'Owner, admin, member, viewer'],
  ['AI', 'Metered and reviewable'],
  ['Billing', 'Plans, seats, usage'],
]

const Caption = ({ children }: { children: string }) => <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">{children}</p>

function ProductWindow() {
  return (
    <div role="img" aria-label="Illustration of a SaaS application for a fictional company: navigation, recurring revenue chart, deals table, AI assistant suggestion and plan usage. Sample data." className="relative">
      <div aria-hidden="true" className="overflow-hidden rounded-t-[18px] border border-b-0 border-line bg-surface shadow-[0_-30px_120px_-40px_hsl(28_100%_55%/0.35)]">
        <div className="flex items-center gap-3 border-b border-line bg-raised/70 px-4 py-2.5">
          <span className="flex gap-1.5">{[0, 1, 2].map((i) => <span key={i} className="size-2.5 rounded-full bg-ink/15" />)}</span>
          <span className="rounded-md border border-line bg-bg px-3 py-1 font-mono text-[10px] text-muted">workbench · acme interiors</span>
          <span className="ml-auto rounded-full border border-accent/40 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-accent">Sample data</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-[150px_minmax(0,1fr)] lg:grid-cols-[170px_minmax(0,1fr)_270px]">
          <div className="hidden border-r border-line p-3 md:block">
            {NAV.map((n, i) => (
              <p key={n} className={`rounded-md px-3 py-2 text-[12.5px] ${i === 0 ? 'bg-accent/12 text-ink shadow-[inset_2px_0_0_hsl(28_100%_55%)]' : 'text-muted'}`}>{n}</p>
            ))}
          </div>
          <div className="min-w-0 p-4 md:p-6">
            <div className="flex flex-wrap items-end gap-x-10 gap-y-3">
              {[['Monthly recurring', '$18,240'], ['Active workspaces', '126'], ['AI credits used', '64%']].map(([k, v]) => (
                <div key={k}>
                  <Caption>{k}</Caption>
                  <p className="mt-1 text-2xl font-semibold tracking-tight tabular-nums md:text-[28px]">{v}</p>
                </div>
              ))}
            </div>
            <svg viewBox="0 0 600 120" width="100%" preserveAspectRatio="none" className="mt-4 block h-24 md:h-28">
              <defs>
                <linearGradient id="saas-fill" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0" stopColor="hsl(28 100% 55%)" stopOpacity="0.35" />
                  <stop offset="1" stopColor="hsl(28 100% 55%)" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[30, 60, 90].map((y) => <line key={y} x1="0" x2="600" y1={y} y2={y} stroke="hsl(24 9% 20%)" />)}
              <path d="M0 104 50 98 100 100 150 86 200 82 250 70 300 74 350 58 400 52 450 40 500 34 550 22 600 14V120H0Z" fill="url(#saas-fill)" />
              <path d="M0 104 50 98 100 100 150 86 200 82 250 70 300 74 350 58 400 52 450 40 500 34 550 22 600 14" fill="none" stroke="hsl(28 100% 55%)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            </svg>
            <div className="mt-4 border-t border-line">
              {ROWS.map(([n, st, v]) => (
                <div key={n} className="grid grid-cols-[minmax(0,1fr)_5rem_5rem] items-center gap-3 border-b border-line py-2.5 text-[12.5px]">
                  <span className="truncate">{n}</span>
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-accent">{st}</span>
                  <span className="text-right font-mono tabular-nums text-muted">{v}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="hidden border-l border-line bg-bg/50 p-4 lg:block">
            <Caption>Assistant</Caption>
            <p className="mt-3 rounded-xl rounded-tl-sm border border-line bg-surface p-3 text-[12.5px] leading-relaxed">Harbour office has waited six days on a phased schedule. Draft a reply with three phases?</p>
            <p className="mt-2 flex gap-2 text-[11px]"><span className="rounded-md bg-accent px-3 py-1.5 font-semibold text-bg">Draft reply</span><span className="rounded-md border border-line px-3 py-1.5 text-muted">Dismiss</span></p>
            <div className="mt-6"><Caption>Plan · Growth</Caption></div>
            {[['Seats', '4 of 10', 40], ['AI credits', '640 of 2,000', 32]].map(([k, v, w]) => (
              <div key={k} className="mt-3">
                <p className="flex justify-between text-[11.5px]"><span className="text-muted">{k}</span><span className="font-mono">{v}</span></p>
                <span className="mt-1.5 block h-1 rounded-full bg-ink/10"><span className="block h-full rounded-full bg-accent" style={{ width: `${w}%` }} /></span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export function SaasHero() {
  return (
    <section id="hero" className="relative overflow-hidden border-b border-line">
      <div aria-hidden="true" className="ai-grid pointer-events-none absolute inset-0 opacity-50" />
      <div className={`relative ${wrap} pt-28 md:pt-36`}>
        <div className="lg:grid lg:grid-cols-12 lg:items-end lg:gap-10">
          <h1 className="font-semibold lg:col-span-7">
            <span className="flex items-center gap-3 text-base tracking-tight text-ink md:text-xl">
              <span aria-hidden="true" className="h-px w-7 bg-accent" />
              {PAGE.h1}
            </span>
            <span className="sr-only">: </span>
            <span className="mt-5 block text-[clamp(2.5rem,5.4vw,4.75rem)] leading-[0.98] tracking-[-0.045em]">
              {HERO.headline[0]} <span className="text-accent">{HERO.headline[1]}</span>
            </span>
          </h1>
          <div className="mt-6 lg:col-span-5 lg:mt-0">
            <p className="max-w-[52ch] leading-relaxed text-muted md:text-lg">{HERO.sub}</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a href="#enquire" data-cursor="hover" className={primaryBtn}>
                {HERO.primary}
                <ArrowIcon />
              </a>
              <a href="#studio" data-cursor="hover" className="rounded-full border border-line px-5 py-3.5 text-sm font-semibold text-ink hover:border-ink/40 md:px-7 md:py-4">
                {HERO.secondary}
              </a>
              <WhatsAppButton placement="hero" />
            </div>
          </div>
        </div>

        <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ink/80">
          {HERO.points.map((p) => <li key={p} className="flex items-center gap-2.5"><span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />{p}</li>)}
        </ul>

        <div className="mt-10 md:mt-12">
          <ul aria-label="Platform layers" className="mb-0 hidden grid-cols-5 lg:grid">
            {LAYERS.map(([k, v]) => (
              <li key={k} className="border-l border-accent/50 pb-5 pl-4">
                <p className="text-[13px] font-semibold">{k}</p>
                <p className="mt-0.5 text-[12px] text-muted">{v}</p>
              </li>
            ))}
          </ul>
          <div className="max-h-[360px] overflow-hidden md:max-h-none">
            <ProductWindow />
          </div>
        </div>
      </div>
    </section>
  )
}
