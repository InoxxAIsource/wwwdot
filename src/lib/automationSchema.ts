/*
  Structured data for /ai-automation.

  This route publishes its own graph and not the site-wide one, so it carries
  nothing about unrelated services. It describes only what is visible on the
  page and invents nothing: no address, rating, price, certification or review.
  The only contact detail is the public business email.
*/
import { SITE_URL, org, businessContact } from '@/data/site'
import { CAPABILITIES, FAQ_ITEMS, PAGE } from '@/data/aiAutomation'

const url = `${SITE_URL}${PAGE.path}`
const SERVICE_NAME = 'AI automation and custom AI agent development'

const offered = [
  ...CAPABILITIES.featured,
  ...CAPABILITIES.standard,
  ...CAPABILITIES.compact,
].map((c) => c.title)

export const automationGraph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#org`,
      name: org.name,
      url: SITE_URL,
      slogan: org.slogan,
      logo: `${SITE_URL}${org.logo}`,
      email: businessContact.email,
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: businessContact.email,
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: org.name,
    },
    {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: PAGE.title,
      description: PAGE.description,
      inLanguage: 'en',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${url}#service` },
      breadcrumb: { '@id': `${url}#breadcrumb` },
    },
    {
      '@type': 'Service',
      '@id': `${url}#service`,
      name: SERVICE_NAME,
      serviceType: SERVICE_NAME,
      description: PAGE.description,
      provider: { '@id': `${SITE_URL}/#org` },
      areaServed: 'Worldwide',
      url,
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: SERVICE_NAME,
        itemListElement: offered.map((name) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name },
        })),
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'AI automation' },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      isPartOf: { '@id': `${url}#webpage` },
      mainEntity: FAQ_ITEMS.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ],
}
