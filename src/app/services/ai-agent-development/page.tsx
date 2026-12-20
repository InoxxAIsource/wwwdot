import type { Metadata } from 'next'
import { Nav } from '@/components/Nav'
import { Footer } from '@/components/Footer'
import { Faq } from '@/components/Faq'
import { org } from '@/data/site'
import { FAQ_ITEMS, PAGE } from '@/data/agentDev/content'
import { agentGraph } from '@/lib/agentSchema'
import { AgentHero } from '@/components/agent/Hero'
import {
  Blueprint,
  Capabilities,
  Fit,
  Lifecycle,
  MidCta,
  Portfolio,
  Reliability,
  RelatedServices,
  Spectrum,
  StackMap,
  WhyCustom,
} from '@/components/agent/Sections'
import { ArchitectureStudio } from '@/components/agent/studio/ArchitectureStudio'
import { LeadForm, type LeadFormConfig } from '@/components/automation/LeadForm'
import { FloatingWhatsApp } from '@/components/automation/FloatingWhatsApp'
import { PRICE_LINE } from '@/data/agentDev/content'

/*
  Indexed service page at the existing URL. A static route, so it takes
  precedence over the shared /services/[slug] template. Structured data follows
  single-offer routes: one self-contained graph (see lib/agentSchema.ts).
*/
const fullTitle = `${PAGE.title} | ${org.name}`

export const metadata: Metadata = {
  title: PAGE.title,
  description: PAGE.description,
  alternates: { canonical: PAGE.path },
  openGraph: {
    type: 'website',
    siteName: org.name,
    title: fullTitle,
    description: PAGE.description,
    url: PAGE.path,
    images: [{ url: org.ogImage, width: 1200, height: 630, alt: 'AI Agent Development' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: fullTitle,
    description: PAGE.description,
    images: [org.ogImage],
  },
}

const navLinks = [
  { label: 'Studio', href: '#studio' },
  { label: 'Architecture', href: '#architecture' },
  { label: 'Reliability', href: '#reliability' },
  { label: 'Proof', href: '#proof' },
  { label: 'FAQ', href: '#faq' },
]

const AGENT_FORM: LeadFormConfig = {
  form: 'ai-agent-development',
  eyebrow: 'Start the conversation',
  heading: (
    <>
      Tell us about the <span className="text-accent">agent.</span>
    </>
  ),
  intro:
    'A few sentences is enough: what the agent should do, which systems it touches, and who supervises it. We will reply by email to discuss next steps.',
  note: PRICE_LINE,
  messageLabel: 'What should the agent do?',
  messagePlaceholder: 'The task, the systems and data involved, and where a person should stay in control.',
  messageError: 'Please tell us what you want the agent to do.',
}

export default function AiAgentDevelopmentPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(agentGraph) }} />
      <div id="top-sentinel" className="absolute top-0 h-24 w-px" aria-hidden="true" />
      <Nav navLinks={navLinks} cta={{ label: 'Discuss Your Agent', href: '#enquire' }} />
      <main>
        <AgentHero />
        <Spectrum />
        <Capabilities />
        <ArchitectureStudio />
        <Blueprint />
        <Reliability />
        <StackMap />
        <WhyCustom />
        <Lifecycle />
        <Portfolio />
        <MidCta />
        <Fit />
        <div id="faq">
          <Faq items={FAQ_ITEMS} title="Questions about AI agent development" />
        </div>
        <LeadForm config={AGENT_FORM} />
        <RelatedServices />
      </main>
      <Footer variant="compact" />
      <FloatingWhatsApp />
    </>
  )
}
