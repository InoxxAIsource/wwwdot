import type { Basis } from '@/data/integrationsEcosystem'
import { MODEL_DEVELOPERS, MODEL_DISCLAIMER, MODEL_HOSTING, type ModelItem } from '@/data/modelEcosystem'

/*
  Technology map for /services/ai-agent-development, as layers of an agent stack.

  Same three bases as the /ai-automation ecosystem:
    portfolio       appears in our own public projects or demos
    infrastructure  development and infrastructure experience; NOT a claim of a
                    specific previous AI-agent integration for any client
    potential       an option we can evaluate or use, depending on the project

  Agent frameworks (LangGraph, OpenAI Agents SDK, Claude Agent SDK, CrewAI,
  AutoGen, LlamaIndex and the like) are POTENTIAL. We do not claim to have shipped
  with them. Official logos only for brands in brandAssets.ts; no external
  requests, no partnership claims.
*/

export type StackItem = { name: string; basis: Basis; what?: string; kind?: string; brand?: string }
export type StackLayer = { id: string; name: string; note: string; items: StackItem[] }

const fromModel = (m: ModelItem): StackItem => ({ name: m.name, basis: m.basis, what: m.family, kind: m.kind, brand: m.brand })
const p = (name: string, what?: string): StackItem => ({ name, basis: 'portfolio', what })
const i = (name: string, what?: string): StackItem => ({ name, basis: 'infrastructure', what })
const o = (name: string, what?: string): StackItem => ({ name, basis: 'potential', what })

export const STACK = {
  eyebrow: 'Technology',
  title: 'The agent stack, layer by layer',
  intro:
    'We choose per project and stay provider-neutral. The label on each name says how we know it, so you can weigh it accordingly.',
  legend: `${MODEL_DISCLAIMER} Framework and tool names describe what can be used. Frameworks listed as potential are options we evaluate, not previous deliveries. Official logos appear only where the owner publishes them for use.`,
  layers: [
    {
      id: 'interface',
      name: 'Interfaces',
      note: 'Where people see and steer the agent.',
      items: [p('Next.js'), p('React'), p('WebSocket', 'Live agent state'), p('D3.js', 'Network views'), o('Slack and Teams'), o('Embedded SaaS UI')],
    },
    {
      id: 'orchestration',
      name: 'Orchestration',
      note: 'Plans, state and control flow. Custom orchestration is used where a framework gets in the way.',
      items: [
        p('Custom orchestration', 'Built for our own projects'),
        o('LangGraph'),
        o('OpenAI Agents SDK'),
        o('Claude Agent SDK'),
        o('CrewAI'),
        o('AutoGen'),
        o('LlamaIndex'),
      ],
    },
    {
      id: 'models',
      name: 'Models',
      note: 'Routed behind one layer, so models can be compared and swapped.',
      items: MODEL_DEVELOPERS.map(fromModel),
    },
    {
      id: 'hosting',
      name: 'Model hosting and inference',
      note: 'Where the models run: managed hosting, inference providers, a gateway, or locally.',
      items: MODEL_HOSTING.map(fromModel),
    },
    {
      id: 'tools',
      name: 'Tools and protocols',
      note: 'How agents reach your systems.',
      items: [p('MCP servers', 'Model Context Protocol'), o('REST and GraphQL'), o('Webhooks'), o('OAuth and API keys'), o('Playwright', 'Sandboxed browsers')],
    },
    {
      id: 'memory',
      name: 'Memory and data',
      note: 'What the agent remembers and retrieves.',
      items: [p('PostgreSQL'), p('Supabase'), p('Vector memory', 'Embeddings and retrieval'), i('Redis', 'Caching, queues, rate limiting'), o('MongoDB'), o('Data warehouses')],
    },
    {
      id: 'infra',
      name: 'Infrastructure',
      note: 'Where it runs. Deployed where you need it, including your own cloud account.',
      items: [i('AWS'), i('Vercel'), o('Google Cloud'), o('Microsoft Azure'), o('Docker and Kubernetes'), o('Task queues and workers')],
    },
    {
      id: 'quality',
      name: 'Evaluation and observability',
      note: 'How quality and behaviour are measured and explained.',
      items: [o('Evaluation harnesses'), o('Trace and log pipelines'), o('Cost metering'), o('Alerting')],
    },
  ] as StackLayer[],
}
