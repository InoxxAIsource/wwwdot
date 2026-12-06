import type { Category, CategoryId, Solution } from './types'
import { AGENTS, SALES_CX } from './salesAndAgents'
import { FINANCE, OPERATIONS } from './operationsAndFinance'
import { ECOMMERCE, INFRASTRUCTURE } from './ecommerceAndInfrastructure'

export * from './types'

export const CATEGORIES: Category[] = [
  {
    id: 'sales-cx',
    name: 'Sales, marketing and customer experience',
    short: 'Sales and customers',
    blurb: 'Agents that talk to your customers and prospects, and keep your sales records straight.',
  },
  {
    id: 'agents',
    name: 'AI assistants and autonomous agents',
    short: 'Assistants and agents',
    blurb: 'Assistants and agents that work for your team: reading, researching, operating tools.',
  },
  {
    id: 'operations',
    name: 'Business and enterprise operations',
    short: 'Operations',
    blurb: 'Automation for documents, email, approvals and sector workflows.',
  },
  {
    id: 'finance',
    name: 'Financial operations and research',
    short: 'Finance',
    blurb: 'Accounting, reconciliation, research and reporting for finance teams.',
  },
  {
    id: 'ecommerce',
    name: 'E-commerce and digital business',
    short: 'E-commerce',
    blurb: 'Shopping, orders, stock and market intelligence for online businesses.',
  },
  {
    id: 'infrastructure',
    name: 'Advanced agent infrastructure',
    short: 'Agent infrastructure',
    blurb: 'The tools, controls and monitoring that make agents dependable in production.',
  },
]

export const SOLUTIONS: Solution[] = [
  ...SALES_CX,
  ...AGENTS,
  ...OPERATIONS,
  ...FINANCE,
  ...ECOMMERCE,
  ...INFRASTRUCTURE,
]

export const DEFAULT_SOLUTION_ID = 'whatsapp-agent'

export const solutionsIn = (id: CategoryId) => SOLUTIONS.filter((s) => s.category === id)
export const solutionById = (id: string) => SOLUTIONS.find((s) => s.id === id)

export const MATURITY_LABEL = {
  established: 'Established application',
  maturing: 'Maturing application',
  emerging: 'Emerging technology',
} as const
