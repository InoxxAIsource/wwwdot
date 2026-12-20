import type { Metadata } from 'next'
import { Nav } from '@/components/Nav'
import { Footer } from '@/components/Footer'
import { Faq } from '@/components/Faq'
import { org } from '@/data/site'
import { FAQ_ITEMS, PAGE } from '@/data/aiSaas/content'
import { aiSaasGraph } from '@/lib/aiSaasSchema'
import { SaasHero } from '@/components/aiSaas/Hero'
import { Architecture, Benefits, BuildSpec, Delivery, Related, Stack, StudioSection, Work } from '@/components/aiSaas/Sections'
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
  { label: 'Product Studio', href: '#studio' },
  { label: 'What we build', href: '#build' },
  { label: 'Architecture', href: '#architecture' },
  { label: 'Process', href: '#process' },
  { label: 'Work', href: '#work' },
  { label: 'FAQ', href: '#faq' },
]

const SAAS_FORM: LeadFormConfig = {
  form: 'ai-saas-development',
  eyebrow: 'Start the conversation',
  heading: (
    <>
      Tell us about the <span className="text-accent">product.</span>
    </>
  ),
  intro: 'Who it is for, what they would pay for and what exists today. We will reply by email to discuss next steps.',
  messageLabel: 'What should your SaaS product do?',
  messagePlaceholder: 'The customer, the problem, how you expect to charge and anything already built.',
  messageError: 'Please tell us about the SaaS product you want to build.',
}

export default function AiSaasPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aiSaasGraph) }} />
      <div id="top-sentinel" className="absolute top-0 h-24 w-px" aria-hidden="true" />
      <Nav navLinks={navLinks} cta={{ label: 'Plan your SaaS', href: '#enquire' }} />
      <main>
        <SaasHero />
        <Benefits />
        <StudioSection />
        <BuildSpec />
        <Architecture />
        <Delivery />
        <Stack />
        <Work />
        <div id="faq">
          <Faq items={FAQ_ITEMS} title="Questions about SaaS development" />
        </div>
        <LeadForm config={SAAS_FORM} />
        <Related />
      </main>
      <Footer variant="compact" />
      <FloatingWhatsApp />
    </>
  )
}
