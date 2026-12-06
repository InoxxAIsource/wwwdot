import type { Metadata } from 'next'
import { Nav } from '@/components/Nav'
import { Footer } from '@/components/Footer'
import { Faq } from '@/components/Faq'
import { Process } from '@/components/Process'
import { org } from '@/data/site'
import { FAQ_ITEMS, PAGE, PROCESS_STEPS } from '@/data/aiAutomation'
import { automationGraph } from '@/lib/automationSchema'
import { AutomationHero } from '@/components/automation/Hero'
import {
  Fit,
  Industries,
  MidCta,
  NextSteps,
  Problems,
  Proof,
  WhyCustom,
} from '@/components/automation/Sections'
import { SolutionsExplorer } from '@/components/automation/explorer/SolutionsExplorer'
import { IntegrationEcosystem } from '@/components/automation/IntegrationEcosystem'
import { LeadForm } from '@/components/automation/LeadForm'
import { FloatingWhatsApp } from '@/components/automation/FloatingWhatsApp'

/*
  Paid-traffic landing page. Held out of search results and the sitemap until
  release is approved (switch `robots` to index then). Google Ads can still
  review a noindex page.

  Metadata is specific to this route. `alternates.canonical` resolves against
  metadataBase to https://www.wwwdot.dev/ai-automation, the address the page
  will have in production. Structured data comes from lib/automationSchema.ts,
  and the site-wide graph is not rendered here.
*/
const fullTitle = `${PAGE.title} | ${org.name}`

export const metadata: Metadata = {
  title: PAGE.title,
  description: PAGE.description,
  alternates: { canonical: PAGE.path },
  robots: { index: false, follow: true },
  openGraph: {
    type: 'website',
    siteName: org.name,
    title: fullTitle,
    description: PAGE.description,
    url: PAGE.path,
    locale: 'en_US',
    images: [{ url: org.ogImage, width: 1200, height: 630, alt: fullTitle }],
  },
  twitter: {
    card: 'summary_large_image',
    title: fullTitle,
    description: PAGE.description,
    images: [org.ogImage],
  },
}

const navLinks = [
  { label: 'Solutions', href: '#solutions' },
  { label: 'Integrations', href: '#integrations' },
  { label: 'Proof', href: '#proof' },
  { label: 'FAQ', href: '#faq' },
]


export default function AiAutomationPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(automationGraph) }}
      />
      <div id="top-sentinel" className="absolute top-0 h-24 w-px" aria-hidden="true" />
      <Nav navLinks={navLinks} cta={{ label: 'Discuss Your Project', href: '#enquire' }} />
      <main>
        <AutomationHero />
        <Problems />
        <SolutionsExplorer />
        <IntegrationEcosystem />
        <Industries />
        <Proof />
        <MidCta />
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
