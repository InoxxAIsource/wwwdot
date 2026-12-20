import type { Metadata } from 'next'
import { Nav } from '@/components/Nav'
import { Footer } from '@/components/Footer'
import { Faq } from '@/components/Faq'
import { org } from '@/data/site'
import { FAQ_ITEMS, PAGE } from '@/data/aiDev/content'
import { aiDevGraph } from '@/lib/aiDevSchema'
import { AiHero } from '@/components/aiDev/Hero'
import { Approach, LabSection, Lifecycle, MidCta, Neighbours, Outcomes, Reliability, RelatedServices, WhatWeBuild } from '@/components/aiDev/Sections'
import { TechStack } from '@/components/aiDev/TechStack'
import { Portfolio } from '@/components/aiDev/Portfolio'
import { BriefBuilder } from '@/components/aiDev/BriefBuilder'
import { LeadForm, type LeadFormConfig } from '@/components/automation/LeadForm'
import { FloatingWhatsApp } from '@/components/automation/FloatingWhatsApp'

/*
  Indexed service page at its existing URL. A static route, so it takes
  precedence over the shared /services/[slug] template (which excludes this
  slug). Structured data is one self-contained graph (lib/aiDevSchema.ts).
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
    images: [{ url: org.ogImage, width: 1200, height: 630, alt: 'AI Development Services' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: fullTitle,
    description: PAGE.description,
    images: [org.ogImage],
  },
}

const navLinks = [
  { label: 'AI Lab', href: '#lab' },
  { label: 'What we build', href: '#build' },
  { label: 'Process', href: '#process' },
  { label: 'Technology', href: '#technology' },
  { label: 'Work', href: '#work' },
  { label: 'FAQ', href: '#faq' },
]

const AI_FORM: LeadFormConfig = {
  form: 'ai-development',
  eyebrow: 'Start the conversation',
  heading: (
    <>
      Tell us about the <span className="text-accent">AI project.</span>
    </>
  ),
  intro:
    'A few sentences is enough: the decision you want to improve, the data you have and where the result should be used. We will reply by email to discuss next steps.',
  messageLabel: 'What should the AI system do?',
  messagePlaceholder: 'The decision or task, the data you have, and where the result will be used.',
  messageError: 'Please tell us about the AI project you want to build.',
}

export default function AiDevelopmentPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aiDevGraph) }} />
      <div id="top-sentinel" className="absolute top-0 h-24 w-px" aria-hidden="true" />
      <Nav navLinks={navLinks} cta={{ label: 'Discuss Your AI Project', href: '#enquire' }} />
      <main>
        <AiHero />
        <Outcomes />
        <LabSection />
        <WhatWeBuild />
        <Approach />
        <Lifecycle />
        <Reliability />
        <TechStack />
        <Portfolio />
        <Neighbours />
        <MidCta />
        <div id="faq">
          <Faq items={FAQ_ITEMS} title="Questions about AI development" />
        </div>
        <BriefBuilder />
        <LeadForm config={AI_FORM} />
        <RelatedServices />
      </main>
      <Footer variant="compact" />
      <FloatingWhatsApp />
    </>
  )
}
