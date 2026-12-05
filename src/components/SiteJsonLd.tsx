import { jsonLdGraph } from '@/lib/schema'

/*
  The site-wide structured data: Organization, services, projects and the
  homepage FAQ.

  It used to live in the root layout, so every route inherited it, including
  pages that describe a single offer. Each page that should carry it now renders
  this component; routes that describe something narrower (such as
  /ai-automation) publish their own graph instead. A new page that should carry
  the site-wide graph needs this component added.

  Server-rendered, so crawlers and LLM fetchers read it without JavaScript.
*/
export function SiteJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph) }}
    />
  )
}
