import type { Metadata } from 'next'
import { Nav } from '@/components/Nav'
import { Footer } from '@/components/Footer'
import { Faq } from '@/components/Faq'
import { org } from '@/data/site'
import { CONTENT, FAQ_ITEMS, PAGE } from '@/data/chain/content'
import { serviceGraph } from '@/lib/serviceSchema'
import { ChainHero } from '@/components/chain/Hero'
import { StudioLoader } from '@/components/chain/StudioLoader'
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
  { label: 'Transaction Studio', href: '#studio' },
  { label: 'Services', href: '#services' },
  { label: 'Approach', href: '#process' },
  { label: 'Engagement', href: '#engagement' },
  { label: 'Work', href: '#work' },
  { label: 'FAQ', href: '#faq' },
]

const FORM: LeadFormConfig = {
  form: 'blockchain-development',
  eyebrow: 'Start the conversation',
  heading: (
    <>
      Tell us about your <span className="text-accent">blockchain project.</span>
    </>
  ),
  intro: 'A few sentences are enough: what the system should do, which networks you have in mind and what exists so far. We will reply by email to discuss next steps.',
  messageLabel: 'What do you want to build?',
  messagePlaceholder: 'The product, the network or networks, who will use it and any contracts or code that already exist.',
  messageError: 'Please tell us about the blockchain project you want to build.',
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
      <div id="top-sentinel" className="absolute top-0 h-24 w-px" aria-hidden="true" />
      <Nav navLinks={navLinks} cta={{ label: 'Discuss your project', href: '#enquire' }} />
      <main>
        <ChainHero />
        <Audience c={CONTENT} />
        <StudioFrame eyebrow="Blockchain Transaction Studio" title="Follow one transaction from request to record." intro="Choose an action, a network and a fee, step through each stage and inject a failure to see where it is caught. It runs entirely in your browser on a made-up network." note="All data is synthetic: a made-up network, balances and fee unit. No wallet, node or real chain is contacted and nothing is signed or sent. Fees are in an invented unit and say nothing about real costs.">
          <StudioLoader />
        </StudioFrame>
        <Coverage c={CONTENT} />
        <Scope c={CONTENT} />
        <Stack c={CONTENT} />
        <Method c={CONTENT} />
        <Engagement c={CONTENT} />
        <Work c={CONTENT} />
        <div id="faq">
          <Faq items={FAQ_ITEMS} title="Questions about blockchain development" />
        </div>
        <LeadForm config={FORM} />
        <Related c={CONTENT} />
      </main>
      <Footer variant="compact" />
      <FloatingWhatsApp />
    </>
  )
}

