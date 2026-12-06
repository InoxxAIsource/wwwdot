import { CATEGORIES, DEFAULT_SOLUTION_ID, SOLUTIONS, solutionsIn } from '@/data/aiSolutions'
import { SectionHead, sectionY, wrap } from '../ui'
import { ExplorerNav } from './ExplorerNav'
import { SolutionPanel } from './SolutionPanel'

/*
  The AI Solutions Explorer. Server-rendered: every solution is in the HTML, in
  panels that are hidden except the default. ExplorerNav (a small client
  component) switches them. See ExplorerNav for the details.
*/
export function SolutionsExplorer() {
  const categories = CATEGORIES.map((c) => ({
    id: c.id,
    name: `${c.name}. ${c.blurb}`,
    short: c.short,
    count: solutionsIn(c.id).length,
  }))
  const items = SOLUTIONS.map((s) => ({
    id: s.id,
    short: s.short,
    category: s.category,
    demo: Boolean(s.flagship),
  }))

  return (
    <section id="solutions" className="border-t border-line bg-surface/40">
      <div className={`${wrap} ${sectionY}`}>
        <SectionHead
          eyebrow="AI solutions explorer"
          title="Choose an agent. See how it would work."
          intro={`${SOLUTIONS.length} AI solutions in ${CATEGORIES.length} categories, each described the same way: what it does, the workflow, the controls and what we can customise. Six have an interface demonstration.`}
        />

        <div data-explorer className="flow mt-10 grid scroll-mt-28 grid-cols-[minmax(0,1fr)] gap-5 md:mt-14 lg:grid-cols-12 lg:gap-8">
          <ExplorerNav categories={categories} items={items} defaultId={DEFAULT_SOLUTION_ID} />
          <div className="min-w-0 lg:col-span-9">
            {SOLUTIONS.map((s) => (
              <SolutionPanel key={s.id} s={s} hidden={s.id !== DEFAULT_SOLUTION_ID} />
            ))}
          </div>
        </div>
        <noscript>
          <style>{`[data-off]{display:block!important}[data-solution-panel]{margin-bottom:1.5rem}[data-explorer-nav]{display:none!important}`}</style>
        </noscript>

        <div className="mt-10 grid max-w-[78ch] gap-3 text-sm leading-relaxed text-muted">
          <p>
            Every agent here is a capability we design and build. The interface demonstrations use
            invented sample data and are illustrations, not screenshots of shipped customer
            products. Maturity labels are our own assessment of each application.
          </p>
          <p>
            Looking for the engineering view of how we build and govern agents? See{' '}
            <a
              href="/services/ai-agent-development"
              className="text-ink underline underline-offset-2 hover:text-accent"
            >
              AI agent development
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  )
}
