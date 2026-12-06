/*
  Types for the AI Solutions Explorer on /ai-automation.

  Every solution here is a CAPABILITY we design and build, described with an
  illustrative workflow. Nothing in this inventory is a claim of shipped client
  work, adoption, outcomes or partnerships. Integrations are potential unless
  marked as appearing in our public portfolio (see integrationsEcosystem.ts).
*/

export type CategoryId =
  | 'sales-cx'
  | 'agents'
  | 'operations'
  | 'finance'
  | 'ecommerce'
  | 'infrastructure'

/*
  Our own assessment of how settled the application is, not a statistic.
  established: widely used in production for this task
  maturing: in real use, with results that vary by task and setup
  emerging: early; we supervise it closely and design around its limits
*/
export type Maturity = 'established' | 'maturing' | 'emerging'

export type FlagshipId = 'whatsapp' | 'sales' | 'voice' | 'support' | 'browser' | 'assistant'

/* The six stages every workflow is shown in. */
export const STAGE_LABELS = [
  'Input',
  'AI reasoning',
  'Connected tools',
  'Rules and permissions',
  'Human approval',
  'Business outcome',
] as const

export type Stages = [string, string, string, string, string, string]

export type IndustryExample = {
  label: string
  scenario: string
  /* The original five stages: tools, AI, rules, approval, actions. */
  steps: [string, string, string, string, string]
  output: { title: string; lines: string[] }
}

export type Solution = {
  id: string
  category: CategoryId
  name: string
  /* Short label for the selector rail. */
  short: string
  maturity: Maturity
  /* Optional extra sentence shown with emerging or maturing applications. */
  maturityNote?: string
  summary: string
  problems: string[]
  tasks: string[]
  integrations: string[]
  businesses: string
  customize: string[]
  controls: string[]
  reliability: string[]
  stages: Stages
  flagship?: FlagshipId
  example?: IndustryExample
}

export type Category = {
  id: CategoryId
  name: string
  short: string
  blurb: string
}
