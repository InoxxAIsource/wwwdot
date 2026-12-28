import type { Metadata } from 'next'
import { org } from '@/data/site'
import { Nav } from '@/components/Nav'
import { SiteJsonLd } from '@/components/SiteJsonLd'
import { Hero } from '@/components/Hero'
import { StudioIntro } from '@/components/StudioIntro'
import { WhoWeHelp } from '@/components/WhoWeHelp'
import { FeaturedWork } from '@/components/FeaturedWork'
import { Process } from '@/components/Process'
import { Services } from '@/components/Services'
import { Faq } from '@/components/Faq'
import { Contact } from '@/components/Contact'
import { FloatingWhatsApp } from '@/components/automation/FloatingWhatsApp'
import { Footer } from '@/components/Footer'
import { Cursor } from '@/components/Cursor'

/*
  Scroll story:
    Hero -> Studio intro -> Who we help -> project worlds -> Services (4 groups)
    -> Process -> FAQ -> Contact

  Services and FAQ sit after the narrative rather than inside it: they carry
  the OfferCatalog and FAQPage structured data, so removing them from the page
  would drop that markup. They belong on dedicated /services and /faq routes
  next — better for the experience and better for ranking.
*/
const title = `${org.name} | AI-First Software Engineering Company`
const description =
  'AI agents, business automation, AI SaaS, AI-powered CRM and ERP, and Android and iOS apps. wwwdot.dev is an AI-first software engineering company.'

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: org.name,
    title,
    description,
    url: '/',
    locale: 'en_US',
    images: [{ url: org.ogImage, width: 1200, height: 630, alt: title }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [org.ogImage] },
}

/* Homepage wording only. The shared default in Process.tsx also renders on
   service pages that are frozen. */
const HOME_STEPS = [
  { n: '01', title: 'Discovery & scope', line: 'We define what success looks like, what ships first and what waits.' },
  { n: '02', title: 'Design & architecture', line: 'System design and data models before the build.' },
  { n: '03', title: 'Engineer & review', line: 'We build against the agreed scope, in stages you can review.' },
  { n: '04', title: 'Deploy & hand over', line: 'Launch and handover, on the terms set out in the scope.' },
]

export default function Home() {
  return (
    <>
      <SiteJsonLd />
      <div id="top-sentinel" className="absolute top-0 h-24 w-px" aria-hidden="true" />
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <StudioIntro />
        <WhoWeHelp />
        <FeaturedWork />
        <Services />
        <Process steps={HOME_STEPS} />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}
