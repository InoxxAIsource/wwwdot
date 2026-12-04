import type { Metadata } from 'next'
import { Nav } from '@/components/Nav'
import { Footer } from '@/components/Footer'
import { Faq } from '@/components/Faq'
import { Process } from '@/components/Process'
import { SITE_URL } from '@/data/site'
import { FAQ_ITEMS, PAGE, PROCESS_STEPS } from '@/data/aiAutomation'
import { AutomationHero } from '@/components/automation/Hero'
import {
  Capabilities,
  Fit,
  Industries,
  Integrations,
  NextSteps,
  Problems,
  Proof,
  WhyCustom,
} from '@/components/automation/Sections'
import { WorkflowDemo } from '@/components/automation/WorkflowDemo'
import { LeadForm } from '@/components/automation/LeadForm'
import { FloatingWhatsApp } from '@/components/automation/FloatingWhatsApp'

/*
  Paid-traffic landing page. Held out of search results and the sitemap until
  it is decided whether it should compete with the /services pages organically;
  Google Ads can still review it. Switch `robots` to index when decided.
*/
export const metadata: Metadata = {
  title: PAGE.title,
  description: PAGE.description,
  alternates: { canonical: PAGE.path },
  robots: { index: false, follow: true },
  openGraph: {
    title: `${PAGE.title} | wwwdot.dev`,
    description: PAGE.description,
    url: PAGE.path,
    type: 'website',
  },
}

const navLinks = [
  { label: 'What we build', href: '#build' },
  { label: 'How it works', href: '#workflow' },
  { label: 'Proof', href: '#proof' },
  { label: 'FAQ', href: '#faq' },
]

/* Structured data describes only what is visible on the page. */
const graph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': `${SITE_URL}${PAGE.path}#service`,
      name: 'AI automation and custom AI agent development',
      description: PAGE.description,
      serviceType: 'AI automation and custom AI agent development',
      provider: { '@id': `${SITE_URL}/#org` },
      areaServed: 'Worldwide',
      url: `${SITE_URL}${PAGE.path}`,
    },
    {
      '@type': 'FAQPage',
      '@id': `${SITE_URL}${PAGE.path}#faq`,
      mainEntity: FAQ_ITEMS.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ],
}

export default function AiAutomationPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
      <div id="top-sentinel" className="absolute top-0 h-24 w-px" aria-hidden="true" />
      <Nav navLinks={navLinks} cta={{ label: 'Discuss Your Project', href: '#enquire' }} />
      <main>
        <AutomationHero />
        <Problems />
        <Capabilities />
        <WorkflowDemo />
        <Integrations />
        <Industries />
        <Proof />
        <WhyCustom />
        <Process steps={PROCESS_STEPS} title="From first call to production" />
        <Fit />
        <NextSteps />
        <div id="faq">
          <Faq items={FAQ_ITEMS} title="Questions about AI automation, answered" />
        </div>
        <LeadForm />
      </main>
      <Footer variant="compact" />
      <FloatingWhatsApp />
    </>
  )
}
