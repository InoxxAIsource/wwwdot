import type { Metadata } from 'next'
import { Nav } from '@/components/Nav'
import { Footer } from '@/components/Footer'
import { Faq } from '@/components/Faq'
import { org } from '@/data/site'
import { FAQ_ITEMS, PAGE } from '@/data/mvp/content'
import { mvpGraph } from '@/lib/mvpSchema'
import { MvpHero } from '@/components/mvp/Hero'
import { Engagement, Method, Outcomes, Related, Scope, Services, Stack, StudioSection, Work } from '@/components/mvp/Sections'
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
  { label: 'Launch Studio', href: '#studio' },
  { label: 'Services', href: '#services' },
  { label: 'Approach', href: '#process' },
  { label: 'Engagement', href: '#engagement' },
  { label: 'Work', href: '#work' },
  { label: 'FAQ', href: '#faq' },
]

const FORM: LeadFormConfig = {
  form: 'mvp-development',
  eyebrow: 'Start the conversation',
  heading: (
    <>
      Tell us about your <span className="text-accent">product idea.</span>
    </>
  ),
  intro: 'A few sentences are enough: who it is for, the problem and what exists so far, even a sketch. We will reply by email to discuss next steps.',
  messageLabel: 'What do you want to build?',
  messagePlaceholder: 'The idea, who it is for, what exists today and anything you are unsure about.',
  messageError: 'Please tell us about the product you want to build.',
}

export default function MvpPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(mvpGraph) }} />
      <div id="top-sentinel" className="absolute top-0 h-24 w-px" aria-hidden="true" />
      <Nav navLinks={navLinks} cta={{ label: 'Plan your MVP', href: '#enquire' }} />
      <main>
        <MvpHero />
        <Outcomes />
        <StudioSection />
        <Services />
        <Scope />
        <Stack />
        <Method />
        <Engagement />
        <Work />
        <div id="faq">
          <Faq items={FAQ_ITEMS} title="Questions about MVP development" />
        </div>
        <LeadForm config={FORM} />
        <Related />
      </main>
      <Footer variant="compact" />
      <FloatingWhatsApp />
    </>
  )
}
