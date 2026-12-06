/*
  Structured data for /services/ai-agent-development.

  One self-contained graph, like the other single-offer routes: the site's own
  Organization, founder and WebSite nodes (reused, so identity stays consistent),
  then this page. The homepage FAQPage, WebPage and the other services are NOT
  included, so the page carries exactly one FAQPage and one Service. The Service
  keeps the @id the shared service template would have produced.
  Describes only what is visible on the page: no price, rating, review,
  certification or client is stated.
*/
import { SITE_URL } from '@/data/site'
import { jsonLdGraph } from '@/lib/schema'
import { CLASSES, FAQ_ITEMS, PAGE, PLATFORM } from '@/data/agentDev/content'

const slug = 'ai-agent-development'
const url = `${SITE_URL}${PAGE.path}`

const offered = [...CLASSES.rows.map((r) => r.name), ...PLATFORM.items.map((i) => i.name)]

const identity = (jsonLdGraph['@graph'] as { '@type': string }[]).filter((n) => ['Organization', 'Person', 'WebSite'].includes(n['@type']))

export const agentGraph = {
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
      name: 'AI Agent Development',
      serviceType: PAGE.serviceName,
      description: PAGE.description,
      provider: { '@id': `${SITE_URL}/#org` },
      areaServed: 'Worldwide',
      url,
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'AI agent development',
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
        { '@type': 'ListItem', position: 3, name: 'AI Agent Development' },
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
