import type { Metadata } from 'next'
import { Nav } from '@/components/Nav'
import { Footer } from '@/components/Footer'
import { Faq } from '@/components/Faq'
import { org } from '@/data/site'
import { CONTENT, FAQ_ITEMS, PAGE } from '@/data/pay/content'
import { serviceGraph } from '@/lib/serviceSchema'
import { PayHero } from '@/components/pay/Hero'
import { StudioLoader } from '@/components/pay/StudioLoader'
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
  { label: 'Payments Console', href: '#studio' },
  { label: 'Services', href: '#services' },
  { label: 'Approach', href: '#process' },
  { label: 'Engagement', href: '#engagement' },
  { label: 'Work', href: '#work' },
  { label: 'FAQ', href: '#faq' },
]

const FORM: LeadFormConfig = {
  form: 'payments-finance-automation',
  eyebrow: 'Start the conversation',
  heading: (
    <>
      Tell us about your <span className="text-accent">payments.</span>
    </>
  ),
  intro: 'A few sentences are enough: how you take money today, your providers and countries, and where it hurts. We will reply by email to discuss next steps.',
  messageLabel: 'What do you want to build or fix?',
  messagePlaceholder: 'Your business model, payment providers, countries, billing and reconciliation pain points.',
  messageError: 'Please tell us about the payment system you want to build.',
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
      <div id="top-sentinel" className="absolute top-0 h-24 w-px" aria-hidden="true" />
      <Nav navLinks={navLinks} cta={{ label: 'Discuss your payments', href: '#enquire' }} />
      <main>
        <PayHero />
        <Audience c={CONTENT} />
        <StudioFrame eyebrow="Payments Console" title="Send a payment. See where it goes and what it leaves behind." intro="Set an amount, currency and risk signals, take a gateway down, refund, close a settlement batch and watch the ledger reconcile. A failed renewal shows how recovery works. It runs entirely in your browser." note="All customers, rates, fees and money are synthetic. No card, bank, provider or real payment is involved and nothing is sent anywhere unless you add the result to the enquiry form. The 1.5% fee and the risk scores are demonstration values, not prices or recommendations.">
          <StudioLoader />
        </StudioFrame>
        <Coverage c={CONTENT} />
        <Scope c={CONTENT} />
        <Stack c={CONTENT} />
        <Method c={CONTENT} />
        <Engagement c={CONTENT} />
        <Work c={CONTENT} />
        <div id="faq">
          <Faq items={FAQ_ITEMS} title="Questions about payment solutions" />
        </div>
        <LeadForm config={FORM} />
        <Related c={CONTENT} />
      </main>
      <Footer variant="compact" />
      <FloatingWhatsApp />
    </>
  )
}

