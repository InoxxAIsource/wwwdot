/*
  Structured data for /services/ai-development.

  One self-contained graph, as on the agent and mobile pages: the site's
  Organization, founder and WebSite nodes (reused), then this page's WebPage,
  Service, BreadcrumbList and FAQPage. Describes only what is visible on the
  page: no price, rating, review, certification or client is stated.
*/
import { SITE_URL } from '@/data/site'
import { jsonLdGraph } from '@/lib/schema'
import { BUILD, FAQ_ITEMS, PAGE } from '@/data/aiDev/content'

const slug = 'ai-development'
const url = `${SITE_URL}${PAGE.path}`

const offered = BUILD.groups.map((g) => g.name)

const identity = (jsonLdGraph['@graph'] as { '@type': string }[]).filter((n) => ['Organization', 'Person', 'WebSite'].includes(n['@type']))

export const aiDevGraph = {
  '@context': 'https://schema.org',
  '@graph': [
    ...identity,
    {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/services/${slug}#webpage`,
      url,
      name: PAGE.title,
      description: PAGE.description,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#org` },
      breadcrumb: { '@id': `${SITE_URL}/services/${slug}#breadcrumb` },
      inLanguage: 'en',
    },
    {
      '@type': 'Service',
      '@id': `${SITE_URL}/services/${slug}#service`,
      name: 'AI Development Services',
      serviceType: PAGE.serviceName,
      description: PAGE.description,
      provider: { '@id': `${SITE_URL}/#org` },
      areaServed: 'Worldwide',
      url,
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'AI development services',
        itemListElement: offered.map((name) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name },
        })),
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${SITE_URL}/services/${slug}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/services` },
        { '@type': 'ListItem', position: 3, name: 'AI Development Services' },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${SITE_URL}/services/${slug}#faq`,
      isPartOf: { '@id': `${SITE_URL}/services/${slug}#webpage` },
      mainEntity: FAQ_ITEMS.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ],
}
