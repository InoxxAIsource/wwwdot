import type { Metadata } from 'next'
import { Nav } from '@/components/Nav'
import { Footer } from '@/components/Footer'
import { Faq } from '@/components/Faq'
import { org } from '@/data/site'
import { CONTENT, FAQ_ITEMS, PAGE } from '@/data/defi/content'
import { serviceGraph } from '@/lib/serviceSchema'
import { DefiHero } from '@/components/defi/Hero'
import { StudioLoader } from '@/components/defi/StudioLoader'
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
  { label: 'Simulator', href: '#studio' },
  { label: 'Services', href: '#services' },
  { label: 'Approach', href: '#process' },
  { label: 'Engagement', href: '#engagement' },
  { label: 'Work', href: '#work' },
  { label: 'FAQ', href: '#faq' },
]

const FORM: LeadFormConfig = {
  form: 'defi-protocol-development',
  eyebrow: 'Start the conversation',
  heading: (
    <>
      Tell us about your <span className="text-accent">protocol.</span>
    </>
  ),
  intro: 'A few sentences are enough: the mechanism, the assets involved, the network and what exists so far. We will reply by email to discuss next steps.',
  messageLabel: 'What do you want to build?',
  messagePlaceholder: 'The mechanism, assets, network and any contracts, models or interfaces that already exist.',
  messageError: 'Please tell us about the protocol you want to build.',
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
      <div id="top-sentinel" className="absolute top-0 h-24 w-px" aria-hidden="true" />
      <Nav navLinks={navLinks} cta={{ label: 'Discuss your protocol', href: '#enquire' }} />
      <main>
        <DefiHero />
        <Audience c={CONTENT} />
        <StudioFrame eyebrow="DeFi Protocol Simulator" title="Push a pool and a loan until something breaks." intro="Swap in a pool, borrow against collateral, move the price and switch safeguards on and off to see price impact, health factor and liquidation. Everything is calculated in your browser." note="All tokens, prices and pools are synthetic. No chain, price feed or wallet is used, nothing is traded and no financial exposure exists. The simulator shows mechanics, not expected returns, and is not financial advice.">
          <StudioLoader />
        </StudioFrame>
        <Coverage c={CONTENT} />
        <Scope c={CONTENT} />
        <Stack c={CONTENT} />
        <Method c={CONTENT} />
        <Engagement c={CONTENT} />
        <Work c={CONTENT} />
        <div id="faq">
          <Faq items={FAQ_ITEMS} title="Questions about DeFi protocol development" />
        </div>
        <LeadForm config={FORM} />
        <Related c={CONTENT} />
      </main>
      <Footer variant="compact" />
      <FloatingWhatsApp />
    </>
  )
}

