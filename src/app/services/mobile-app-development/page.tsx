import type { Metadata } from 'next'
import { Nav } from '@/components/Nav'
import { Footer } from '@/components/Footer'
import { Faq } from '@/components/Faq'
import { org } from '@/data/site'
import { FAQ_ITEMS, PAGE, PRICE_LINE, PRICE_NOTE } from '@/data/mobileDev/content'
import { mobileGraph } from '@/lib/mobileSchema'
import { MobileHero } from '@/components/mobile/Hero'
import { MidCta, Platforms, Process, Proof, RelatedServices, WhatWeBuild } from '@/components/mobile/Sections'
import { TechEcosystem } from '@/components/mobile/TechEcosystem'
import { BriefBuilder } from '@/components/mobile/BriefBuilder'
import { ProductStudio } from '@/components/mobile/studio/ProductStudio'
import { LeadForm, type LeadFormConfig } from '@/components/automation/LeadForm'
import { FloatingWhatsApp } from '@/components/automation/FloatingWhatsApp'

/*
  Indexed service page. A static route, so it takes precedence over the shared
  /services/[slug] template (which excludes this slug). Structured data is one
  self-contained graph (see lib/mobileSchema.ts).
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
    images: [{ url: org.ogImage, width: 1200, height: 630, alt: 'Mobile App Development' }],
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
  { label: 'Platforms', href: '#platforms' },
  { label: 'What we build', href: '#build' },
  { label: 'Proof', href: '#proof' },
  { label: 'Technology', href: '#technology' },
  { label: 'Process', href: '#process' },
  { label: 'FAQ', href: '#faq' },
]

const MOBILE_FORM: LeadFormConfig = {
  form: 'mobile-app-development',
  eyebrow: 'Start the conversation',
  heading: (
    <>
      Tell us about the <span className="text-accent">app.</span>
    </>
  ),
  intro:
    'A few sentences is enough: who uses the app, what it should do and which systems it connects to. We will reply by email to discuss next steps.',
  note: `${PRICE_LINE} ${PRICE_NOTE}`,
  messageLabel: 'What should the app do?',
  messagePlaceholder: 'Who uses it, the main things they do, and any backend, dashboard or integrations it needs.',
  messageError: 'Please tell us about the app you want to build.',
}

export default function MobileAppDevelopmentPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(mobileGraph) }} />
      <div id="top-sentinel" className="absolute top-0 h-24 w-px" aria-hidden="true" />
      <Nav navLinks={navLinks} cta={{ label: 'Discuss Your App', href: '#enquire' }} />
      <main>
        <MobileHero />
        <Platforms />
        <ProductStudio />
        <WhatWeBuild />
        <Proof />
        <TechEcosystem />
        <MidCta />
        <Process />
        <div id="faq">
          <Faq items={FAQ_ITEMS} title="Questions about mobile app development" />
        </div>
        <BriefBuilder />
        <LeadForm config={MOBILE_FORM} />
        <RelatedServices />
      </main>
      <Footer variant="compact" />
      <FloatingWhatsApp />
    </>
  )
}
