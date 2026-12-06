import type { ReactNode } from 'react'
import { Plus } from 'lucide-react'
import { MATURITY_LABEL, type Solution } from '@/data/aiSolutions'
import { BUSINESS_VIEW } from '@/data/aiSolutions/businessView'
import { COMPOSITIONS } from './compositions'
import { Pipeline } from './Pipeline'
import { ArrowIcon, Tag, primaryBtn } from '../ui'

function Disclosure({
  title,
  open = false,
  children,
}: {
  title: string
  open?: boolean
  children: ReactNode
}) {
  return (
    <details open={open} className="group border-t border-ink/10 py-4">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-md font-semibold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent [&::-webkit-details-marker]:hidden">
        {title}
        <Plus
          size={18}
          strokeWidth={1.75}
          aria-hidden="true"
          className="shrink-0 text-accent transition-transform duration-300 group-open:rotate-45"
        />
      </summary>
      <div className="mt-3 text-sm leading-relaxed text-muted">{children}</div>
    </details>
  )
}

const List = ({ items }: { items: string[] }) => (
  <ul className="grid gap-2">
    {items.map((t) => (
      <li key={t} className="flex gap-3">
        <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-accent" />
        {t}
      </li>
    ))}
  </ul>
)

/*
  One solution: name, maturity, what it does, the interface composition (for the
  six flagship agents) or the workflow as the main visual, then the detail in
  native <details> blocks. Server-rendered, so all of it is in the HTML.
*/
export function SolutionPanel({ s, hidden }: { s: Solution; hidden: boolean }) {
  const Composition = s.flagship ? COMPOSITIONS[s.flagship] : null
  const view = BUSINESS_VIEW[s.id]

  return (
    <div
      id={`solution-${s.id}`}
      role="tabpanel"
      aria-labelledby={`tab-${s.id}`}
      data-solution-panel={s.id}
      data-off={hidden ? '' : undefined}
      className="scroll-mt-28"
    >
      <article className="overflow-hidden rounded-2xl border border-ink/15 bg-bg">
        <header className="flex flex-wrap items-center gap-3 border-b border-ink/10 bg-surface px-4 py-3 md:px-6">
          <span aria-hidden="true" className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-ink/25" />
            <span className="size-2.5 rounded-full bg-ink/25" />
            <span className="size-2.5 rounded-full bg-accent/70" />
          </span>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/70">
            Agent · {s.short}
          </p>
          <span className="ml-auto flex flex-wrap items-center gap-2">
            <Tag strong>{MATURITY_LABEL[s.maturity]}</Tag>
            <Tag strong>Illustrative</Tag>
          </span>
        </header>

        <div className="p-5 md:p-8">
          <h3 className="text-2xl font-semibold leading-tight tracking-tight md:text-3xl">{s.name}</h3>
          <p className="mt-4 max-w-[62ch] text-lg leading-relaxed text-ink md:text-xl">{view.plain}</p>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-ink/15 bg-surface p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">In your business</p>
              <p className="mt-2 leading-relaxed text-ink/90">{view.scenario}</p>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/70">
                Illustrative scenario, not a client case
              </p>
            </div>
            <div className="rounded-xl border border-accent/40 bg-accent-soft p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">The outcome</p>
              <p className="mt-2 leading-relaxed text-ink">{s.stages[5]}</p>
              <p className="mt-3 border-t border-accent/30 pt-3 text-sm text-ink/90">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">Where a person decides </span>
                {s.stages[4]}
              </p>
            </div>
          </div>
          {s.maturityNote && (
            <p className="mt-4 max-w-[68ch] rounded-lg border border-accent/30 bg-accent-soft px-4 py-3 text-sm leading-relaxed text-ink/90">
              {s.maturityNote}
            </p>
          )}

          {Composition ? (
            <div className="mt-8">
              <Composition />
              <Pipeline stages={s.stages} compact />
            </div>
          ) : (
            <div className="mt-8 rounded-xl border border-ink/15 bg-surface p-5 md:p-7">
              <p className="mb-6 font-mono text-[10px] uppercase tracking-[0.2em] text-ink/70">
                How it works · example workflow · illustrative
              </p>
              <Pipeline stages={s.stages} />
            </div>
          )}

          <div className="mt-8 grid gap-x-10 lg:grid-cols-2">
            <Disclosure title="Business problems it solves" open>
              <List items={s.problems} />
            </Disclosure>
            <Disclosure title="Example tasks" open>
              <List items={s.tasks} />
            </Disclosure>
            <Disclosure title="Human approval and operational controls" open>
              <List items={s.controls} />
            </Disclosure>
            <Disclosure title="Target businesses">
              <p>{s.businesses}</p>
            </Disclosure>
            <Disclosure title="Technical summary">
              <p>{s.summary}</p>
            </Disclosure>
            <Disclosure title="Potential integrations">
              <ul className="flex flex-wrap gap-2">
                {s.integrations.map((t) => (
                  <li key={t} className="rounded-full border border-ink/20 px-3 py-1 text-[13px] text-ink">
                    {t}
                  </li>
                ))}
              </ul>
              <p className="mt-3">
                Potential only: connection depends on the system’s API and the scope of the project.
              </p>
            </Disclosure>
            <Disclosure title="What we can customise">
              <List items={s.customize} />
            </Disclosure>
            <Disclosure title="Monitoring and reliability">
              <List items={s.reliability} />
            </Disclosure>
            {s.example && (
              <Disclosure title={`Industry example: ${s.example.label}`}>
                <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/70">
                  {s.example.scenario} · illustrative, not a client deployment
                </p>
                <List items={s.example.steps} />
                <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/70">
                  Example output · {s.example.output.title}
                </p>
                <div className="mt-2">
                  <List items={s.example.output.lines} />
                </div>
              </Disclosure>
            )}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-ink/10 pt-6">
            <a href="#enquire" data-cursor="hover" data-prefill={s.name} className={primaryBtn}>
              Discuss this agent
              <ArrowIcon />
            </a>
            <p className="max-w-[46ch] text-sm text-muted">
              Tell us about your workflow. We will scope what can be automated, integrated or built.
            </p>
          </div>
        </div>
      </article>
    </div>
  )
}
