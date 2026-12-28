/*
  Plain wa.me links: no third-party widget or script.
  Returns null for a missing or malformed number, so nothing renders.
*/
export function buildWhatsAppUrl(number: string, message: string): string | null {
  const compact = number.replace(/[\s().-]/g, '').replace(/^\+/, '')
  /* International numbers: country code first (never 0), 8 to 15 digits. */
  if (!/^[1-9]\d{7,14}$/.test(compact)) return null
  return `https://wa.me/${compact}?text=${encodeURIComponent(message)}`
}

/* Prefilled text per service page, keyed by its enquiry form. */
const SERVICE_SUBJECTS: Record<string, string> = {
  'ai-automation': 'automating a business process',
  'ai-agent-development': 'an AI agent for my business',
  'ai-saas-development': 'building an AI SaaS product',
  'ai-development': 'an AI development project',
  'mobile-app-development': 'an Android and iOS app',
  'custom-software-development': 'custom software, such as a CRM or ERP',
  'full-stack-development': 'a web application',
  'mvp-development': 'building an MVP',
  'blockchain-development': 'a blockchain project',
  'defi-protocol-development': 'a DeFi protocol',
  'tokenization-rwa': 'a tokenization platform',
  'p2p-platforms': 'a P2P platform',
  'payments-finance-automation': 'a payment system',
  'marketplace-development': 'a marketplace',
  'dao-governance': 'a DAO',
}

/* Which service a page is about, from its address: 'home', a service's form key,
   or undefined for every other page. */
export function serviceFromPath(path: string): string | undefined {
  if (path === '/') return 'home'
  const slug = path === '/ai-automation' ? 'ai-automation' : /^\/services\/([^/]+)$/.exec(path)?.[1]
  return slug && slug in SERVICE_SUBJECTS ? slug : undefined
}

export function whatsAppMessage(service: string | undefined, fallback: string) {
  const subject = service ? SERVICE_SUBJECTS[service] : undefined
  return subject ? `Hi, I found wwwdot.dev and I’d like to discuss ${subject}.` : fallback
}
