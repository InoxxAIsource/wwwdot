# Service route inventory

As of 2026-12-18, branch `feat/paid-traffic-foundations`. Production (`main`, c786307) has only `/services` and the shared `/services/[slug]` template; none of the dedicated pages below is live yet. All 15 service pages are now dedicated pages; none is left on the shared template.

## Frozen (approved; do not modify)

| Route | Page | Frozen at |
| --- | --- | --- |
| `/ai-automation` | AI Automation (paid landing page, noindex) | aa602a0 |
| `/services/ai-agent-development` | AI Agent Development | aa602a0 |
| `/services/mobile-app-development` | Mobile App Development | aa602a0 |
| `/services/ai-development` | AI Development Services | 8f3a0da |

## Built, awaiting the owner's visual approval (not frozen)

| Route | Page | Demonstration | Commit |
| --- | --- | --- | --- |
| `/services/ai-saas-development` | AI SaaS Development | Product Studio | b4f7165 |
| `/services/custom-software-development` | Custom Software Development | Business Software Studio | 8f30101 |
| `/services/full-stack-development` | Full-Stack Development | Engineering Studio | 56e0a71 |
| `/services/mvp-development` | MVP Development for Startups | MVP Launch Studio | d029fa6 |
| `/services/blockchain-development` | Blockchain Development | Transaction Studio | 20cb1ef |
| `/services/defi-protocol-development` | DeFi Protocol Development | Protocol Simulator | 20cb1ef |
| `/services/tokenization-rwa` | Tokenization & RWA Systems | Lifecycle Studio | 20cb1ef |
| `/services/p2p-platforms` | P2P Platform Development | Trade Desk | Batch 2 |
| `/services/payments-finance-automation` | Payment Solutions | Payments Console | Batch 2 |
| `/services/marketplace-development` | Marketplace Development | Marketplace Planner | Batch 2 |
| `/services/dao-governance` | DAO Development | Governance Simulator | Batch 2 |

Freeze each only after the owner's explicit visual approval. None of these eleven has been approved yet.

## Remaining on the shared template

None. `/services` is the directory page, not a service page.

## Homepage (2026-12-18)

The homepage now groups all 15 completed pages in four sections (AI and automation, Products and software, Platforms and payments, Blockchain and Web3), in a services menu in the navigation and in the footer. The grouping lives in `src/data/serviceGroups.ts`. `/ai-automation` is a paid landing page and stays `noindex`. No service page was edited.
