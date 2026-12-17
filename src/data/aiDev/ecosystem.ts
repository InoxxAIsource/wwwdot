/*
  Technology ecosystem and portfolio evidence for /services/ai-development.

  Classification (docs/ai-development-services-plan.md section 9):
    portfolio      named or visibly used in our public work
    infrastructure runs our own builds and hosting
    potential      an option we would propose; not presented as shipped work
  A `brand` key renders an approved mark from src/data/brandAssets.ts. Every
  other entry is typography only. Portfolio entries describe what the public
  project pages show, never client work, model ownership or results.
*/
export type Basis = 'portfolio' | 'infrastructure' | 'potential'
export type Tech = { name: string; role: string; basis: Basis; brand?: string }

const p = (name: string, role: string, brand?: string): Tech => ({ name, role, basis: 'portfolio', brand })
const i = (name: string, role: string, brand?: string): Tech => ({ name, role, basis: 'infrastructure', brand })
const o = (name: string, role: string, brand?: string): Tech => ({ name, role, basis: 'potential', brand })

export const ECOSYSTEM = {
  eyebrow: 'Technology',
  title: 'The stack, from raw data to a monitored model.',
  intro: 'Chosen per problem. Each tool is labelled by how we know it, so a proposal never reads as a track record.',
  basis: {
    portfolio: { label: 'Portfolio', text: 'Appears in our public work.' },
    infrastructure: { label: 'Infrastructure', text: 'Runs our own builds and hosting.' },
    potential: { label: 'Potential', text: 'An option we would propose. No public case yet.' },
  },
  stages: [
    {
      id: 'data',
      name: 'Data',
      does: 'Store, shape and explore.',
      items: [p('Python', 'Data and model code', 'python'), p('PostgreSQL', 'Primary store'), p('Supabase', 'Database and auth', 'supabase'), o('NumPy', 'Numerical arrays'), o('pandas', 'Tabular data'), o('Jupyter', 'Exploration', 'jupyter'), o('Vector databases', 'Retrieval')],
    },
    {
      id: 'model',
      name: 'Models',
      does: 'Classical, deep and vision.',
      items: [o('scikit-learn', 'Classical ML'), o('XGBoost', 'Gradient boosting'), o('PyTorch', 'Deep learning'), o('TensorFlow', 'Deep learning'), o('OpenCV', 'Image processing'), o('Hugging Face', 'Model hub', 'huggingface')],
    },
    {
      id: 'generative',
      name: 'Generative',
      does: 'Hosted or private language and multimodal models.',
      items: [p('OpenAI', 'Model API', 'openai'), p('Anthropic', 'Model API'), p('Google Gemini', 'Model API'), p('DeepSeek', 'Model API'), o('Qwen', 'Open-weight models'), o('Mistral AI', 'Open-weight models'), o('Ollama', 'Private inference')],
    },
    {
      id: 'operate',
      name: 'Serve and operate',
      does: 'Deploy, watch and roll back.',
      items: [i('AWS', 'Cloud hosting'), i('Vercel', 'Web delivery', 'vercel'), o('ONNX', 'Portable models'), o('MLflow', 'Experiment tracking'), o('GPU inference', 'Accelerated serving'), o('Redis', 'Caching and queues')],
    },
  ],
  /* Required notices for marks named in text only. */
  textNotices: ['Redis is a registered trademark of Redis Ltd. Any rights therein are reserved to Redis Ltd.'],
  footnote:
    'Logos identify third-party technologies and are shown unmodified from each owner’s official brand assets. No partnership, endorsement or certification is implied. Technologies without an approved logo are set in type.',
}

export type Project = { name: string; year: string; poster: string; shows: string; relates: string; basis: 'portfolio' | 'related' }
export const PORTFOLIO = {
  eyebrow: 'Selected work',
  title: 'Where these problems show up in our own work.',
  intro: 'Public projects from our work page. "Related work" means the product sits in that area; it does not say which models run inside it or how well they perform.',
  lead: {
    name: 'SQUANT',
    year: '2026',
    poster: '/posters/quat-ai.jpg',
    shows: 'Five independent models score regime shifts and fuse into one market state, read continuously with probability and signal.',
    relates: 'Classification · Forecasting',
    basis: 'related',
  } as Project,
  items: [
    { name: 'GeoIQ', year: '2025', poster: '/posters/geoiq.jpg', shows: 'Probes AI models directly, scores brand visibility and traces the sources behind answers.', relates: 'Model evaluation', basis: 'portfolio' },
    { name: 'ORCHESTRA Console', year: '2026', poster: '/posters/ai-orchestra.jpg', shows: 'Live reasoning traces, token throughput and memory pressure on one operator screen.', relates: 'AI monitoring', basis: 'portfolio' },
    { name: 'FactoryOS', year: '2026', poster: '/posters/factory-os.jpg', shows: 'An operational view coordinating robotic assembly, computer vision and predictive maintenance.', relates: 'Vision · Anomaly detection', basis: 'related' },
    { name: 'QuantOS', year: '2026', poster: '/posters/quantos.jpg', shows: 'Strategies validated against a decade of tick history, with an AI engine reading the results.', relates: 'Predictive analytics', basis: 'related' },
    { name: 'MERIDIAN', year: '2026', poster: '/posters/ai-trading-terminal.jpg', shows: 'A trading desk that classifies market state before sizing, with time-in-state on screen.', relates: 'Classification', basis: 'related' },
    { name: 'YAP', year: '2025', poster: '/posters/yap.jpg', shows: 'One typed word becomes a talking, lip-synced 3D character.', relates: 'Speech · Generative', basis: 'related' },
  ] as Project[],
}
