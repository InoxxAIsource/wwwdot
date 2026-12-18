import Link from 'next/link'
import { AUDIENCE, ENGAGEMENT, METHOD, OUTCOMES, OWNERSHIP, SCOPE, SERVICES, WORK } from '@/data/mvp/content'
import { BRAND_ASSETS } from '@/data/brandAssets'
import { servicePages } from '@/data/servicePages'
import { BrandMark } from '@/components/BrandMark'
import { Reveal } from '@/lib/Reveal'
import { ArrowIcon, Eyebrow, SectionHead, sectionY, wrap } from '@/components/automation/ui'
import { StudioLoader } from './StudioLoader'

/* Who it is for, then why start small. */
export function Outcomes() {
  return (
    <section id="benefits" className={`${wrap} ${sectionY}`}>
      <Eyebrow>{AUDIENCE.eyebrow}</Eyebrow>
      <h2 className="mt-5 max-w-[24ch] text-4xl font-semibold leading-[1.02] tracking-tighter md:text-5xl">{AUDIENCE.title}</h2>
      <ul className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {AUDIENCE.items.map((a) => (
          <li key={a.who} data-audience={a.who} className="bg-surface p-5">
            <h3 className="text-[18px] font-semibold leading-snug tracking-tight">{a.who}</h3>
            <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{a.v}</p>
          </li>
        ))}
      </ul>

      <h2 className="mt-24 max-w-[24ch] text-4xl font-semibold leading-[1.02] tracking-tighter md:text-5xl">{OUTCOMES.title}</h2>
      <ul className="mt-10">
        {OUTCOMES.items.map((o) => (
          <li key={o.say} className="grid gap-3 border-t border-line py-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:items-end lg:gap-16">
            <h3 className="text-[clamp(1.75rem,3.6vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.035em]">{o.say}</h3>
            <p className="leading-relaxed text-muted">{o.why}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function StudioSection() {
  return (
    <section id="studio" aria-labelledby="studio-title" className="scroll-mt-20 border-y border-line bg-bg">
      <div className={`${wrap} ${sectionY}`}>
        <Eyebrow>MVP Launch Studio</Eyebrow>
        <h2 id="studio-title" className="mt-5 max-w-[22ch] text-4xl font-semibold leading-[1.02] tracking-tighter md:text-5xl">Describe it. See the first release take shape.</h2>
        <p className="mt-5 max-w-[62ch] leading-relaxed text-muted md:text-lg">Choose a product type, the features you cannot launch without, your platforms and what matters most. The studio shows what fits in a first release, what waits and the roadmap around it.</p>
        <div className="mt-10">
          <StudioLoader />
        </div>
        <p className="mt-5 max-w-[80ch] text-sm leading-relaxed text-muted">The studio applies fixed rules in your browser. Nothing is sent anywhere unless you add the scope to the enquiry form. Sizes and shares compare options; they are not prices, estimates or delivery dates.</p>
      </div>
    </section>
  )
}

/* Services as three columns that read left to right: learn, build, launch. */
export function Services() {
  return (
    <section id="services" className={`${wrap} ${sectionY} scroll-mt-20`}>
      <SectionHead eyebrow={SERVICES.eyebrow} title={SERVICES.title} />
      <div className="mt-12 grid gap-10 lg:grid-cols-3 lg:gap-8">
        {SERVICES.groups.map((g, n) => (
          <div key={g.name} className="border-t border-ink/30 pt-6">
            <p className="font-mono text-[11px] text-muted">0{n + 1}</p>
            <h3 className="mt-1 text-3xl font-semibold tracking-tight">{g.name}</h3>
            <p className="mt-1 text-sm text-muted">{g.does}</p>
            <dl className="mt-6">
              {g.items.map((it) => (
                <div key={it.k} className="border-t border-line py-5">
                  <dt className="text-[17px] font-semibold leading-snug tracking-tight">{it.k}</dt>
                  <dd className="mt-1.5 text-[14.5px] leading-relaxed text-muted">{it.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </section>
  )
}

/* What stays in and what waits. */
export function Scope() {
  return (
    <section id="scope" className="scroll-mt-20 border-y border-line bg-surface">
      <div className={`${wrap} ${sectionY}`}>
        <SectionHead eyebrow={SCOPE.eyebrow} title={SCOPE.title} intro={SCOPE.intro} />
        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
          <div className="bg-bg p-6 md:p-8">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">Usually in version one</h3>
            <ul className="mt-5 space-y-3">
              {SCOPE.keep.map((k) => <li key={k} className="flex gap-3 text-[16px] leading-snug"><span aria-hidden="true" className="text-accent">✓</span>{k}</li>)}
            </ul>
          </div>
          <div className="bg-bg p-6 md:p-8">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Usually waits</h3>
            <ul className="mt-5 space-y-3">
              {SCOPE.wait.map((k) => <li key={k} className="flex gap-3 text-[16px] leading-snug text-muted"><span aria-hidden="true">○</span>{k}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

/* Technology as a project manifest. Logos only from the approved registry. */
type Part = [name: string, brand?: string]
const MANIFEST: { key: string; parts: Part[] }[] = [
  { key: 'interface', parts: [['React'], ['Next.js'], ['TypeScript', 'typescript'], ['Figma', 'figma']] },
  { key: 'mobile', parts: [['React Native'], ['Expo', 'expo']] },
  { key: 'server', parts: [['Node.js'], ['Python', 'python'], ['PostgreSQL'], ['Supabase', 'supabase']] },
  { key: 'ai', parts: [['OpenAI', 'openai']] },
  { key: 'delivery', parts: [['GitHub'], ['Vercel', 'vercel'], ['Docker']] },
  { key: 'services', parts: [['Stripe'], ['Razorpay'], ['Mapbox', 'mapbox']] },
]
const SCALE: Record<string, string> = { openai: 'scale-[1.9]', figma: 'scale-[2.05]' }

export function Stack() {
  const notices = [...new Set(MANIFEST.flatMap((r) => r.parts).map((p) => (p[1] ? BRAND_ASSETS[p[1]]?.attribution : undefined)).filter((n): n is string => Boolean(n)))]
  return (
    <section id="technology" className={`${wrap} ${sectionY} scroll-mt-20`}>
      <SectionHead eyebrow="Technology" title="Proven tools, chosen to be easy to hand over." intro="The usual starting set, swapped where your team, hosting or existing code calls for something else." />
      <div className="mt-10 overflow-hidden rounded-2xl border border-line">
        <p className="border-b border-line bg-raised/60 px-5 py-3 font-mono text-[11px] text-muted">mvp.stack</p>
        <dl>
          {MANIFEST.map((r, n) => (
            <div key={r.key} className="grid gap-3 border-b border-line px-5 py-5 last:border-b-0 md:grid-cols-[3rem_9rem_minmax(0,1fr)] md:items-center">
              <span aria-hidden="true" className="hidden font-mono text-[12px] text-muted md:block">{n + 1}</span>
              <dt className="font-mono text-[14px] text-accent">{r.key}:</dt>
              <dd>
                <ul className="flex flex-wrap items-center gap-x-8 gap-y-3">
                  {r.parts.map(([name, brand]) => brand && BRAND_ASSETS[brand]?.lockup ? (
                    /* Full lockup: logo only, 30 px high, with its clear space. */
                    <li key={name} data-tech={name} data-brand={brand} className="p-[30px]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={`/brands/${BRAND_ASSETS[brand].file}`} alt={name} width={BRAND_ASSETS[brand].width} height={BRAND_ASSETS[brand].height} loading="lazy" decoding="async" className="block h-[30px] w-auto" />
                    </li>
                  ) : (
                    <li key={name} data-tech={name} data-brand={brand} className="flex min-h-8 items-center gap-2.5 text-[16px] font-medium">
                      {brand && <span className="grid size-7 shrink-0 place-items-center"><BrandMark brand={brand} size={24} className={`h-6 w-6 ${SCALE[brand] ?? ''}`} />{brand === 'python' && <span className="sr-only">™</span>}</span>}
                      {name}{brand === 'python' ? '®' : ''}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <p className="mt-6 max-w-[100ch] text-[12px] leading-relaxed text-muted">Logos are shown unmodified from each owner’s official assets; other names are set as text. No partnership or endorsement is implied. {notices.join(' ')}</p>
    </section>
  )
}

/* Methodology: what we do and what you do at each step, with the loop marked. */
export function Method() {
  return (
    <section id="process" className="scroll-mt-20 border-y border-line bg-surface">
      <div className={`${wrap} ${sectionY}`}>
        <SectionHead eyebrow={METHOD.eyebrow} title={METHOD.title} intro={METHOD.intro} />
        <ol className="mt-12">
          {METHOD.steps.map((st, n) => (
            <li key={st.k} data-step={st.k} className={`grid gap-4 border-t border-line py-7 lg:grid-cols-[12rem_minmax(0,1fr)_minmax(0,1fr)] lg:gap-10 ${n >= 2 && n <= 4 ? 'lg:border-l-2 lg:border-l-accent/60 lg:pl-6' : ''}`}>
              <div>
                <p className="font-mono text-[11px] text-muted">0{n + 1}{n >= 2 && n <= 4 ? ' · repeats' : ''}</p>
                <h3 className="mt-1 text-2xl font-semibold tracking-tight">{st.k}</h3>
              </div>
              <p className="leading-relaxed text-muted"><span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-accent">We</span>{st.we}</p>
              <p className="leading-relaxed text-muted"><span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-ink/70">You</span>{st.you}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* Engagement models and ownership, together because both answer "what am I agreeing to". */
export function Engagement() {
  return (
    <section id="engagement" className={`${wrap} ${sectionY} scroll-mt-20`}>
      <SectionHead eyebrow={ENGAGEMENT.eyebrow} title={ENGAGEMENT.title} intro={ENGAGEMENT.intro} />
      <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-3">
        {ENGAGEMENT.models.map((m) => (
          <li key={m.name} data-model={m.name} className="bg-surface p-6 md:p-7">
            <h3 className="text-2xl font-semibold tracking-tight">{m.name}</h3>
            <p className="mt-1 text-sm text-muted">Fits when: {m.fits}</p>
            <p className="mt-5 leading-relaxed text-muted">{m.how}</p>
            <p className="mt-5 border-t border-line pt-4 text-[14px]"><span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">You decide </span><br />{m.you}</p>
          </li>
        ))}
      </ul>

      <div id="ownership" className="mt-20 grid gap-10 scroll-mt-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div>
          <Eyebrow>{OWNERSHIP.eyebrow}</Eyebrow>
          <h2 className="mt-5 max-w-[16ch] text-4xl font-semibold leading-[1.02] tracking-tighter md:text-5xl">{OWNERSHIP.title}</h2>
        </div>
        <dl>
          {OWNERSHIP.items.map((it) => (
            <div key={it.k} className="grid gap-2 border-t border-line py-5 md:grid-cols-[minmax(0,2fr)_minmax(0,5fr)] md:gap-8">
              <dt className="text-[18px] font-semibold tracking-tight">{it.k}</dt>
              <dd className="leading-relaxed text-muted">{it.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

export function Work() {
  return (
    <section id="work" className="scroll-mt-20 border-y border-line bg-surface">
      <div className={`${wrap} ${sectionY}`}>
        <SectionHead eyebrow={WORK.eyebrow} title={WORK.title} intro={WORK.intro} />
        <ul className="mt-12 border-t border-line">
          {WORK.items.map((p) => (
            <li key={p.name} className="border-b border-line py-8">
              <Reveal>
                <article data-project={p.name} className="grid gap-6 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:items-center md:gap-10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.poster} alt={`${p.name} interface`} loading="lazy" decoding="async" width={1280} height={720} className="aspect-video w-full rounded-xl border border-line object-cover object-top" />
                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-accent">{p.problem}</p>
                    <h3 className="mt-3 text-3xl font-semibold tracking-tight">{p.name} <span className="font-mono text-[11px] font-normal text-muted">{p.year}</span></h3>
                    <p className="mt-3 max-w-[60ch] leading-relaxed text-muted">{p.shows}</p>
                    <ul className="mt-4 flex flex-wrap gap-2">{p.tech.map((t) => <li key={t} className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-muted">{t}</li>)}</ul>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Related() {
  const related = ['ai-saas-development', 'full-stack-development', 'mobile-app-development'].map((sl) => servicePages.find((s) => s.slug === sl)).filter((r): r is NonNullable<typeof r> => Boolean(r))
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
