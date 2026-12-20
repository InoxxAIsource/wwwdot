import type { Metadata } from 'next'
import { Nav } from '@/components/Nav'
import { Footer } from '@/components/Footer'
import { Faq } from '@/components/Faq'
import { org } from '@/data/site'
import { FAQ_ITEMS, PAGE } from '@/data/fullStack/content'
import { fullStackGraph } from '@/lib/fullStackSchema'
import { FullStackHero } from '@/components/fullStack/Hero'
import { Outcomes, Process, Related, Services, Shape, Stack, StudioSection, Work } from '@/components/fullStack/Sections'
import { LeadForm, type LeadFormConfig } from '@/components/automation/LeadForm'
import { FloatingWhatsApp } from '@/components/automation/FloatingWhatsApp'

/*
  Indexed service page at its existing URL; the shared /services/[slug]
  template excludes this slug.
*/
const fullTitle = `${PAGE.title} | ${org.name}`

export const metadata: Metadata = {
  title: PAGE.title,
  description: PAGE.description,
  alternates: { canonical: PAGE.path },
  openGraph: { type: 'website', siteName: org.name, title: fullTitle, description: PAGE.description, url: PAGE.path, images: [{ url: org.ogImage, width: 1200, height: 630, alt: PAGE.h1 }] },
  twitter: { card: 'summary_large_image', title: fullTitle, description: PAGE.description, images: [org.ogImage] },
}

const navLinks = [
  { label: 'Engineering Studio', href: '#studio' },
  { label: 'Services', href: '#services' },
  { label: 'Architecture', href: '#architecture' },
  { label: 'Process', href: '#process' },
  { label: 'Work', href: '#work' },
  { label: 'FAQ', href: '#faq' },
]

const FORM: LeadFormConfig = {
  form: 'full-stack-development',
  eyebrow: 'Start the conversation',
  heading: (
    <>
      Tell us what you need <span className="text-accent">engineered.</span>
    </>
  ),
  intro: 'A new product, a feature set or a system to modernise. We will reply by email to discuss next steps.',
  messageLabel: 'What should we build or fix?',
  messagePlaceholder: 'The product, its users, the current stack if there is one and what is not working.',
  messageError: 'Please tell us what you need built or fixed.',
}

export default function FullStackPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(fullStackGraph) }} />
      <div id="top-sentinel" className="absolute top-0 h-24 w-px" aria-hidden="true" />
      <Nav navLinks={navLinks} cta={{ label: 'Discuss your build', href: '#enquire' }} />
      <main>
        <FullStackHero />
        <Outcomes />
        <StudioSection />
        <Services />
        <Shape />
        <Stack />
        <Process />
        <Work />
        <div id="faq">
          <Faq items={FAQ_ITEMS} title="Questions about full-stack development" />
        </div>
        <LeadForm config={FORM} />
        <Related />
      </main>
      <Footer variant="compact" />
      <FloatingWhatsApp />
    </>
  )
}
