/*
  The 15 completed service pages, grouped for the homepage, the navigation and
  the footer. One list feeds all three, so a page cannot be discoverable in one
  place and missing from another.

  `primary` marks the six areas the studio leads with. It is a presentation
  choice about emphasis, not a claim about demand.

  Lines describe what the service is, in plain words. They carry no outcome,
  figure or promise, because none can be evidenced here.
*/
export type ServiceLink = {
  href: string
  title: string
  line: string
  primary?: boolean
}

export type ServiceGroup = {
  id: string
  title: string
  intro: string
  /* Blockchain and Web3 is deliberately its own category. */
  distinct?: boolean
  items: ServiceLink[]
}

export const serviceGroups: ServiceGroup[] = [
  {
    id: 'ai',
    title: 'AI and automation',
    intro: 'Put AI to work on the repetitive, data-heavy parts of your business.',
    items: [
      {
        href: '/ai-automation',
        title: 'AI automation',
        line: 'Automate repetitive business workflows with AI.',
        primary: true,
      },
      {
        href: '/services/ai-agent-development',
        title: 'AI agent development',
        line: 'Custom agents that act on your tools and data.',
        primary: true,
      },
      {
        href: '/services/ai-saas-development',
        title: 'AI SaaS development',
        line: 'Subscription software with AI built into the product.',
        primary: true,
      },
      {
        href: '/services/ai-development',
        title: 'AI development',
        line: 'Machine learning, vision and generative AI in production.',
      },
    ],
  },
  {
    id: 'products',
    title: 'Products and software',
    intro: 'Get a first version live, or replace the tools that no longer fit.',
    items: [
      {
        href: '/services/mobile-app-development',
        title: 'Mobile app development',
        line: 'Android and iOS apps, and the business around them.',
        primary: true,
      },
      {
        href: '/services/custom-software-development',
        title: 'Custom software development',
        line: 'Systems built around how your business actually works.',
        primary: true,
      },
      {
        href: '/services/mvp-development',
        title: 'MVP development',
        line: 'A first working product to test, demo and launch.',
        primary: true,
      },
      {
        href: '/services/full-stack-development',
        title: 'Full-stack development',
        line: 'Web products, APIs and infrastructure from one team.',
      },
    ],
  },
  {
    id: 'platforms',
    title: 'Platforms and payments',
    intro: 'Products where people trade, pay and transact with each other.',
    items: [
      {
        href: '/services/marketplace-development',
        title: 'Marketplace development',
        line: 'Multi-vendor, service and B2B marketplaces.',
      },
      {
        href: '/services/payments-finance-automation',
        title: 'Payment solutions',
        line: 'Checkout, billing, refunds and reconciliation.',
      },
      {
        href: '/services/p2p-platforms',
        title: 'P2P platform development',
        line: 'Peer-to-peer trading with escrow and dispute handling.',
      },
    ],
  },
  {
    id: 'web3',
    title: 'Blockchain and Web3',
    intro:
      'A separate discipline with its own scoping. We do not give legal, regulatory or investment advice.',
    distinct: true,
    items: [
      {
        href: '/services/blockchain-development',
        title: 'Blockchain development',
        line: 'Smart contracts and on-chain systems built to be inspected.',
      },
      {
        href: '/services/defi-protocol-development',
        title: 'DeFi protocol development',
        line: 'Protocol design, simulation and testing.',
      },
      {
        href: '/services/tokenization-rwa',
        title: 'Tokenization and RWA',
        line: 'Tokenized assets with their rules built in.',
      },
      {
        href: '/services/dao-governance',
        title: 'DAO development',
        line: 'Proposals, voting, delegation and treasury controls.',
      },
    ],
  },
]

export const allServiceLinks: ServiceLink[] = serviceGroups.flatMap((g) => g.items)
