import { SectionHead, Tag, sectionY, wrap } from '@/components/automation/ui'
import { StudioClient } from './StudioClient'

/* Signature section. Heading is server-rendered; the workbench is a small client
   component whose first render is a complete sample run. */
export function ArchitectureStudio() {
  return (
    <section id="studio" className="border-t border-line bg-surface">
      <div className={`${wrap} ${sectionY}`}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead
            eyebrow="Agent Architecture Studio"
            title="Watch an agent run, then break it"
            intro="Pick a request, step through the architecture, and inject a failure. See where the controls act: retries, isolation, scoped permissions, approvals and cost caps."
          />
          <Tag strong>Illustrative simulation</Tag>
        </div>
        <div className="mt-10">
          <StudioClient />
        </div>
      </div>
    </section>
  )
}
