import { Reveal } from '../lib/Reveal'

/*
  Who the studio helps, the problems it solves, and why the process can be
  trusted. Every statement here repeats something the site already says
  (FAQ, studio statement, service pages). No figure, client name or outcome is
  introduced.
*/
const audiences = [
  {
    who: 'Startup founders',
    need: 'You need a working first version to test, demo or raise on. We scope what ships first, what waits, and build it.',
    links: [
      { label: 'MVP development', href: '/services/mvp-development' },
      { label: 'AI SaaS', href: '/services/ai-saas-development' },
    ],
  },
  {
    who: 'Growing businesses',
    need: 'Manual work, spreadsheets and disconnected tools slow your team down. We automate the workflows and build the software that replaces them.',
    links: [
      { label: 'AI agents and automation', href: '/services/ai-agent-development' },
      { label: 'CRM and ERP', href: '/services/custom-software-development' },
    ],
  },
  {
    who: 'Enterprise and product teams',
    need: 'You have a roadmap and need engineering for AI agents, AI-powered business systems, mobile apps or platform work.',
    links: [
      { label: 'AI development', href: '/services/ai-development' },
      { label: 'Mobile apps', href: '/services/mobile-app-development' },
    ],
  },
]

const problems = [
  ['Repetitive manual work eating your team’s time', 'AI agents and automation', '/services/ai-agent-development'],
  ['A product that should use AI', 'AI SaaS and product development', '/services/ai-saas-development'],
  ['Sales, stock and operations spread across tools', 'AI-powered CRM and ERP', '/services/custom-software-development'],
  ['Customers who expect an app', 'AI-powered mobile apps', '/services/mobile-app-development'],
  ['An idea that needs a first working product', 'MVP development', '/services/mvp-development'],
  ['A system that moves value on-chain', 'Blockchain and Web3', '/services/blockchain-development'],
] as const

const trust = [
  ['Work you can inspect', 'Sixteen showcased projects, each with a recorded walkthrough, on the work pages.', '/work'],
  ['Try before you ask', 'Service pages carry interactive demos built on made-up data.', '/services'],
  ['Written scope first', 'After a discovery call we propose a written scope and a figure before any build starts.', null],
  ['Estimates, not promises', 'Timelines are estimates based on the agreed scope, not guarantees.', null],
] as const

export function WhoWeHelp() {
  return (
    <section id="who" className="border-t border-line">
      <div className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.32em] text-accent">
            Who we help
          </p>
          <h2 className="mt-5 max-w-3xl text-4xl font-semibold tracking-tighter md:text-5xl">
            Built for the people who own the outcome.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {audiences.map((a, i) => (
            <Reveal key={a.who} delay={i * 80}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-line bg-surface p-7">
                <div>
                  <h3 className="text-xl font-semibold tracking-tight">{a.who}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{a.need}</p>
                </div>
                <p className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                  {a.links.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      className="text-accent underline-offset-4 hover:underline"
                    >
                      {l.label}
                    </a>
                  ))}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <h3 className="mt-24 text-2xl font-semibold tracking-tight md:text-3xl">
            Problems we are brought in to solve
          </h3>
        </Reveal>
        <ul className="mt-8 grid gap-x-12 md:grid-cols-2">
          {problems.map(([problem, fix, href]) => (
            <li key={problem} className="border-t border-line py-5">
              <a href={href} className="group flex items-baseline justify-between gap-6">
                <span className="text-base text-ink">{problem}</span>
                <span className="shrink-0 text-sm text-accent group-hover:underline">{fix}</span>
              </a>
            </li>
          ))}
        </ul>

        <Reveal>
          <h3 className="mt-24 text-2xl font-semibold tracking-tight md:text-3xl">
            Why teams can trust the process
          </h3>
        </Reveal>
        <dl className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {trust.map(([title, body, href]) => (
            <div key={title} className="rounded-2xl border border-line p-6">
              <dt className="font-semibold tracking-tight">
                {href ? (
                  <a href={href} className="hover:text-accent">
                    {title}
                  </a>
                ) : (
                  title
                )}
              </dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted">{body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
