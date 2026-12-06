/*
  AI model developers, and the infrastructure that serves them, shared by
  /ai-automation and /services/ai-agent-development.

  Classification (basis) follows the site's three levels:
    portfolio       appears in our own public case studies or demos
    infrastructure  development and infrastructure experience, not a claim of a
                    specific previous AI-agent integration for any client
    potential       something we can use or evaluate depending on project needs

  Newly listed names are NOT claimed as previously implemented technologies.
  `kind` separates model developers from inference providers, hosting
  infrastructure and local tooling. `brand` points at the shared registry
  (brandAssets.ts); a name without a brand is a typographic tile.
*/
import type { Basis } from './integrationsEcosystem'

export type ModelKind =
  | 'Model developer'
  | 'Inference provider'
  | 'Model hub and inference'
  | 'Managed hosting'
  | 'Cloud hosting'
  | 'Model gateway'
  | 'Local model tooling'

export type ModelItem = {
  name: string
  /* Model family or product line, shown under the name */
  family?: string
  kind: ModelKind
  basis: Basis
  brand?: string
}

const dev = (name: string, family: string | undefined, basis: Basis, brand?: string): ModelItem => ({ name, family, kind: 'Model developer', basis, brand })

export const MODEL_DEVELOPERS: ModelItem[] = [
  dev('OpenAI', 'GPT', 'portfolio', 'openai'),
  dev('Anthropic', 'Claude', 'portfolio'),
  dev('Google', 'Gemini', 'portfolio'),
  dev('xAI', 'Grok', 'portfolio'),
  dev('DeepSeek', 'DeepSeek models', 'portfolio'),
  dev('Meta', 'Llama', 'potential'),
  dev('Mistral AI', 'Mistral models', 'potential'),
  dev('Alibaba', 'Qwen', 'potential'),
  dev('Cohere', 'Command', 'potential'),
  dev('Perplexity', 'Sonar', 'potential', 'perplexity'),
  dev('Moonshot AI', 'Kimi', 'potential'),
  dev('Z.ai', 'GLM', 'potential'),
]

export const MODEL_HOSTING: ModelItem[] = [
  { name: 'AWS Bedrock', family: 'Managed model hosting', kind: 'Managed hosting', basis: 'potential' },
  { name: 'Microsoft Azure', family: 'Cloud model hosting', kind: 'Cloud hosting', basis: 'potential' },
  { name: 'Hugging Face', family: 'Hub and inference', kind: 'Model hub and inference', basis: 'potential', brand: 'huggingface' },
  { name: 'Groq', family: 'Inference provider', kind: 'Inference provider', basis: 'potential' },
  { name: 'Together AI', family: 'Open-model inference', kind: 'Inference provider', basis: 'potential', brand: 'togetherai' },
  { name: 'Fireworks AI', family: 'Inference provider', kind: 'Inference provider', basis: 'potential' },
  { name: 'OpenRouter', family: 'One API, many models', kind: 'Model gateway', basis: 'potential', brand: 'openrouter' },
  { name: 'Ollama', family: 'Run models locally', kind: 'Local model tooling', basis: 'potential' },
]

export const MODEL_DISCLAIMER =
  'Model and platform options depend on project requirements, API availability and licensing. No official partnership is implied.'
