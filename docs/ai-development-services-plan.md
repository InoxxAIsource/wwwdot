# AI Development Services page: plan for approval

Route: `/services/ai-development` (existing, indexed, unchanged URL).
Branch: `feat/paid-traffic-foundations`. Planning only; no implementation code has been written.

Visual concepts (static concept board, not site code): `ai-concepts/` in the session scratchpad, six PNGs.

Frozen and untouched: `/ai-automation`, `/services/ai-agent-development`, `/services/mobile-app-development` (state of commit `aa602a0`).

---

## 0. Quality bar (acceptance criteria for every phase)

The same bar as the three frozen pages:

- No horizontal overflow at 320–1920 px.
- WCAG AA contrast in every state.
- Every control is keyboard operable, at least 44 px on touch, and honours reduced motion.
- No new analytics events and no external runtime requests apart from the existing font host.
- Every simulated number carries a visible "Simulated" or "Synthetic" label.

**Performance rule learned from the mobile page.** The hero is server-rendered static SVG and HTML. The AI Engineering Lab is a client island that hydrates only when scrolled near. This keeps hero JavaScript out of the LCP window. Simulated mobile LCP on the mobile page was dominated by JavaScript, not by animation.

---

## 1. Existing page gaps

The page is a generic `[slug]` template entry in `src/data/servicePages.ts`.

| Gap | Effect |
|---|---|
| Capability list is about agents, copilots, orchestration and workflow automation | Cannibalises AI Agent Development and AI Automation. The two frozen pages now own that intent. |
| Meta description: "building production AI products, agents and automation" | Same query overlap. It doesn't mention machine learning, vision, documents or generative AI. |
| No machine learning, forecasting, computer vision, OCR, NLP, recommendation, fine-tuning or MLOps coverage | Misses most of the commercial "AI development services" intent. |
| Enquiry is a `mailto:` button plus a link to the homepage form | No on-page form, so no form key, no attribution capture and no qualified-lead signal for this page. |
| No interactive experience | Weakest page in the AI cluster. |
| Evidence is ORCHESTRA, ORCHESTRA Console, AXIOM, GeoIQ and QuantOS | Mostly orchestration and agent evidence. AXIOM belongs to the agent page. |
| 3 FAQs; generic timeline claim ("AI MVP 4–8 weeks") | Thin for FAQ schema. The timeline isn't tied to approach (integrate, adapt or build). |
| Hub catalogue (`site.ts` services) lists "AI trading / portfolio agents" and "AI CRM and support agents" under AI Development | Hub copy drifts toward the agent page. |

---

## 2. Positioning: three AI offerings, three intents

| Page | Owns | Signature experience | Searcher is asking |
|---|---|---|---|
| AI Automation (frozen) | Business workflows and operational automation | AI Solutions Explorer (solution catalogue) | "Automate this process" |
| AI Agent Development (frozen) | Agent architecture, tools, orchestration, execution | Agent Architecture Studio (runtime trace of agents and tools) | "Build me an agent / agent platform" |
| **AI Development Services (this page)** | Machine learning, predictive intelligence, models, generative AI, computer vision, intelligent applications | **AI Engineering Lab, a model bench**: data → model → prediction → uncertainty → evaluation → review → deployment | "Build an AI or ML system on our data" |

**Rule against duplication.** This page never shows agent graphs, tool calls or workflow canvases. It shows data, models, predictions, confidence and measurement. Where it mentions agents or automation, it links to those pages and doesn't repeat them.

---

## 3. Verified market trends (dated sources) and research limits

### Established commercial applications (production, with spend behind them)

- **Spend has moved to deployment, not model building.** Menlo Ventures, *2026: The State of Enterprise AI* (3 Nov 2026; Morning Consult survey of nearly 400 US enterprise decision-makers, fielded 8–26 Sep 2026):
  - Deployment is $176.8B against $102.5B on building models: "For every $1 the industry spends building AI models, enterprises spend about $1.70 putting them to work."
  - Of deployment, infrastructure is $99.5B and applications $77.3B.
- **Most buyers integrate existing models, and post-training is a minority that uses outside partners** (Menlo, same report):
  - Fine-tuning adoption "rose from 6% of AI builders in 2025 to 10% this year".
  - Of those who post-train, "91% use outside partners".
  - Open-source models are 19% of tokens but only 4% of spend; Chinese models are 89% of open-source spend.
  - This supports the "integrate → adapt → build" approach selector and positions fine-tuning as a specialist service.
- **Classical predictive ML still drives measurable ROI.**
  - Gradient-boosted trees, time-series and uplift models for churn, demand, fraud and credit are described as the workhorse.
  - Source: Krira AI blog, 2026; a vendor blog, so treated as directional.
  - Confirmed in direction by the Datature report below.
- **Computer vision is established in inspection, documents, retail and safety.** Datature, *Enterprise Vision AI Adoption Report 2026* (16 Feb 2026; vendor report, ranges described as "directional estimates"):
  - Document processing is the second-largest pattern by spend.
  - "Over 50% of new enterprise CV model deployments now run on edge devices, up from roughly 30% in 2023."
  - Vision-language models are "augmenting traditional CV pipelines, not replacing them".
  - Failure causes named: data quality, distribution shift, annotation under-investment and no MLOps feedback loop.
- **The value gap is the opportunity.** Adoption is near-universal but measurable returns aren't. McKinsey's State of AI is reported as 39% of organisations seeing any enterprise-level EBIT impact; that figure came via secondary coverage and needs a primary check before it's quoted. Evaluation, monitoring and right-sizing are the differentiator, not access to models.

### Emerging (show as "where this is going", not as standard delivery)

- **Domain-specific language models.** Gartner, *Top Strategic Technology Trends for 2026* (press release, 20 Oct 2025): by 2028, over half of the GenAI models enterprises use will be domain-specific. The Hype Cycle placement of DSLMs as "adolescent" comes via secondary coverage of Gartner, May 2026, and is unconfirmed.
- **Tabular foundation models.** Reported as Google TabFM, June 2026, via one secondary source. Mention only after a primary-source check.
- **Vision-language-action models for robotics.** Deloitte *Tech Trends 2026*. Emerging; not a delivery claim.

### Regulatory requirement (dated, consistent across law-firm sources)

**EU AI Act after the Digital Omnibus.** Regulation (EU) 2026/1744, in force 27 Jul 2026:

- Annex III high-risk obligations moved to **2 Dec 2027**; Annex I to **2 Aug 2028**.
- Article 50 transparency duties have applied since **2 Aug 2026**.
- Sources: Orrick (Jul 2026), CSA research note, artificialintelligenceact.eu.

Page use: one FAQ answer on transparency, documentation and human review. This is not legal advice, and we make no compliance claims.

### Hiring intent

**Upwork, *In-Demand Skills 2026*** (4 Feb 2026):

- Demand for skills explicitly mentioning AI rose 109% year on year, against 23% for other skills.
- Machine learning, deep learning and AI data annotation are on the top data-science list.
- Mixed signal: Upwork's Dec 2025 monthly report listed machine learning among declining marketplace categories.

Reading: buyers increasingly hire for specific applied outcomes (forecasting, vision, documents) rather than "ML" generically. The page should lead with outcomes.

### Limits (stated plainly)

- I have no access to keyword-volume or CPC tools. **No search volumes or CPC figures are given or implied.**
- Several adoption percentages in the market are from vendor reports or secondary coverage. Where the page cites any figure, it uses only primary, dated sources (Menlo, Gartner press release, Upwork, EU legal text). Nothing in this plan is to be quoted on the page without that check.

---

## 4. Complete service inventory, with evidence basis

Basis key:

- **D (Demonstrated):** visible in public portfolio work.
- **P (Potential):** implementation capability offered without a public case.

Detail of the D items needs your confirmation (section 9).

| Area | Services | Basis |
|---|---|---|
| Intelligent applications | Custom AI application development | D (ORCHESTRA, GeoIQ, YAP, QuantOS) |
| Predictive intelligence | Machine learning; predictive analytics; forecasting systems | D, pending confirmation (QuantOS backtesting, SQUANT and MERIDIAN regime models; all list Python) |
| | Classification and anomaly detection | D, pending confirmation (SQUANT, MERIDIAN regime classification; FactoryOS predictive maintenance) |
| Vision | Computer vision; object detection and image analysis | D, pending confirmation (FactoryOS names computer vision on the line) |
| Documents and language | OCR and document intelligence | P |
| | Natural language processing | D (GeoIQ analyses model answers) |
| | Semantic search; embedding and retrieval systems | D (ORCHESTRA vector memory) |
| Personalisation | Recommendation engines | P |
| Generative | Generative AI | D (YAP, ORCHESTRA) |
| | Multimodal AI | D (YAP: text to talking 3D character) |
| | Speech and audio intelligence | D, partial (YAP lip-sync and voice); recognition and analytics are P |
| Models | Custom model development | P, unless confirmed for SQUANT or MERIDIAN |
| | Model fine-tuning | P |
| | Private and locally hosted models | P |
| | AI inference APIs | D (ORCHESTRA routing layer) |
| Engineering and operations | Data engineering and feature pipelines | D, pending confirmation (QuantOS tick history, SQUANT feeds) |
| | Model evaluation and benchmarking | D (GeoIQ scoring of model answers; existing evaluation-first practice) |
| | MLOps and deployment infrastructure | P |
| | AI monitoring and cost management | D (ORCHESTRA routing for cost; ORCHESTRA Console telemetry) |

**Page treatment.** Six service clusters, each with a short outcome line and its services as compact chips. D and P are shown with the same Portfolio / Infrastructure / Potential dots used on the mobile page, not a separate legend.

---

## 5. Proposed page structure

1. **Hero ("the model bench")**: H1 and display line, lede, two CTAs, three proof points, four instrument panels. Concept 01 and 02.
2. **Outcome strip**: six outcomes in one line ("Forecast demand", "Inspect images", "Read documents", "Recommend", "Generate", "Measure and monitor"). Each anchors into the Lab.
3. **AI Engineering Lab**: the signature experience. Concept 03 and 04.
4. **Service inventory**: six clusters with D/P dots (section 4).
5. **Choose the approach**: integrate, adapt or build, as a decision matrix. Concept 05.
6. **Lifecycle**: ten stages, from discovery to monitoring. Concept 05.
7. **Evaluation and reliability**: what "evaluation first" means. Baseline, held-out test, failure-case review, confidence thresholds, human review, rollback rules. Text plus one small chart from the Lab's evaluation experiment, not a new widget.
8. **Portfolio evidence**: three or four mapped projects (section 9).
9. **Technology ecosystem**: reuse of the approved `TechEcosystem` pattern. Concept 06.
10. **Engagement and pricing line**: the pricing line is yours to supply; I won't invent one.
11. **FAQ**: 8–10 items, matching FAQ schema.
12. **Enquiry**: the shared `LeadForm` with a new form key `ai-development`, plus a brief builder (reused pattern).
13. **Related services**: links to AI Agent Development, AI Automation and AI SaaS / MVP.

Navigation uses the existing shared `Nav` with page links: Lab, Services, Approach, Work, Technology, FAQ, CTA "Discuss Your AI Project".

---

## 6. Hero concepts

### Desktop (concept 01)

- **H1:** "AI Development Services"
- **Display line:** "Models that earn their place **in production.**"
- **Lede:** machine learning, computer vision, document intelligence and generative AI, engineered from data to deployment; measured, explained, monitored.
- **CTAs:** "Discuss Your AI Project" and "Open the AI Engineering Lab".
- **Proof points:** Evaluation first · Right-sized models · Private deployment options.

**Visual identity: the research bench.**

- A fine measurement grid with amber corner registration marks.
- Specimen labels such as `EXP-01`, in mono.
- Four instrument panels in two offset columns:
  - forecast fan chart with an interval
  - synthetic shelf-inspection frame with confidence boxes; a low-confidence box is dashed amber
  - invoice-field extraction with one field routed to review
  - a model card comparing against a baseline
- Every panel is labelled Simulated or Synthetic.
- Brand stays dark and amber. A muted slate-blue appears only as a second data series, never as a brand colour.

The hero is static server-rendered SVG. The headline is drawn in place from first paint.

### Mobile (concept 02, left board)

- The H1, lede and stacked full-width CTAs come first.
- Then one swipeable instrument card: forecast, vision and model card, with paged dots and metric chips.
- No four-panel collage on small screens.

---

## 7. AI Engineering Lab concept (concept 03)

**One Lab frame for six experiments.**

| Region | Contents |
|---|---|
| Header | Experiment tabs (tablist with arrow keys), "Synthetic data · simulated results" badge |
| Rail | Seven stages: Input → Process → Model → Predict → Evaluate → Review → Deploy. "Run" advances it stage by stage. The current stage is amber; completed stages are green. |
| Left: scenario | Segmented controls and sliders specific to each experiment. Model selection compares 2–3 candidates against a baseline. |
| Centre: instrument | The experiment's own visual (section 8) |
| Right: explanation | Drivers or explanation, uncertainty in plain language, a human-review card with real buttons, and the business outcome |

**Mobile (concept 02, middle and right boards).**

- Experiments become a 3 × 2 chip grid.
- The rail becomes a segmented progress bar with "Step 3 of 7 · Predict".
- Model / Pipeline / Metrics become a bottom view switcher. All views stay mounted, the same as the approved Studio.

**Engine.** Reuse the approved Studio engine pattern: a `start(good, detail)` run with a `busy` guard, synchronised detail passed to all views, and status banner plus success and error states. All data is synthetic and generated deterministically from fixed seeds in TypeScript. No model calls, no uploads, no external requests, no analytics events.

**How it differs from the frozen experiences.**

- The Explorer browses solutions.
- The Agent Studio traces agent and tool execution.
- The Lab manipulates data and thresholds and shows the consequence: predictions, confidence, metrics and decisions.

---

## 8. Six demonstration scenarios (concept 04)

Each experiment covers input, processing, model selection, prediction, confidence, evaluation, human review and outcome. Every value is synthetic and labelled.

### 01 Predictive analytics and forecasting: "North store demand"

- **Visual:** fan chart with 50/80/95% intervals and a capacity line.
- **Input:** 156 weeks × 4 synthetic stores.
- **Controls:** store, promotion uplift, interval width.
- **Models:** gradient boosting vs additive seasonal vs seasonal-naive baseline, compared on backtest MAPE.
- **Explanation:** ranked drivers (promotion, seasonality, price, events, weather).
- **Success path:** the forecast stays under capacity, the plan is approved and the order plan goes to the ERP (illustrative).
- **Review path:** week 6 breaches capacity and needs planner sign-off.
- **Error path:** missing weeks are detected; the run stops at Process with "Impute or exclude?"

### 02 Computer vision and object detection: "Line inspection, camera 03"

- **Visual:** a synthetic shelf or production-line frame drawn as SVG. No photos, no real products.
- **Controls:** confidence-threshold slider; boxes fade in and out and precision and recall update live.
- **Models:** edge detector vs cloud vision-language model, compared on latency and cost per frame.
- **Review:** low-confidence detections queue for Confirm or Relabel, and the relabel count feeds back as "next training batch".
- **Error path:** a blurred frame trips a "frame quality" gate before inference.

### 03 Intelligent document processing: "Supplier invoice INV-0417"

- **Visual:** a synthetic invoice page with field regions linked by leader lines to an extracted record.
- **Pipeline:** OCR → layout → field extraction → rule validation (totals add up; due date is after issue date).
- **Confidence:** per field; anything below 0.70 waits for a person.
- **Outcome:** a validated record is posted to accounts payable (illustrative).
- **Error path:** a total mismatch fails validation and the document is held.

### 04 Recommendation and personalisation: "Trail shop"

- **Visual:** a 2D embedding map (point cloud with the shopper's neighbourhood ring) beside a ranked shelf.
- **Controls:** shopper profile, session intent, diversity slider, freshness rule.
- **Explanation:** a reason per item (similar / often bought together / diversity / new).
- **Evaluation:** offline NDCG@10 against a popularity baseline, plus a simulated A/B readout with an interval.
- **Guardrail:** an out-of-stock item is suppressed.

### 05 Generative and multimodal AI: "Grounded listing desk"

- **Visual:** a product image tile plus spec-sheet facts, generating a listing in three tones.
- **Grounding:** every sentence carries a source marker.
- **Guardrail:** an unsupported claim ("Lifetime warranty") is highlighted, blocked and cannot be published until edited.
- **Model choice:** large hosted model vs small private model, compared on quality score, cost and latency.
- **Review:** an editor approves and the listing goes to the catalogue (illustrative).

The image is drawn in SVG, not generated.

### 06 Evaluation, inference and monitoring: "Release console"

- **Visual:** confusion matrix; version comparison (F1, p95 latency, cost per 1k); 30-day input-drift line with an alert threshold.
- **Controls:** pick a candidate and a canary percentage (1 / 10 / 50%); rollback rules are written before release.
- **Success path:** canary promoted.
- **Error path:** drift alarm trips, then rollback, then a retraining ticket (illustrative).

**Disclaimer line under the Lab, verbatim proposal:** "Synthetic data and simulated results. These illustrative models were not trained, validated or deployed for any customer."

---

## 9. Technology and real-logo inventory

The existing registry (`src/data/brandAssets.ts`, `docs/brand-asset-inventory.md`) is reused as-is. Previously blocked brands are not re-researched.

### Already approved and reusable

OpenAI, Hugging Face, Supabase, Vercel. Also available but less relevant here: OpenRouter, Figma, Mapbox, Android, Expo, Kotlin.

### Already text tiles (recorded reasons, not re-researched)

Anthropic, Google Gemini, DeepSeek, Alibaba Qwen, Mistral AI, Ollama, AWS, PostgreSQL, Redis.

### New brands checked this round (policy level; asset checks happen in implementation)

| Brand | Finding (source) | Decision |
|---|---|---|
| Python | PSF trademark policy and FAQ: commercial use is encouraged without exclusivity claims; no shape changes; suggested notice "Python and the Python logo are trademarks of the PSF… not affiliated" | **Logo candidate.** Confirm the logo-specific clause and take the official file from python.org/community/logos. Notice line required. |
| Jupyter | jupyter.org/governance/trademarks: referring to the project generally needs no permission; unmodified logos from the brand guide; ® must be shown; commercial *products* need permission | **Logo candidate** (referential use with ®). Confirm that a services-page listing counts as referential. |
| OpenCV | opencv.org media kit: official SVG/PNG; "do not use it to brand your own website or application"; no implied sponsorship; link to OpenCV when used | **Logo candidate**, with the tile linking to opencv.org. |
| NumPy, pandas | NumFOCUS trademark guidelines; specifics not confirmed | **Pending.** Read the NumFOCUS guidelines in implementation; text tile if unclear. |
| PyTorch | PyTorch Foundation brand guidelines with Linux Foundation trademark usage; LF: no logo on websites promoting your services without written permission | **Text tile.** |
| ONNX, MLflow | LF projects; same LF rule | **Text tiles.** |
| TensorFlow | Google brand guidelines; third-party logo use needs pre-approval | **Text tile.** |
| scikit-learn | Brand guidelines (Feb 2025): uses other than academic publications need prior written permission from Probabl | **Text tile.** |
| XGBoost | No formal policy; only an informal forum reply about papers | **Text tile.** |
| Vector databases, GPU inference | Generic categories | **Text tiles.** No NVIDIA mark: partner-only. |

### Classification (Portfolio / Infrastructure / Potential, same rules as before)

- **Portfolio:** Python, OpenAI, Anthropic, Gemini, DeepSeek (ORCHESTRA routes it), PostgreSQL, Supabase.
- **Infrastructure:** AWS, Vercel.
- **Potential:** PyTorch, TensorFlow, scikit-learn, XGBoost, OpenCV, ONNX, NumPy, pandas, Jupyter, MLflow, Hugging Face, Qwen, Mistral, Ollama, vector databases, GPU inference.

These move to Portfolio only if you confirm use in a shipped project.

Implementation reuses `TechEcosystem` and `BrandMark`: local files only, SHA-256 recorded, the inventory regenerated by `scripts/brand-inventory.mjs`.

---

## 10. Portfolio evidence (public assets only; no repositories accessed)

| Project (public) | What the public story supports | What I need from you before claiming more |
|---|---|---|
| **FactoryOS** (2026) | An operational view coordinating "computer vision and predictive maintenance" | Did we build the vision or maintenance models, or the interface over them? Any shareable metric or screenshot? |
| **SQUANT** (2026) | "Five independent models score every regime shift and fuse into a single market state" | Are these our models (ensemble classification)? Model types? Any shareable backtest figure? |
| **MERIDIAN** (2026) | Classifies market regime before sizing; regime scoring and time-in-state | Same as SQUANT: model ownership and type |
| **QuantOS** (2026) | Strategies "validated against a decade of tick history"; AI engine reads results | Backtesting and data pipeline scope; which parts are ML |
| **GeoIQ** (2025) | Probes models, scores visibility, traces sources | Evaluation method (scoring rubric), as evidence for "evaluation and benchmarking" |
| **ORCHESTRA / Console** (2026) | Multi-model routing, vector memory, telemetry | Already public; reused as evidence for inference APIs, retrieval and cost management |
| **YAP** (2025) | One word in, a talking, lip-synced 3D character out | Which parts are generative (voice, animation) and which providers, for multimodal and speech |

Excluded: PREDIKT (not ML), AXIOM (agent page), P2PxBT (excluded), and the design-led sites.

**Rules.** No client names, outcomes or model performance unless you supply verified, publishable figures. Metrics in the Lab are synthetic and never attributed to a portfolio project.

---

## 11. Commercial positioning

### Lifecycle (ten stages, concept 05)

Discovery → Data review → Feasibility (baseline, go/no-go) → Model selection → Prototype → Development → Evaluation → Integration → Deployment → Monitoring.

**Feasibility is an explicit exit.** If a baseline or rules already solve it, we say so.

### Integrate, adapt or build

| | Integrate an existing model | Fine-tune / adapt | Custom ML system |
|---|---|---|---|
| Best for | Language, summarisation, extraction, assistants | Domain tone, formats, narrow repeatable tasks | Forecasts, scoring, vision, ranking on your own data |
| Data needed | Little or none (plus an evaluation set) | Hundreds to thousands of curated examples | Labelled history |
| Speed | Fastest | Medium | Longest |
| Control and privacy | Provider-dependent; private hosting possible | Higher | Highest |
| Run cost at scale | Per call | Lower per call | Lowest per prediction |

**Selection rule shown on the page.** We choose by four things:

- the decision the system supports
- the data available
- the reliability required (the cost of a wrong answer)
- the budget across build *and* run

Most projects start by integrating. Training from scratch is rare and only proposed when the data and economics justify it. This matches the dated market evidence: Menlo reports fine-tuning at 10% of builders.

**Pricing line.** Needed from you. I won't invent a figure.

---

## 12. SEO differentiation

**Primary intent:** "AI development services" / "AI development company", in the sense of building AI and ML systems on the client's data.

**Secondary intents**, served in body copy and FAQ, not as separate pages yet:

- machine learning development services
- predictive analytics / forecasting development
- computer vision development
- document AI / OCR development
- recommendation engine development
- custom AI model development and fine-tuning
- hire AI developers

No volumes are claimed (section 3).

**Proposed metadata**

- **Title:** "AI Development Services: Machine Learning, Computer Vision and GenAI | wwwdot.dev"
- **Description (≈155 chars):** "AI development services: machine learning, forecasting, computer vision, document AI and generative AI, built on your data, evaluated and monitored in production."
- **Canonical:** `https://www.wwwdot.dev/services/ai-development` (unchanged).
- **H1:** "AI Development Services" (unchanged), with the display line as a styled continuation.

**Structured data** (one `@graph`):

- `Service`: serviceType "AI development services", provider Organization, areaServed, and `hasOfferCatalog` with the six clusters.
- `FAQPage` matching the visible FAQ.
- `BreadcrumbList`.
- No price, rating or review markup.

**Cannibalisation controls**

- Remove agent and workflow items from this page's capability list and meta.
- AI Automation and AI Agent Development keep their intents.
- Update this page's entry in `servicePages.ts` and the hub card in `site.ts` only. The frozen pages aren't modified; the agent page already links here through its related list.

**Internal links**

- **Out:** to AI Agent Development ("If your system needs to act, not just predict"), AI Automation, AI SaaS and MVP.
- **In:** hub, footer, sitemap (already present), and related lists on non-frozen `[slug]` pages.

---

## 13. Shared component architecture

| Reuse as-is | Notes |
|---|---|
| `Nav` (with the `inert` fix), `Footer`, `SiteJsonLd`, `LeadForm`, `FloatingWhatsApp`, consent, tracking, attribution | New form key `ai-development` only; no new events |
| `TechEcosystem`, `BrandMark`, `brandAssets.ts`, `brand-inventory.mjs` | Data-driven; a new `src/data/aiDev/tech.ts` |
| Brief builder pattern (`wwwdot:prefill-brief`) | New option sets: outcome, data available, deployment, stage |
| `automation/ui` primitives (`wrap`, `primaryBtn`, `Tag`, `ArrowIcon`) | Same visual language |
| Studio engine pattern (run, busy guard, detail sync, banner, mounted views) | Generalised as a small `useRun` hook *inside the new Lab folder*, without touching the frozen Studio files |

**New code** (all under `src/components/aiDev/` and `src/data/aiDev/`):

- `AiHero` (static SVG bench)
- `EngineeringLab` (shell, rail, view switcher)
- six experiment modules, each owning its synthetic data generator, scenario controls, instrument and console
- tiny shared SVG chart primitives: fan, bars, matrix, scatter, sparkline, written in-house with no chart library
- `ApproachMatrix`, `Lifecycle`, `ServiceClusters`

**Route.** A dedicated `src/app/services/ai-development/page.tsx`, excluded from `[slug]`'s `generateStaticParams`, the same as the other two dedicated pages. The URL is unchanged.

---

## 14. Phased implementation roadmap

| Phase | Scope | Stop for review |
|---|---|---|
| 1 | Dedicated route at the same URL; hero (desktop and mobile); outcome strip; service clusters; approach matrix; lifecycle; FAQ; enquiry with `ai-development` form key and brief builder; metadata, schema, hub copy; Lab placeholder anchor | Yes |
| 2 | Lab shell, rail, mobile view switcher; experiments 01 (forecasting), 02 (vision), 03 (documents), with success, review and error paths | Yes |
| 3 | Experiments 04 (recommendations), 05 (generative), 06 (evaluation and monitoring); synchronised consoles; reduced-motion and keyboard pass | Yes |
| 4 | Technology ecosystem: verify and add candidate logos (Python, Jupyter, OpenCV, NumPy and pandas if permitted), text tiles otherwise; portfolio evidence section with your confirmed facts | Yes |
| 5 | Final verification: suites, Lighthouse before/after, frozen-page diff check, Preview READY, design freeze | Yes |

---

## Open decisions for you

1. Display line: keep "Models that earn their place in production." or supply your own.
2. The pricing line for AI development (your figure, verbatim), or no pricing line.
3. Portfolio confirmations in section 10, especially SQUANT and MERIDIAN model ownership and FactoryOS vision scope.
4. Whether the hub card copy in `site.ts` may drop the agent items (recommended to stop cannibalisation).
5. Experiment names and synthetic scenarios as proposed, or substitutions.

---

## Design freeze (2026-12-17)

Approved and frozen with the Python and Jupyter logos added. OpenCV stays a text tile: its media kit refused automated access, so its terms are unverified. Do not change this page without a new request.
