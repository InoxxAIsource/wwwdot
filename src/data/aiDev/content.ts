/*
  Content for /services/ai-development (Phase 1).

  Claims rules (checked in tests/review):
  - Every capability carries one of three bases. "In public work" is used only
    where a project on our work page visibly involves it. "Related work" means
    we shipped products in that area; this page does not describe the models
    behind them. "Can build" means a capability we offer with no public case.
  - No client outcome, accuracy figure, model performance or customer is
    stated. Illustrative figures are synthetic and labelled Simulated.
  - One pricing line (PRICING), supplied by the owner and used verbatim. It is not structured data.
  - No compliance, certification or partnership claims. Regulatory notes are
    dated and are not legal advice.
  - This page does not describe agent graphs, tool calling or workflow
    automation. Those belong to AI Agent Development and AI Automation.
*/

export const PAGE = {
  title: 'AI Development Services: Machine Learning, Vision and GenAI',
  description:
    'AI development services: machine learning, forecasting, computer vision, document AI and generative AI, built on your data and monitored in production.',
  path: '/services/ai-development',
  serviceName: 'AI development services',
}

export const HERO = {
  keyword: 'AI Development Services',
  display: 'Models that earn their place',
  displayAccent: 'in production.',
  lede: 'Machine learning, computer vision, document intelligence and generative AI, engineered from data to deployment. Measured against your data, explained to your team and monitored after launch.',
  points: ['Evaluation first', 'Right-sized models', 'Private deployment options'],
  stageLabel:
    'Illustration: a simulated demand forecast with an uncertainty band, a synthetic inspection frame with detection confidence, an invoice-field extraction with one field sent to review, and a model card compared with a baseline. All data is synthetic.',
}

/* 2. Outcomes strip */
export const OUTCOMES = {
  eyebrow: 'What the work is for',
  title: 'Start from the decision, not the model.',
  items: [
    { name: 'Forecast', line: 'Demand, load, churn and risk, with an honest interval.' },
    { name: 'See', line: 'Detect, count and inspect from images and video.' },
    { name: 'Read', line: 'Turn invoices, forms and contracts into checked records.' },
    { name: 'Recommend', line: 'Rank what each person should see next.' },
    { name: 'Generate', line: 'Text, images and speech, grounded in your sources.' },
    { name: 'Measure', line: 'Evaluate, deploy and monitor models after launch.' },
  ],
}

/* 3. What we build */
export type Basis = 'portfolio' | 'related' | 'potential'
export const BASIS_LABEL: Record<Basis, string> = {
  portfolio: 'In public work',
  related: 'Related work',
  potential: 'Can build',
}
export const BASIS_LEGEND: { basis: Basis; text: string }[] = [
  { basis: 'portfolio', text: 'The capability appears in a project on our work page.' },
  { basis: 'related', text: 'We have shipped products in this area. This page does not describe the models behind them.' },
  { basis: 'potential', text: 'An implementation capability we offer. No public case yet.' },
]

type Item = { name: string; basis: Basis; evidence?: string }
export const BUILD = {
  eyebrow: 'What we build',
  title: 'Six kinds of AI system, from data to production.',
  intro:
    'Every item is labelled by the evidence behind it, so you can tell what we have shown from what we can build.',
  groups: [
    {
      name: 'Predictive intelligence',
      line: 'Models that estimate what happens next, and how sure they are.',
      items: [
        { name: 'Machine learning', basis: 'related', evidence: 'QuantOS · SQUANT · MERIDIAN' },
        { name: 'Predictive analytics', basis: 'related', evidence: 'QuantOS' },
        { name: 'Forecasting systems', basis: 'related', evidence: 'QuantOS · SQUANT' },
        { name: 'Classification and anomaly detection', basis: 'related', evidence: 'SQUANT · MERIDIAN · FactoryOS' },
      ] as Item[],
    },
    {
      name: 'Vision and documents',
      line: 'Systems that read images, pages and forms.',
      items: [
        { name: 'Computer vision', basis: 'related', evidence: 'FactoryOS' },
        { name: 'Object detection and image analysis', basis: 'related', evidence: 'FactoryOS' },
        { name: 'OCR and document intelligence', basis: 'potential' },
      ] as Item[],
    },
    {
      name: 'Language and retrieval',
      line: 'Understanding text, finding meaning, ranking what matters.',
      items: [
        { name: 'Natural language processing', basis: 'portfolio', evidence: 'GeoIQ' },
        { name: 'Semantic search', basis: 'portfolio', evidence: 'ORCHESTRA' },
        { name: 'Embedding and retrieval systems', basis: 'portfolio', evidence: 'ORCHESTRA' },
        { name: 'Recommendation engines', basis: 'potential' },
      ] as Item[],
    },
    {
      name: 'Generative and multimodal',
      line: 'Creating text, images and speech you can verify.',
      items: [
        { name: 'Generative AI', basis: 'portfolio', evidence: 'YAP · ORCHESTRA' },
        { name: 'Multimodal AI', basis: 'portfolio', evidence: 'YAP' },
        { name: 'Speech and audio intelligence', basis: 'related', evidence: 'YAP' },
        { name: 'Custom AI application development', basis: 'portfolio', evidence: 'ORCHESTRA · GeoIQ · YAP' },
      ] as Item[],
    },
    {
      name: 'Models and infrastructure',
      line: 'Choosing, adapting and serving the right model.',
      items: [
        { name: 'Custom model development', basis: 'potential' },
        { name: 'Model fine-tuning', basis: 'potential' },
        { name: 'Private and locally hosted models', basis: 'potential' },
        { name: 'AI inference APIs', basis: 'portfolio', evidence: 'ORCHESTRA' },
      ] as Item[],
    },
    {
      name: 'Data and operations',
      line: 'Everything that keeps a model honest after launch.',
      items: [
        { name: 'Data engineering and feature pipelines', basis: 'related', evidence: 'QuantOS · SQUANT' },
        { name: 'Model evaluation and benchmarking', basis: 'portfolio', evidence: 'GeoIQ' },
        { name: 'MLOps and deployment infrastructure', basis: 'potential' },
        { name: 'AI monitoring and cost management', basis: 'portfolio', evidence: 'ORCHESTRA Console' },
      ] as Item[],
    },
  ],
  footnote:
    'Project names refer to work on our work page. Where a label says "Related work" we do not state what the models in that project do or how well they perform.',
}

/* 4. Approach: integrate, adapt or build */
export const APPROACH = {
  eyebrow: 'Choose the approach',
  title: 'Not every project needs a new model.',
  intro:
    'We start with the cheapest approach that can meet your reliability bar, and move up only when the data and the economics justify it. Most projects begin by integrating an existing model.',
  columns: ['Integrate a model', 'Fine-tune or adapt', 'Custom ML system'],
  rows: [
    { k: 'Best for', v: ['Language, summaries, extraction, assistants', 'Domain tone, fixed formats, narrow repeatable tasks', 'Forecasts, scoring, vision and ranking on your own data'] },
    { k: 'Data you need', v: ['Little or none, plus an evaluation set', 'Hundreds to thousands of curated examples', 'Labelled history of past decisions'] },
    { k: 'Time to a first version', v: ['Shortest', 'Medium', 'Longest, because data work dominates'] },
    { k: 'Control and privacy', v: ['Depends on the provider; private hosting is possible', 'Higher', 'Highest'] },
    { k: 'Running cost at scale', v: ['Per call', 'Lower per call', 'Lowest per prediction'] },
  ],
  rule: {
    title: 'How we choose',
    items: [
      { k: 'The decision', v: 'What the system will decide or support, and who acts on it.' },
      { k: 'The data', v: 'What exists today, how clean it is and whether you may use it.' },
      { k: 'The reliability bar', v: 'What a wrong answer costs, and when a person must review.' },
      { k: 'The budget', v: 'Build cost and running cost over the life of the system.' },
    ],
    note: 'A feasibility step comes first. If a rule or a simple baseline already meets the bar, we say so.',
  },
}

/* 5. Lifecycle */
export const LIFECYCLE = {
  eyebrow: 'The full lifecycle',
  title: 'From first conversation to monitored production.',
  steps: [
    { name: 'Business discovery', body: 'The decision, the owner and what success is worth.', get: 'A one-page problem statement' },
    { name: 'Data requirements', body: 'What data exists, its quality and your access to it.', get: 'A data review' },
    { name: 'Feasibility', body: 'A simple baseline and a go or no-go.', get: 'A baseline result' },
    { name: 'Model selection', body: 'Integrate, adapt or build, chosen on evidence.', get: 'A recommended approach' },
    { name: 'Prototype', body: 'A working version on your own data.', get: 'A tested prototype' },
    { name: 'Development', body: 'Pipelines, features, APIs and interfaces.', get: 'Working software to review' },
    { name: 'Evaluation', body: 'Held-out tests, failure cases and thresholds.', get: 'An evaluation report' },
    { name: 'Integration', body: 'Connected to your systems and review steps.', get: 'A system in your workflow' },
    { name: 'Deployment', body: 'Cloud, private or edge, with rollback rules.', get: 'A released service' },
    { name: 'Monitoring', body: 'Drift, cost and quality tracked after launch.', get: 'Alerts and a retraining plan' },
  ],
}

/* 6. Evaluation and reliability */
export const RELIABILITY = {
  eyebrow: 'Evaluation first',
  title: 'A model is a claim. We test the claim.',
  intro:
    'Quality is a number that moves, not an impression. Each of these is set up before a model reaches users.',
  items: [
    { name: 'A baseline', text: 'Every model is compared with a simple alternative. If it cannot beat it, it does not ship.' },
    { name: 'Held-out data', text: 'Results are measured on examples the model never saw, drawn from your real data.' },
    { name: 'Failure cases', text: 'We read the mistakes, not just the average, and decide which ones matter.' },
    { name: 'Confidence and thresholds', text: 'Low-confidence results go to a person instead of being guessed.' },
    { name: 'Human review', text: 'Where the cost of a wrong answer is high, a person signs off.' },
    { name: 'Monitoring and rollback', text: 'Drift, latency and cost are watched, with rollback rules written before release.' },
  ],
}

/* Cross-links: this page does not duplicate the other two. */
export const NEIGHBOURS = {
  title: 'Where this page ends and the others begin',
  items: [
    { href: '/services/ai-agent-development', name: 'AI Agent Development', text: 'When the system must act, not only predict: tools, memory, approvals and orchestration.' },
    { href: '/ai-automation', name: 'AI Automation', text: 'When the goal is a business workflow run faster, with people and systems in the loop.' },
  ],
}

export const MID_CTA = 'Have data and a decision you want to improve? Describe it in a few sentences.'

/* Supplied verbatim by the owner. Used in the commercial band only. */
export const PRICING = 'Custom AI development projects typically start from $5,000, depending on data requirements, model complexity, integrations and deployment scope.'
export const PRICING_WELCOME = 'Smaller projects and uncertain budgets are welcome. Tell us what you have and we will say what is realistic.'

export const LAB = {
  eyebrow: 'AI Engineering Lab',
  title: 'Move the threshold. Watch the decision change.',
  intro:
    'Three working experiments on synthetic data. Change the data, the model or the threshold, and the metrics, the review queue and the final decision follow from the same numbers.',
  disclaimer: 'Synthetic data and simulated results. These illustrative models were not trained, validated or deployed for any customer.',
}

export const FAQ_ITEMS = [
  {
    q: 'What does an AI development company actually build?',
    a: 'Systems that learn from or reason over data to support a decision: forecasts, classifiers, vision systems, document readers, search and recommendation, and generative features. We also build the data pipelines, interfaces, APIs and monitoring around them, so the model is part of a working product.',
  },
  {
    q: 'Do you always train a model from scratch?',
    a: 'No. Most projects start by integrating an existing model, because it is faster and cheaper. We fine-tune when a narrow task needs consistent style or format, and build a custom machine learning system when you have labelled data and the economics favour it. A feasibility step decides, and sometimes a simple baseline is enough.',
  },
  {
    q: 'When should we fine-tune instead of using a model as it is?',
    a: 'When prompts and retrieval cannot reach the quality, tone or format you need, you have enough curated examples, and the task is narrow and repeatable. Fine-tuning adds data work and maintenance, so we test the simpler options first and compare them on your own examples.',
  },
  {
    q: 'How do you measure whether an AI system works?',
    a: 'We build an evaluation set from your real data first, compare every model against a baseline, and measure on examples the model has not seen. We review failure cases, set confidence thresholds, route uncertain results to a person, and keep measuring after launch for drift, latency and cost.',
  },
  {
    q: 'Can the models run privately or on our own infrastructure?',
    a: 'Often yes. Depending on the task, a model can run on your cloud account, on your own servers or at the edge. Private deployment trades some convenience and capability for control of data and cost, and we set out that trade-off before you commit.',
  },
  {
    q: 'How much data do we need?',
    a: 'It depends on the approach. Integrating an existing model needs little data beyond an evaluation set. Fine-tuning typically needs hundreds to thousands of good examples. A custom machine learning system needs labelled history of the decisions you want to predict. The data review tells you early whether you have enough.',
  },
  {
    q: 'What happens after launch?',
    a: 'Models degrade as the world changes. We set up monitoring for input drift, quality, latency and cost, define alert thresholds and rollback rules before release, and agree a plan for retraining or replacing the model when the numbers move.',
  },
  {
    q: 'How is this different from AI automation and AI agent development?',
    a: 'AI automation applies AI to business workflows. AI agent development builds systems that plan, use tools and take actions. AI development services are about the models themselves: prediction, vision, language understanding, generation, and the evaluation and operations that keep them reliable. A project can need more than one.',
  },
  {
    q: 'Does the EU AI Act affect an AI project?',
    a: 'It can. As of December 2026, transparency obligations under Article 50 have applied since 2 August 2026, and the high-risk obligations for stand-alone systems were postponed to 2 December 2027 by the Digital Omnibus. We design for documentation, logging and human review, but we are not a law firm and recommend legal advice for regulated use cases.',
  },
  {
    q: 'How long does an AI project take?',
    a: 'It depends on the approach and the data. Integrating an existing model can reach a working prototype in weeks. Custom systems take longer because data preparation and evaluation dominate. We give a written estimate after discovery and show working software as we go.',
  },
]

/* Optional brief builder (local UI only). */
export const BRIEF = {
  eyebrow: 'Optional brief builder',
  title: 'Shape your brief in a minute.',
  intro:
    'Choose what fits and add the result to the enquiry form. Nothing is sent until you submit the form yourself, and it is fine to skip this.',
  outcomes: ['Forecasting', 'Computer vision', 'Document intelligence', 'Recommendations', 'Generative AI', 'Search and retrieval', 'Classification or anomaly detection', 'Model evaluation or monitoring', 'Something else'],
  data: ['Structured tables', 'Images or video', 'Documents and PDFs', 'Text or conversations', 'Audio', 'Not sure what we have'],
  approach: ['Use an existing model', 'Fine-tune a model', 'Custom ML system', 'Help me decide'],
  hosting: ['Cloud is fine', 'Private cloud', 'On our own servers', 'At the edge or on device', 'Not sure yet'],
  stages: ['Just an idea', 'Data exists, no prototype', 'Prototype built', 'Live and needs improving'],
}
