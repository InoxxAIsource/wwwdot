/*
  Content for /services/ai-agent-development.

  This page is about ENGINEERING custom agents and agent platforms. The
  /ai-automation page owns business use cases and workflows; nothing here
  repeats its copy or its FAQ.

  Claims rules (checked in tests/review):
  - No client names, results, adoption figures, certifications or guarantees.
  - Controls are described as risk reduction ("defence in depth"), never as
    perfect security or uninterrupted execution.
  - Ownership and support are described "under the agreed terms".
  - Portfolio items are our own public projects and demos, and each is mapped
    only to what it demonstrably shows.
  - Frameworks and tools without evidence of past use are "potential".
  - Nothing about trading, crypto or on-chain execution.
*/

export const PAGE = {
  title: 'AI Agent Development: Custom Agent Engineering',
  description:
    'Custom AI agent development: orchestration, MCP tool use, memory, evaluations and controls. Single agents or full agent platforms, typically from $3,000.',
  path: '/services/ai-agent-development',
  serviceName: 'AI agent engineering',
}

export const PRICE_LINE =
  'Custom AI agent projects typically start from $3,000, depending on scope and complexity. Smaller projects and uncertain budgets are welcome.'

export const HERO = {
  eyebrow: 'Custom AI agent engineering',
  h1: 'AI Agent Development',
  lede: 'We design and build AI agents that work with your tools, remember what matters and act under controls you set, from a single task agent to a complete agent platform.',
  points: ['Tool use and MCP', 'Memory and retrieval', 'Approval and policy gates', 'Traces, evaluations and cost control'],
}

/* 2. Autonomy spectrum */
export const SPECTRUM = {
  eyebrow: 'What an agent is',
  title: 'Agents sit on a spectrum of autonomy',
  intro:
    'The useful question is not whether something is an agent, but how much it may decide alone. We choose the level per task and build the controls to match.',
  levels: [
    {
      name: 'Chatbot',
      decides: 'Nothing. It replies.',
      control: 'Content rules',
      note: 'Answers questions in a conversation. It does not act on systems.',
    },
    {
      name: 'Workflow',
      decides: 'Nothing. It follows a fixed path.',
      control: 'The path itself',
      note: 'Predefined steps and branches. Reliable, but only for cases someone anticipated.',
    },
    {
      name: 'Supervised agent',
      decides: 'Which steps and tools to use.',
      control: 'Approval before consequential actions',
      note: 'Plans and acts, and pauses where a person must decide.',
    },
    {
      name: 'Autonomous agent',
      decides: 'Steps, tools and retries within a budget.',
      control: 'Permissions, limits, audit',
      note: 'Runs without a person present, inside hard limits enforced outside the model.',
    },
    {
      name: 'Multi-agent system',
      decides: 'How work is split between specialists.',
      control: 'Orchestrator rules and shared policy',
      note: 'Specialised agents with narrow roles, coordinated and supervised as one system.',
    },
  ],
}

/* 3a. The nine agent classes, as a specification matrix. */
export const CLASSES = {
  eyebrow: 'Agent engineering',
  title: 'Nine kinds of agent we engineer',
  intro: 'Each class has different tools, different failure modes and a different supervision model.',
  columns: ['Agent class', 'Built to', 'Typical tools', 'Supervision'],
  rows: [
    {
      name: 'Custom AI agents',
      purpose: 'Do a job specific to your domain and systems.',
      tools: 'Your APIs, databases and documents',
      supervision: 'Designed per task',
    },
    {
      name: 'Task-oriented agents',
      purpose: 'Complete one bounded task with defined inputs and outputs.',
      tools: 'A small, fixed tool set',
      supervision: 'Output checks and sampling',
    },
    {
      name: 'Autonomous and supervised agents',
      purpose: 'Choose their own steps, with approval set per action type.',
      tools: 'Scoped tools with permissions',
      supervision: 'Approval gates and limits',
    },
    {
      name: 'Multi-agent systems',
      purpose: 'Split work between specialists that hand over to each other.',
      tools: 'Shared state, queues, routing',
      supervision: 'Orchestrator policy and tracing',
    },
    {
      name: 'Research and reasoning agents',
      purpose: 'Plan, gather sources, compare and cite.',
      tools: 'Search, retrieval, document readers',
      supervision: 'Source checks and review',
    },
    {
      name: 'Browser and computer-use agents',
      purpose: 'Operate software that has no usable API.',
      tools: 'Sandboxed browsers and sessions',
      supervision: 'Checkpoints and recorded history',
    },
    {
      name: 'Conversational and multimodal agents',
      purpose: 'Work through chat, documents and images.',
      tools: 'Channel adapters, vision and file parsers',
      supervision: 'Escalation to a person',
    },
    {
      name: 'Persistent and scheduled agents',
      purpose: 'Keep state over time and run on a timer or an event.',
      tools: 'Schedulers, queues, event hooks',
      supervision: 'Run logs and alerts',
    },
    {
      name: 'Enterprise AI assistants',
      purpose: 'Serve a team with company knowledge, by role.',
      tools: 'Knowledge retrieval, identity, apps',
      supervision: 'Access control and audit',
    },
  ],
}

/* 3b. From one agent to an agent platform. */
export const PLATFORM = {
  eyebrow: 'Beyond single agents',
  title: 'We build the agents, and the platforms that run them',
  intro:
    'Some projects need one well-built agent. Others need the infrastructure around many: how agents are created, called, supervised and governed.',
  items: [
    {
      name: 'Agent-as-a-Service and API-accessible agents',
      text: 'An agent exposed behind an authenticated API, so your products and partners can call it like any other service.',
    },
    {
      name: 'Custom agent builder platforms',
      text: 'An interface where your team assembles agents from approved tools, prompts and policies, without touching the underlying code.',
    },
    {
      name: 'AI workforce and multi-agent management platforms',
      text: 'Assign work to a team of agents, see who is doing what, and manage capacity, hand-offs and escalations.',
    },
    {
      name: 'Agent control centres',
      text: 'One place to see runs, traces, pending approvals, costs and failures, and to pause or reconfigure agents.',
    },
    {
      name: 'Persistent and event-triggered agents',
      text: 'Agents that keep context between runs and wake on a schedule, a message or a system event.',
    },
    {
      name: 'Private enterprise knowledge agents',
      text: 'Agents that answer from internal documents and systems, with per-role access and the source shown.',
    },
    {
      name: 'Agents embedded in CRM, ERP and SaaS products',
      text: 'Agent features built inside the software your team or customers already use, not beside it.',
    },
    {
      name: 'Complete custom agent infrastructure',
      text: 'The whole stack: orchestration, memory, tool gateway, permissions, evaluation, monitoring and deployment.',
    },
  ],
}

/* 5. Reference architecture. */
export const ARCHITECTURE = {
  eyebrow: 'Advanced agent architecture',
  title: 'The parts of a production agent, and the decisions in each',
  intro:
    'Every one of these is a design decision with trade-offs. We make them explicitly, write them down and test them.',
  parts: [
    {
      name: 'Planning and reasoning',
      decide: 'How a goal becomes steps, and when to re-plan.',
      fails: 'Loops, over-long plans, confident wrong steps.',
    },
    {
      name: 'Tool calling and function execution',
      decide: 'Which tools exist, their schemas and who may call them.',
      fails: 'Wrong arguments, unsafe calls, silent tool errors.',
    },
    {
      name: 'MCP servers and integrations',
      decide: 'What is exposed to agents, with what scopes and logs.',
      fails: 'Over-broad access, drift between tool and docs.',
    },
    {
      name: 'Short- and long-term memory',
      decide: 'What is kept within a run, across runs, and for how long.',
      fails: 'Stale facts, leaking one user’s context into another.',
    },
    {
      name: 'Context engineering',
      decide: 'What goes into each model call, and in what order.',
      fails: 'Overflowing context, buried instructions, cost creep.',
    },
    {
      name: 'RAG and knowledge retrieval',
      decide: 'How sources are chunked, ranked, cited and refreshed.',
      fails: 'Irrelevant passages, missing sources, outdated documents.',
    },
    {
      name: 'Agent orchestration',
      decide: 'Who does what, in what order, and who arbitrates.',
      fails: 'Dead-ends, duplicated work, unclear ownership of a step.',
    },
    {
      name: 'Multi-model routing',
      decide: 'Which model handles which decision, and the fallback.',
      fails: 'Overspending on easy tasks, under-powered hard ones.',
    },
    {
      name: 'Structured outputs',
      decide: 'Schemas the model must meet before anything acts.',
      fails: 'Malformed data reaching downstream systems.',
    },
    {
      name: 'Event-driven execution',
      decide: 'What triggers a run and how duplicate events are handled.',
      fails: 'Double processing, missed events, runaway triggers.',
    },
    {
      name: 'Background workers and task queues',
      decide: 'How long work is queued, retried, resumed and observed.',
      fails: 'Lost jobs, poison messages, unbounded queues.',
    },
  ],
}

/* 6. Production reliability. */
export const RELIABILITY = {
  eyebrow: 'Production reliability',
  title: 'Controls around the model, because the model alone is not a control',
  intro:
    'These reduce risk and make failures visible and recoverable. They do not make an agent infallible, and we do not describe them that way.',
  controls: [
    {
      name: 'Human-in-the-loop approval',
      text: 'Actions that are hard to undo wait for a person, with the context needed to decide.',
    },
    {
      name: 'Authentication and scoped permissions',
      text: 'Each agent acts as a defined identity with the narrowest access that does the job.',
    },
    {
      name: 'Agent isolation and sandboxing',
      text: 'Untrusted work, such as a browser session or code, runs in a contained environment.',
    },
    {
      name: 'Prompt-injection defences',
      text: 'Retrieved content is treated as data, tools are restricted and outputs are checked. Defence in depth, not a guarantee.',
    },
    {
      name: 'Execution checkpoints',
      text: 'State is saved at key steps so a failed run can resume or be inspected, not restarted blind.',
    },
    {
      name: 'Retry and fallback strategies',
      text: 'Retries are bounded, backoff is explicit and a degraded path or a person takes over.',
    },
    {
      name: 'Monitoring and observability',
      text: 'Traces, tool calls and decisions are recorded so behaviour can be explained and replayed.',
    },
    {
      name: 'Agent evaluations',
      text: 'Real examples are re-run on every change, so quality is measured and regressions show up early.',
    },
    {
      name: 'Token usage and cost management',
      text: 'Budgets per run, model tiering and alerts keep spend predictable.',
    },
    {
      name: 'Audit logs',
      text: 'An append-only record of who or what did what, and why, for review.',
    },
  ],
}

/* 8. Why custom. */
export const WHY_CUSTOM = {
  eyebrow: 'Custom, chatbot or subscription',
  title: 'When a custom-built agent is worth the investment',
  intro:
    'A generic chatbot or an automation subscription is often the right first step. A custom agent earns its cost when the work depends on your data, your tools, your rules and your accountability.',
  head: ['Generic chatbot', 'Automation subscription', 'Custom-built agent'],
  rows: [
    ['Works with', 'A knowledge base and a chat window', 'The connectors the vendor offers', 'Your APIs, databases and internal tools'],
    ['Decisions', 'Replies only', 'A fixed flow you configure', 'Planned steps, within limits you define'],
    ['Control', 'Vendor settings', 'Vendor limits', 'Permissions, approvals and policy written for you'],
    ['Visibility', 'Basic logs', 'Run history in the vendor’s format', 'Traces and audit logs in your systems'],
    ['Quality', 'Hard to measure', 'Per-vendor testing', 'Evaluation suites built from your real cases'],
    ['Ownership', 'None', 'A rented seat', 'The architecture and code, under the agreed terms'],
    ['Limits', 'The product’s roadmap', 'The product’s roadmap', 'Set by your requirements and budget'],
  ],
  note: 'A subscription can be the better choice for a simple, common task. We will say so.',
}

/* 9. Lifecycle. */
export const LIFECYCLE = {
  eyebrow: 'Development lifecycle',
  title: 'From discovery to ongoing support',
  intro: 'Every stage ends in something you can read, test or run.',
  stages: [
    { title: 'Discovery', line: 'The task, the systems, the risks and what success means.', artefact: 'Scope and assumptions' },
    { title: 'Technical architecture', line: 'Components, models, memory, tools and controls chosen and justified.', artefact: 'Architecture document' },
    { title: 'Interface design', line: 'How people see, approve and correct what the agent does.', artefact: 'Operator and user flows' },
    { title: 'Implementation', line: 'Working software, demonstrated in regular builds.', artefact: 'Running builds' },
    { title: 'Integrations', line: 'Connected to your systems with scoped credentials.', artefact: 'Tool and API specifications' },
    { title: 'Evaluations', line: 'Real examples and edge cases scored and tracked.', artefact: 'Evaluation report' },
    { title: 'Security testing', line: 'Permissions, inputs and tool access reviewed and tested.', artefact: 'Findings and fixes' },
    { title: 'Production deployment', line: 'Released with monitoring, limits and a rollback path.', artefact: 'Deployment and runbook' },
    { title: 'Documentation', line: 'How it works, how to operate it and how to change it.', artefact: 'Technical documentation' },
    { title: 'Ownership and handover', line: 'Source code and infrastructure transferred under the agreed terms.', artefact: 'Code and access handover' },
    { title: 'Ongoing support', line: 'An agreed support window or retainer after launch.', artefact: 'Support agreement' },
  ],
  note: 'You keep control of your software and infrastructure according to the agreed engagement. Ownership, security scope and support terms are set in the contract, not assumed.',
}

/* 10. Portfolio, mapped to what each project demonstrably shows. */
export const PORTFOLIO = {
  eyebrow: 'Relevant work',
  title: 'Where these capabilities show up in our own projects',
  intro:
    'These are our public projects and demonstrations. Each is mapped to the capabilities it shows, nothing more. Figures inside them are sample data.',
  items: [
    {
      slug: 'orchestra',
      name: 'ORCHESTRA',
      kind: 'Case study',
      image: '/posters/orchestr.jpg',
      width: 960,
      height: 480,
      href: '/work/orchestra',
      cta: 'Read the case study',
      shows: ['Multi-model routing', 'MCP integrations', 'Memory outside a single model'],
      text: 'One platform in front of several model providers, with MCP servers exposing existing tools and memory kept outside any one model.',
    },
    {
      slug: 'orchestra-console',
      name: 'ORCHESTRA Console',
      kind: 'Case study',
      image: '/posters/ai-orchestra.jpg',
      width: 960,
      height: 464,
      href: '/work/orchestra-console',
      cta: 'Read the case study',
      shows: ['Agent control centre', 'Reasoning traces', 'Operator visibility'],
      text: 'A live view of an agent network, where an operator inspects routing, traces and memory instead of reconstructing a failure from logs.',
    },
    {
      slug: 'sales-engineer',
      name: 'Sales Engineer',
      kind: 'Live public demo',
      image: '/proof/sales-engineer.jpg',
      width: 1086,
      height: 547,
      href: '/aiagent',
      cta: 'Try the demo',
      shows: ['Tool calling', 'Retrieval before answering', 'A visible activity log'],
      text: 'A conversational agent that qualifies a problem, retrieves grounded facts and calls tools, with each stage shown in an activity panel.',
    },
    {
      slug: 'geoiq',
      name: 'GeoIQ',
      kind: 'Case study',
      image: '/posters/geoiq.jpg',
      width: 960,
      height: 482,
      href: '/work/geoiq',
      cta: 'Read the case study',
      shows: ['Research agent', 'Scoring against a benchmark', 'Sources surfaced'],
      text: 'Queries AI assistants directly, scores a brand’s visibility against competitors and shows which sources the answers rely on.',
    },
  ],
  note: 'Figures shown inside these demonstrations are sample data. Client names and results are not shown.',
}

/* 11. Engagement shapes. */
export const FIT = {
  eyebrow: 'How we engage',
  title: 'Three ways to start',
  shapes: [
    {
      title: 'One agent, built properly',
      text: 'A single well-scoped agent with its tools, controls and evaluation, ready to extend.',
    },
    {
      title: 'An agent platform',
      text: 'The builder, control centre and infrastructure for many agents, delivered in stages.',
    },
    {
      title: 'Architecture and review',
      text: 'A written design, or a review of an agent you already have, before committing to a build.',
    },
  ],
  good: [
    'You have a task agents could plausibly do, and systems they can reach',
    'Someone owns the process and can judge the output',
    'You want to own and operate the result',
  ],
  other: [
    'A simple chat widget with a fixed script',
    'A task where a person must make every decision',
  ],
}

/* 12. FAQ. Distinct from the /ai-automation FAQ. */
export const FAQ_ITEMS = [
  {
    q: 'What is the difference between an AI agent, a chatbot and a workflow automation?',
    a: 'A chatbot replies. A workflow follows a fixed path someone designed. An agent decides its own steps and tools to reach a goal, inside limits. Most real systems combine all three, and we use the simplest one that does the job.',
  },
  {
    q: 'When do I need a custom agent instead of a no-code agent builder?',
    a: 'When the work depends on your own systems and data, needs precise permissions and approvals, must be evaluated against your real cases, or has to be embedded in your product. A builder is often enough for simple, common tasks.',
  },
  {
    q: 'What is a multi-agent system, and is it always better?',
    a: 'It is several specialised agents coordinated by an orchestrator. It helps when a job has distinct roles or needs checks between steps. It also adds cost and complexity, so we use it only when one agent would be less reliable.',
  },
  {
    q: 'How do you defend an agent against prompt injection?',
    a: 'In layers: treat retrieved text as data and not instructions, give the agent only the tools it needs, check outputs against schemas, require approval for risky actions and log everything. These reduce the risk. No defence removes it entirely.',
  },
  {
    q: 'What is MCP and why build MCP servers?',
    a: 'The Model Context Protocol is an open standard for exposing tools and data to AI applications. An MCP server gives agents controlled access to your systems, with defined scopes and a record of each use, instead of one-off integrations.',
  },
  {
    q: 'How does an agent remember things?',
    a: 'Short-term memory is the working context inside a run. Long-term memory is stored outside the model, in a database or vector store, and retrieved when relevant. We decide what is kept, for whom and for how long.',
  },
  {
    q: 'What does an agent evaluation suite contain?',
    a: 'Real inputs from your work with the outcome you expect, edge cases and adversarial examples, scored automatically where possible and reviewed by people where not. It is re-run on every change so regressions are caught early.',
  },
  {
    q: 'What happens when a tool is down or the agent gets stuck?',
    a: 'Retries are bounded, with backoff. After that the agent uses a fallback path, saves a checkpoint and hands the case to a person. We design for graceful degradation. We cannot promise uninterrupted execution.',
  },
  {
    q: 'How do you keep token and model costs under control?',
    a: 'Each run has a budget. Easy decisions go to smaller models, context is trimmed and results are cached where safe. Spend is metered per run so cost per task is known before launch and monitored after.',
  },
  {
    q: 'Can you build an agent platform or control centre, not just one agent?',
    a: 'Yes. That includes agents exposed through an API, builder interfaces for your team, control centres for runs and approvals, and the surrounding infrastructure. We usually deliver it in stages, starting with one agent.',
  },
  {
    q: 'Who owns the code, the architecture and the infrastructure?',
    a: 'Ownership and access are set out in the agreement for each engagement, and we aim for you to hold the code, the architecture documents and the infrastructure. We do not rely on terms that are not written down.',
  },
  {
    q: 'Which frameworks and models do you use?',
    a: 'We choose per project and stay provider-neutral. We have built with OpenAI models and MCP in our own work. LangGraph, the OpenAI Agents SDK, the Claude Agent SDK, CrewAI, AutoGen and LlamaIndex are options we evaluate, and we write custom orchestration where a framework gets in the way.',
  },
  {
    q: 'How much does a custom AI agent cost?',
    a: 'Custom AI agent projects typically start from $3,000, depending on scope and complexity. We accept smaller projects and uncertain budgets too, and give a written scope and figure after a discovery call.',
  },
]
