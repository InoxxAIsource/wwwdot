import type { Metadata } from 'next'
import { Nav } from '@/components/Nav'
import { Footer } from '@/components/Footer'
import { Faq } from '@/components/Faq'
import { org } from '@/data/site'
import { CONTENT, FAQ_ITEMS, PAGE } from '@/data/dao/content'
import { serviceGraph } from '@/lib/serviceSchema'
import { DaoHero } from '@/components/dao/Hero'
import { StudioLoader } from '@/components/dao/StudioLoader'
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
  form: 'dao-governance',
  eyebrow: 'Start the conversation',
  heading: (
    <>
      Tell us about your <span className="text-accent">DAO.</span>
    </>
  ),
  intro: 'A few sentences are enough: who the members are, what they decide and how funds should be controlled. We will reply by email to discuss next steps.',
  messageLabel: 'What do you want to build?',
  messagePlaceholder: 'The community, what it decides, the network, the treasury and any existing contracts or tools.',
  messageError: 'Please tell us about the DAO you want to build.',
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
      <div id="top-sentinel" className="absolute top-0 h-24 w-px" aria-hidden="true" />
      <Nav navLinks={navLinks} cta={{ label: 'Discuss your DAO', href: '#enquire' }} />
      <main>
        <DaoHero />
        <Audience c={CONTENT} />
        <StudioFrame eyebrow="Governance Simulator" title="Cast the votes. See whether a proposal can be carried out." intro="Change the rules, delegate voting power, vote as the members and collect signatures from the signers. The proposal only executes when the rules say it can. It runs entirely in your browser." note="All members, balances, signers and the treasury are synthetic. No wallet, token or chain is involved and nothing is sent anywhere unless you add the result to the enquiry form. This is not legal or financial advice.">
          <StudioLoader />
        </StudioFrame>
        <Coverage c={CONTENT} />
        <Scope c={CONTENT} />
        <Stack c={CONTENT} />
        <Method c={CONTENT} />
        <Engagement c={CONTENT} />
        <Work c={CONTENT} />
        <div id="faq">
          <Faq items={FAQ_ITEMS} title="Questions about DAO development" />
        </div>
        <LeadForm config={FORM} />
        <Related c={CONTENT} />
      </main>
      <Footer variant="compact" />
      <FloatingWhatsApp />
    </>
  )
}

