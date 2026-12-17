/*
  Structured data for /services/full-stack-development: the site's identity nodes
  plus this page's WebPage, Service, BreadcrumbList and FAQPage. Describes only
  what is visible; no price, rating, review or client is stated.
*/
import { SITE_URL } from '@/data/site'
import { jsonLdGraph } from '@/lib/schema'
import { SERVICES, FAQ_ITEMS, PAGE } from '@/data/fullStack/content'

const url = `${SITE_URL}${PAGE.path}`
const identity = (jsonLdGraph['@graph'] as { '@type': string }[]).filter((n) => ['Organization', 'Person', 'WebSite'].includes(n['@type']))

export const fullStackGraph = {
  '@context': 'https://schema.org',
  '@graph': [
    ...identity,
    { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: PAGE.title, description: PAGE.description, isPartOf: { '@id': `${SITE_URL}/#website` }, about: { '@id': `${SITE_URL}/#org` }, breadcrumb: { '@id': `${url}#breadcrumb` }, inLanguage: 'en' },
    {
      '@type': 'Service',
      '@id': `${url}#service`,
      name: PAGE.h1,
      serviceType: PAGE.h1,
      description: PAGE.description,
      provider: { '@id': `${SITE_URL}/#org` },
      areaServed: 'Worldwide',
      url,
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: PAGE.h1,
        itemListElement: SERVICES.layers.flatMap((l) => l.items).map((i) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: i.k } })),
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/services` },
        { '@type': 'ListItem', position: 3, name: PAGE.h1 },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      isPartOf: { '@id': `${url}#webpage` },
      mainEntity: FAQ_ITEMS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ],
}
