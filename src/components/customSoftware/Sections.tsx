import Link from 'next/link'
import { BENEFITS, COVERAGE, DECIDE, PROCESS, WORK } from '@/data/customSoftware/content'
import { BRAND_ASSETS } from '@/data/brandAssets'
import { servicePages } from '@/data/servicePages'
import { BrandMark } from '@/components/BrandMark'
import { Reveal } from '@/lib/Reveal'
import { ArrowIcon, Eyebrow, SectionHead, sectionY, wrap } from '@/components/automation/ui'
import { StudioLoader } from './StudioLoader'

/* Benefits: a before and after comparison a decision-maker can scan. */
export function Benefits() {
  return (
    <section id="benefits" className={`${wrap} ${sectionY}`}>
      <SectionHead eyebrow={BENEFITS.eyebrow} title={BENEFITS.title} />
      <div className="mt-12 border-t border-line">
        <div aria-hidden="true" className="hidden gap-8 border-b border-line py-3 font-mono text-[10px] uppercase tracking-[0.22em] md:grid md:grid-cols-[minmax(0,3fr)_minmax(0,4fr)_minmax(0,5fr)]">
          <span className="text-muted">Area</span><span className="text-muted">Today, often</span><span className="text-accent">With a connected system</span>
        </div>
        <dl>
          {BENEFITS.rows.map((r) => (
            <div key={r.area} className="grid gap-2 border-b border-line py-6 md:grid-cols-[minmax(0,3fr)_minmax(0,4fr)_minmax(0,5fr)] md:gap-8">
              <dt className="text-lg font-semibold tracking-tight">{r.area}</dt>
              <dd className="leading-relaxed text-muted"><span className="sr-only">Today, often: </span>{r.before}</dd>
              <dd className="border-l-2 border-accent pl-4 text-[17px] leading-relaxed"><span className="sr-only">With a connected system: </span>{r.after}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

export function StudioSection() {
  return (
    <section id="studio" aria-labelledby="studio-title" className="scroll-mt-20 border-y border-line bg-bg">
      <div className={`${wrap} ${sectionY}`}>
        <Eyebrow>Business Software Studio</Eyebrow>
        <h2 id="studio-title" className="mt-5 max-w-[22ch] text-4xl font-semibold leading-[1.02] tracking-tighter md:text-5xl">Eight businesses. Each needs a different screen.</h2>
        <p className="mt-5 max-w-[62ch] leading-relaxed text-muted md:text-lg">Choose an industry, move real-looking work along, switch role and see what the system refuses and what it updates elsewhere.</p>
        <div className="mt-10">
          <StudioLoader />
        </div>
        <p className="mt-5 max-w-[80ch] text-sm leading-relaxed text-muted">Demonstrations with fictional companies, people and figures. They are not client systems, rules shown are examples rather than legal advice, and nothing is stored or sent.</p>
      </div>
    </section>
  )
}

/* Coverage: a directory, one ruled row per kind of system. */
export function Coverage() {
  return (
    <section id="build" className={`${wrap} ${sectionY} scroll-mt-20`}>
      <SectionHead eyebrow={COVERAGE.eyebrow} title={COVERAGE.title} intro={COVERAGE.intro} />
      <ul className="mt-12 border-t border-ink/30">
        {COVERAGE.items.map((c) => (
          <li key={c.name} className="group grid gap-2 border-b border-line py-6 transition-colors hover:bg-surface md:grid-cols-[minmax(0,4fr)_minmax(0,5fr)_minmax(0,3fr)] md:gap-8 md:px-3">
            <h3 className="text-2xl font-semibold tracking-tight group-hover:text-accent md:text-[28px]">{c.name}</h3>
            <p className="leading-relaxed">{c.handles}</p>
            <p className="text-sm leading-relaxed text-muted"><span className="font-mono text-[10px] uppercase tracking-[0.18em]">Connects to </span><span className="block">{c.connects}</span></p>
          </li>
        ))}
      </ul>
      <p className="mt-6 max-w-[90ch] text-sm leading-relaxed text-muted">{COVERAGE.note}</p>
    </section>
  )
}

/* Architecture: layers of one system, with the technology named in each. */
type Part = [name: string, brand?: string]
const LAYERS: { name: string; plain: string; parts: Part[] }[] = [
  { name: 'What people use', plain: 'Web screens, phone apps, customer portals', parts: [['React'], ['Next.js'], ['Kotlin', 'kotlin'], ['Expo', 'expo'], ['Figma', 'figma']] },
  { name: 'What applies your rules', plain: 'Workflows, approvals, permissions, background jobs', parts: [['Node.js'], ['Python', 'python'], ['TypeScript']] },
  { name: 'What connects other systems', plain: 'APIs, events, imports, telephony, payments, maps', parts: [['REST APIs'], ['Webhooks'], ['WebSocket'], ['Mapbox', 'mapbox']] },
  { name: 'Where records live', plain: 'One source of truth, backups, audit history', parts: [['PostgreSQL'], ['Supabase', 'supabase'], ['Redis']] },
  { name: 'Where it runs', plain: 'Hosting, monitoring and releases, in the region you need', parts: [['AWS'], ['Vercel', 'vercel'], ['Docker']] },
  { name: 'Where AI helps', plain: 'Reading documents, drafting, search, forecasting, with review', parts: [['OpenAI', 'openai'], ['Anthropic'], ['Google Gemini']] },
]
const SCALE: Record<string, string> = { openai: 'scale-[1.9]', figma: 'scale-[2.05]' }
const ALWAYS = ['Role-based access', 'Audit history', 'Encrypted connections', 'Backups and recovery', 'Your code, your data']

export function Architecture() {
  const notices = [...new Set(LAYERS.flatMap((l) => l.parts).map((p) => (p[1] ? BRAND_ASSETS[p[1]]?.attribution : undefined)).filter((n): n is string => Boolean(n))), 'Redis is a registered trademark of Redis Ltd. Any rights therein are reserved to Redis Ltd.']
  return (
    <section id="architecture" className="scroll-mt-20 border-y border-line bg-surface">
      <div className={`${wrap} ${sectionY}`}>
        <SectionHead eyebrow="Architecture and technology" title="One system, built in layers you can change." intro="In plain terms: screens can be redesigned and integrations swapped without rebuilding the records underneath. Technology is chosen per project." />
        <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,1fr)_15rem]">
          <ol className="overflow-hidden rounded-2xl border border-line">
            {LAYERS.map((l, n) => (
              <li key={l.name} className={`grid gap-4 p-5 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:items-center md:p-6 ${n ? 'border-t border-line' : ''} ${n === 3 ? 'bg-accent/[0.08]' : 'bg-bg'}`}>
                <div>
                  <h3 className="text-lg font-semibold tracking-tight">{l.name}</h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-muted">{l.plain}</p>
                </div>
                <ul className="flex flex-wrap items-center gap-x-7 gap-y-3">
                  {l.parts.map(([name, brand]) => brand && BRAND_ASSETS[brand]?.lockup ? (
                    /* Full lockup: logo only, 30 px high, with its clear space. */
                    <li key={name} data-tech={name} data-brand={brand} className="p-[30px]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={`/brands/${BRAND_ASSETS[brand].file}`} alt={name} width={BRAND_ASSETS[brand].width} height={BRAND_ASSETS[brand].height} loading="lazy" decoding="async" className="block h-[30px] w-auto" />
                    </li>
                  ) : (
                    <li key={name} data-tech={name} data-brand={brand} className="flex min-h-8 items-center gap-2.5 text-[14.5px] font-medium">
                      {brand && <span className="grid size-7 shrink-0 place-items-center"><BrandMark brand={brand} size={24} className={`h-6 w-6 ${SCALE[brand] ?? ''}`} />{brand === 'python' && <span className="sr-only">™</span>}</span>}
                      {name}{brand === 'python' ? '®' : ''}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
          <div className="lg:border-l lg:border-accent/60 lg:pl-6">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">In every layer</h3>
            <ul className="mt-4 grid gap-4 text-[15px] font-medium sm:grid-cols-2 lg:grid-cols-1">
              {ALWAYS.map((a) => <li key={a}>{a}</li>)}
            </ul>
          </div>
        </div>
        <p className="mt-6 max-w-[100ch] text-[12px] leading-relaxed text-muted">Technologies listed are options we build with or would propose. Logos are shown unmodified from each owner’s official assets; no partnership or endorsement is implied. {notices.join(' ')}</p>

        <div className="mt-20">
          <h3 className="text-3xl font-semibold tracking-tight md:text-4xl">{DECIDE.title}</h3>
          <p className="mt-3 text-muted">{DECIDE.intro}</p>
          <dl className="mt-8 grid md:grid-cols-3">
            {DECIDE.options.map((o) => (
              <div key={o.name} className={`border-t-2 py-5 md:pr-8 ${o.name === 'Build' ? 'border-accent' : 'border-ink/20'}`}>
                <dt className="text-2xl font-semibold tracking-tight">{o.name}</dt>
                <dd className="mt-3 leading-relaxed">{o.when}</dd>
                <dd className="mt-3 text-sm text-muted">{o.cost}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

export function Process() {
  return (
    <section id="process" className={`${wrap} ${sectionY} scroll-mt-20`}>
      <SectionHead eyebrow={PROCESS.eyebrow} title={PROCESS.title} />
      <ol className="mt-12">
        {PROCESS.steps.map((s, n) => (
          <li key={s.name} className="grid gap-4 border-t border-line py-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,4fr)_minmax(0,3fr)_minmax(0,3fr)] lg:gap-8">
            <div className="flex items-baseline gap-4">
              <span aria-hidden="true" className="font-mono text-4xl font-light text-accent">{n + 1}</span>
              <h3 className="text-2xl font-semibold tracking-tight">{s.name}</h3>
            </div>
            {[['We do', s.we], ['You decide', s.you], ['You get', s.out]].map(([k, v]) => (
              <p key={k} className="text-[15px] leading-relaxed"><span className="mb-1 block font-mono text-[10px] uppercase tracking-[0.2em] text-muted">{k}</span>{v}</p>
            ))}
          </li>
        ))}
      </ol>
    </section>
  )
}

export function Work() {
  return (
    <section id="work" className="scroll-mt-20 border-t border-line">
      <div className={`${wrap} ${sectionY}`}>
        <SectionHead eyebrow={WORK.eyebrow} title={WORK.title} intro={WORK.intro} />
        <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-12">
          {WORK.items.map((p, n) => (
            <Reveal key={p.name} className={n === 0 || n === 3 ? 'md:col-span-7' : 'md:col-span-5'}>
              <article data-project={p.name}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.poster} alt={`${p.name} interface`} loading="lazy" decoding="async" width={1280} height={720} className="h-52 w-full rounded-xl border border-line object-cover object-top md:h-80" />
                <h3 className="mt-5 text-2xl font-semibold tracking-tight">{p.name} <span className="font-mono text-[11px] font-normal text-muted">{p.year}</span></h3>
                <p className="mt-2 leading-relaxed text-muted">{p.shows}</p>
                <p className="mt-3 border-l-2 border-accent pl-4 text-[15px]">{p.relevant}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Related() {
  const related = ['full-stack-development', 'ai-saas-development', 'mobile-app-development'].map((sl) => servicePages.find((s) => s.slug === sl)).filter((r): r is NonNullable<typeof r> => Boolean(r))
  return (
    <section id="related" className={`${wrap} pb-20 pt-4 md:pb-24`}>
      <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Related services</h2>
      <ul className="mt-6 border-t border-line">
        {related.map((r) => (
          <li key={r.slug} className="border-b border-line">
            <Link href={`/services/${r.slug}`} className="group grid gap-2 py-5 md:grid-cols-[minmax(0,4fr)_minmax(0,7fr)_auto] md:items-center md:gap-8">
              <span className="text-lg font-semibold tracking-tight group-hover:text-accent">{r.h1}</span>
              <span className="text-sm leading-relaxed text-muted">{r.intent}</span>
              <ArrowIcon size={16} />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
