/*
  Structured data for the dedicated service pages that share the section
  library: the site's identity nodes plus WebPage, Service, BreadcrumbList and
  FAQPage for one page. Describes only what is visible; no price, rating,
  review or client is stated.
*/
import { SITE_URL } from '@/data/site'
import { jsonLdGraph } from '@/lib/schema'
import type { ServiceContent } from '@/components/service/Common'

const identity = (jsonLdGraph['@graph'] as { '@type': string }[]).filter((n) => ['Organization', 'Person', 'WebSite'].includes(n['@type']))

export function serviceGraph(c: ServiceContent) {
  const url = `${SITE_URL}${c.page.path}`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      ...identity,
      { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: c.page.title, description: c.page.description, isPartOf: { '@id': `${SITE_URL}/#website` }, about: { '@id': `${SITE_URL}/#org` }, breadcrumb: { '@id': `${url}#breadcrumb` }, inLanguage: 'en' },
      {
        '@type': 'Service', '@id': `${url}#service`, name: c.page.h1, serviceType: c.page.h1, description: c.page.description, provider: { '@id': `${SITE_URL}/#org` }, areaServed: 'Worldwide', url,
        hasOfferCatalog: { '@type': 'OfferCatalog', name: c.page.h1, itemListElement: c.coverage.groups.flatMap((g) => g.items).map((i) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: i.k } })) },
      },
      { '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL }, { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/services` }, { '@type': 'ListItem', position: 3, name: c.page.h1 }] },
      { '@type': 'FAQPage', '@id': `${url}#faq`, isPartOf: { '@id': `${url}#webpage` }, mainEntity: c.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    ],
  }
}
