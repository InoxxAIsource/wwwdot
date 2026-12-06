/*
  AI model families and the infrastructure that serves them, shared by
  /ai-automation and /services/ai-agent-development.

  Classification (basis) follows the site's three levels:
    portfolio       appears in our own public case studies or demos
    infrastructure  development and infrastructure experience, not a claim of a
                    specific previous AI-agent integration for any client
    potential       something we can use or evaluate depending on project needs

  Newly listed names are NOT claimed as previously implemented technologies.

  Tile content: `name` is the primary line (the model family, or the platform
  for hosting), `what` the secondary line (the provider, or what kind of
  hosting it is). When the provider would only repeat the name it is omitted.
  `brand` points at the shared registry (brandAssets.ts); an item without a
  brand is a typography-only tile.
*/
import type { Basis } from './integrationsEcosystem'

export type ModelItem = {
  name: string
  what?: string
  /* Distinguishes developers, inference providers, hosting and local tooling */
  kind: string
  basis: Basis
  brand?: string
}

const dev = (name: string, provider: string | undefined, basis: Basis, brand?: string): ModelItem => ({
  name,
  what: provider,
  kind: 'Model developer',
  basis,
  brand,
})

export const MODEL_DEVELOPERS: ModelItem[] = [
  dev('GPT', 'OpenAI', 'portfolio', 'openai'),
  dev('Claude', 'Anthropic', 'portfolio'),
  dev('Gemini', 'Google', 'portfolio'),
  dev('Grok', 'xAI', 'portfolio'),
  dev('DeepSeek', undefined, 'portfolio'),
  dev('Llama', 'Meta', 'potential'),
  dev('Mistral', 'Mistral AI', 'potential'),
  dev('Qwen', 'Alibaba', 'potential'),
  dev('Command', 'Cohere', 'potential'),
  dev('Sonar', 'Perplexity', 'potential'),
  dev('Kimi', 'Moonshot AI', 'potential'),
  dev('GLM', 'Z.ai', 'potential'),
]

export const MODEL_HOSTING: ModelItem[] = [
  { name: 'AWS Bedrock', what: 'Managed hosting', kind: 'Managed hosting', basis: 'potential' },
  { name: 'Microsoft Azure', what: 'Cloud hosting', kind: 'Cloud hosting', basis: 'potential' },
  { name: 'Hugging Face', what: 'Model hub and inference', kind: 'Model hub and inference', basis: 'potential', brand: 'huggingface' },
  { name: 'Groq', what: 'Inference provider', kind: 'Inference provider', basis: 'potential' },
  { name: 'Together AI', what: 'Inference provider', kind: 'Inference provider', basis: 'potential' },
  { name: 'Fireworks AI', what: 'Inference provider', kind: 'Inference provider', basis: 'potential' },
  { name: 'OpenRouter', what: 'Model gateway', kind: 'Model gateway', basis: 'potential', brand: 'openrouter' },
  { name: 'Ollama', what: 'Local model tooling', kind: 'Local model tooling', basis: 'potential' },
]

export const MODEL_DISCLAIMER =
  'Model and platform options depend on project requirements, API availability and licensing. No official partnership is implied.'
