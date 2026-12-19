import { Reveal } from '../lib/Reveal'
import { serviceGroups, type ServiceGroup, type ServiceLink } from '../data/serviceGroups'

/*
  All 15 completed service pages, in four groups. The four core offerings
  come first with a heavier card; the rest sit in a lighter one. Blockchain
  and Web3 is its own category and is styled apart.

  The OfferCatalog structured data and llms.txt still come from `services` in
  data/site.ts. This component is presentation only.
*/
const arrow = (
  <svg width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path
      d="M3 11L11 3M11 3H5M11 3V9"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

function Card({ s, distinct }: { s: ServiceLink; distinct?: boolean }) {
  return (
    <a
      href={s.href}
      data-service-card
      className={`group flex h-full flex-col justify-between gap-6 rounded-2xl border bg-bg p-6 transition-colors hover:border-accent/40 md:p-7 ${
        s.primary ? 'border-accent/30' : 'border-line'
      } ${distinct ? 'bg-raised/60' : ''}`}
    >
      <div>
        <h4 className="text-lg font-semibold tracking-tight transition-colors group-hover:text-accent">
          {s.title}
        </h4>
        <p className="mt-2 text-sm leading-relaxed text-muted">{s.line}</p>
      </div>
      <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
        Explore {arrow}
      </span>
    </a>
  )
}

function Group({ g }: { g: ServiceGroup }) {
  return (
    <div
      id={`services-${g.id}`}
      data-service-group={g.id}
      className={g.distinct ? 'rounded-3xl border border-line bg-raised/30 p-6 md:p-10' : ''}
    >
      <div className="flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between">
        <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">
          {g.title}
          {g.distinct && (
            <span className="ml-3 align-middle font-mono text-[10px] uppercase tracking-[0.24em] text-accent">
              Separate discipline
            </span>
          )}
        </h3>
        <p className="max-w-[52ch] text-sm leading-relaxed text-muted md:text-right">{g.intro}</p>
      </div>
      <div
        className={`mt-6 grid gap-4 sm:grid-cols-2 ${
          g.items.length % 4 === 0 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
        }`}
      >
        {g.items.map((s) => (
          <Card key={s.href} s={s} distinct={g.distinct} />
        ))}
      </div>
    </div>
  )
}

export function Services() {
  return (
    <section id="services" className="border-t border-line bg-surface">
      <div className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.32em] text-accent">
            What we build
          </p>
          <h2 className="mt-5 max-w-3xl text-4xl font-semibold tracking-tighter md:text-5xl">
            Start with the problem. We will point you to the right service.
          </h2>
          <p className="mt-4 max-w-xl text-muted">
            Four core offerings, with the rest of our services below. Service pages include an
            interactive demo built on made-up data and an enquiry form.
          </p>
          <a
            href="/services"
            className="mt-7 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.24em] text-accent transition-opacity hover:opacity-70"
          >
            See the full services overview
            {arrow}
          </a>
        </Reveal>

        <div className="mt-16 grid gap-16">
          {serviceGroups.map((g) => (
            <Reveal key={g.id}>
              <Group g={g} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
