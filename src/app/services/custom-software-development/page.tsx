import type { Metadata } from 'next'
import { Nav } from '@/components/Nav'
import { Footer } from '@/components/Footer'
import { Faq } from '@/components/Faq'
import { org } from '@/data/site'
import { FAQ_ITEMS, PAGE } from '@/data/customSoftware/content'
import { customSoftwareGraph } from '@/lib/customSoftwareSchema'
import { SoftwareHero } from '@/components/customSoftware/Hero'
import { Architecture, Benefits, Coverage, Process, Related, StudioSection, Work } from '@/components/customSoftware/Sections'
import { LeadForm, type LeadFormConfig } from '@/components/automation/LeadForm'
import { FloatingWhatsApp } from '@/components/automation/FloatingWhatsApp'

const fullTitle = `${PAGE.title} | ${org.name}`

export const metadata: Metadata = {
  title: PAGE.title,
  description: PAGE.description,
  alternates: { canonical: PAGE.path },
  openGraph: { type: 'website', siteName: org.name, title: fullTitle, description: PAGE.description, url: PAGE.path, images: [{ url: org.ogImage, width: 1200, height: 630, alt: PAGE.h1 }] },
  twitter: { card: 'summary_large_image', title: fullTitle, description: PAGE.description, images: [org.ogImage] },
}

const navLinks = [
  { label: 'Software Studio', href: '#studio' },
  { label: 'What we build', href: '#build' },
  { label: 'Architecture', href: '#architecture' },
  { label: 'Process', href: '#process' },
  { label: 'Work', href: '#work' },
  { label: 'FAQ', href: '#faq' },
]

const FORM: LeadFormConfig = {
  form: 'custom-software-development',
  eyebrow: 'Start the conversation',
  heading: (
    <>
      Tell us how your business <span className="text-accent">runs today.</span>
    </>
  ),
  intro: 'The process that hurts most, the tools you use now and who needs access. We will reply by email to discuss next steps.',
  messageLabel: 'What should the system do?',
  messagePlaceholder: 'Your industry, the workflow to fix, current tools and rough number of users.',
  messageError: 'Please tell us about the system you want to build.',
}

export default function CustomSoftwarePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(customSoftwareGraph) }} />
      <div id="top-sentinel" className="absolute top-0 h-24 w-px" aria-hidden="true" />
      <Nav navLinks={navLinks} cta={{ label: 'Discuss your system', href: '#enquire' }} />
      <main>
        <SoftwareHero />
        <Benefits />
        <StudioSection />
        <Coverage />
        <Architecture />
        <Process />
        <Work />
        <div id="faq">
          <Faq items={FAQ_ITEMS} title="Questions about custom software" />
        </div>
        <LeadForm config={FORM} />
        <Related />
      </main>
      <Footer variant="compact" />
      <FloatingWhatsApp />
    </>
  )
}
