import type { Metadata } from 'next'
import { Nav } from '@/components/Nav'
import { Footer } from '@/components/Footer'
import { Faq } from '@/components/Faq'
import { org } from '@/data/site'
import { CONTENT, FAQ_ITEMS, PAGE } from '@/data/rwa/content'
import { serviceGraph } from '@/lib/serviceSchema'
import { RwaHero } from '@/components/rwa/Hero'
import { StudioLoader } from '@/components/rwa/StudioLoader'
import { Audience, Coverage, Engagement, Method, Related, Scope, Stack, StudioFrame, Work } from '@/components/service/Common'
import { LeadForm, type LeadFormConfig } from '@/components/automation/LeadForm'
import { FloatingWhatsApp } from '@/components/automation/FloatingWhatsApp'

/*
  Indexed service page at its existing URL; the shared /services/[slug]
  template excludes this slug.
*/
const fullTitle = `${PAGE.title} | ${org.name}`
const graph = serviceGraph(CONTENT)

export const metadata: Metadata = {
  title: PAGE.title,
  description: PAGE.description,
  alternates: { canonical: PAGE.path },
  openGraph: { type: 'website', siteName: org.name, title: fullTitle, description: PAGE.description, url: PAGE.path, images: [{ url: org.ogImage, width: 1200, height: 630, alt: PAGE.h1 }] },
  twitter: { card: 'summary_large_image', title: fullTitle, description: PAGE.description, images: [org.ogImage] },
}

const navLinks = [
  { label: 'Lifecycle Studio', href: '#studio' },
  { label: 'Services', href: '#services' },
  { label: 'Approach', href: '#process' },
  { label: 'Engagement', href: '#engagement' },
  { label: 'Work', href: '#work' },
  { label: 'FAQ', href: '#faq' },
]

const FORM: LeadFormConfig = {
  form: 'tokenization-rwa',
  eyebrow: 'Start the conversation',
  heading: (
    <>
      Tell us about your <span className="text-accent">asset platform.</span>
    </>
  ),
  intro: 'A few sentences are enough: the asset type, who the holders will be, the jurisdictions involved and whether counsel has defined the structure. We will reply by email to discuss next steps.',
  messageLabel: 'What do you want to build?',
  messagePlaceholder: 'The asset type, intended holders, jurisdictions and the state of the legal structure.',
  messageError: 'Please tell us about the platform you want to build.',
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
      <div id="top-sentinel" className="absolute top-0 h-24 w-px" aria-hidden="true" />
      <Nav navLinks={navLinks} cta={{ label: 'Discuss your platform', href: '#enquire' }} />
      <main>
        <RwaHero />
        <Audience c={CONTENT} />
        <StudioFrame eyebrow="RWA Tokenization Lifecycle Studio" title="Try to move a token. The rules decide." intro="Submit transfers between made-up investors, switch the rules on and off, distribute income and read the resulting records. It runs entirely in your browser." note="The asset, investors, balances and income are synthetic. No real property, person, wallet or transaction is involved and no financial exposure exists. This is not legal, tax or investment advice, and no regulator has approved anything shown.">
          <StudioLoader />
        </StudioFrame>
        <Coverage c={CONTENT} />
        <Scope c={CONTENT} />
        <Stack c={CONTENT} />
        <Method c={CONTENT} />
        <Engagement c={CONTENT} />
        <Work c={CONTENT} />
        <div id="faq">
          <Faq items={FAQ_ITEMS} title="Questions about tokenization" />
        </div>
        <LeadForm config={FORM} />
        <Related c={CONTENT} />
      </main>
      <Footer variant="compact" />
      <FloatingWhatsApp />
    </>
  )
}

