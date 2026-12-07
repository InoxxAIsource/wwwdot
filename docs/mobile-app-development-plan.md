# Mobile App Development page: plan for approval

Route: `/services/mobile-app-development`  
Branch: `feat/paid-traffic-foundations`  
Status: planning only. No code written. AI Automation and AI Agent Development stay frozen at `2e7b5d6`.  
Prepared: 7 December 2026

Visual concepts (original HTML compositions, rendered at 1440 px and 390 px): desktop hero, mobile hero, Mobile Product Studio (workforce scenario with the synced admin console), three representative app interfaces with their consoles (streaming, e-commerce, fintech), technology logo ecosystem, enquiry section.

---

## 0. Mandatory quality standard (acceptance criteria for every phase)

Benchmarks studied for principles only, never copied: Apple (product as hero, one idea per section), Linear (type precision, restraint, 1 px structure), Stripe (complex systems made visible as diagrams), Vercel (engineering credibility through real detail), Framer (composition and motion with purpose), Nothing (distinctive product presentation, monospace detailing).

The page must show:

- Editorial typography and a clear hierarchy: one display line per section, a short lede, then the visual.
- Considered whitespace, precise alignment on a single 12-column grid, consistent spacing tokens.
- Product compositions that look like real software: designed screens, real navigation, plausible data, loading, success and error states.
- Micro-interactions that explain something (a check-in syncing to a console), never decoration.
- A distinct visual composition per major section. No section is "a grid of cards".
- Excellent mobile layouts (designed at 390 px, not squeezed), WCAG AA contrast, full keyboard use, reduced-motion support, strong loading performance.

The page must avoid: repetitive card grids, generic SaaS templates, heavy gradients and glowing borders, glassmorphism for its own sake, looping decorative animation, stock photography, long technical text without a visual, and phone frames that contain placeholder lists.

Acceptance test: a prospective international client should be able to picture their own app being built at this level. Fewer, exceptional experiences beat many average ones.

---

## 1. Market trends (verified) and research limitations

All figures below come from the named source on the stated date. Where I only had press coverage of a report, I say so.

| Trend | Evidence | Source and date |
|---|---|---|
| Non-game apps now out-earn games, led by generative AI | Consumers spent more in non-game apps than in games for the first time in 2025. Global in-app purchase revenue about $167 billion. AI app downloads grew by about 1.78 billion year on year. The United States remained the largest market by revenue at nearly $60 billion. | Sensor Tower, State of Mobile 2026, 21 Jan 2026 ([report](https://sensortower.com/blog/state-of-mobile-2026), [press release](https://sensortower.com/press/press-release-boosted-by-gen-ai-services-consumers-spent-more-money-in-apps-than-games-for-first-time), [TechCrunch](https://techcrunch.com/2026/01/21/consumers-spent-more-on-mobile-apps-than-games-in-2025-driven-by-ai-app-adoption)) |
| The shift continued in 2026 | Q2 2026: non-game apps about $24.4 billion revenue; generative AI consumer spend up about 108% year on year. | Sensor Tower Q2 2026, via [9to5Mac, 11 Aug 2026](https://9to5mac.com/2026/08/11/report-non-gaming-apps-drove-mobile-spending-growth-in-q2-as-games-fell-4-5/) (press coverage) |
| AI agents inside enterprise apps | Gartner forecast: 40% of enterprise applications will feature task-specific AI agents by the end of 2026, up from under 5% in 2025. This is a forecast, not an outcome. | [Gartner press release, 26 Aug 2025](https://www.gartner.com/en/newsroom/press-releases/2025-08-26-gartner-predicts-40-percent-of-enterprise-apps-will-feature-task-specific-ai-agents-by-2026-up-from-less-than-5-percent-in-2025) |
| Mobile apps are being rethought around AI | Gartner research abstract advises API-first architectures and on-device AI for mobile. Full report is paywalled; only the abstract was read. | Gartner, "How to Rethink Mobile Apps in the Age of AI", 2 Jul 2026 (abstract seen in search results; I could not confirm its document URL, so no link is given) |
| Custom software built on AI-native platforms | Gartner forecast: by 2030, 40% of enterprise application portfolios will be custom apps built with AI-native development platforms, up from 2% in 2025. | [Gartner, 18 Nov 2026](https://www.gartner.com/en/newsroom/press-releases/2026-11-18-gartner-identifies-the-top-strategic-technology-trends-in-software-engineering-for-2026-and-beyond) |
| Store compliance is getting heavier (Android) | New apps and updates must target Android 16 (API 36) by 31 Aug 2026. Android developer verification enforcement starts 30 Sep 2026 in Brazil, Indonesia, Singapore and Thailand, expanding globally in 2027. | [Google Play target API](https://support.google.com/googleplay/android-developer/answer/11926878), [Android Developers Blog, Jun 2026](https://android-developers.googleblog.com/2026/06/android-developer-verification.html) |
| Store compliance is getting heavier (Apple) | Since 28 Apr 2026, App Store uploads must be built with Xcode 26 and the iOS 26 SDK. New age-rating questions were due by 31 Jan 2026. Texas SB2420 age-assurance rules took effect 1 Jan 2026. | [Apple upcoming requirements](https://developer.apple.com/news/upcoming-requirements/), [Apple news](https://developer.apple.com/news/?id=r9dcmrv) |
| React Native has fully moved to the New Architecture | Expo SDK 55 and later cannot disable the New Architecture. SDK 56 (21 May 2026) ships React Native 0.85. Expo reports about 83% of SDK 54 projects built with EAS already used it in Jan 2026. SDK 58 (15 Oct 2026) supports iOS 27. | [Expo New Architecture guide](https://docs.expo.dev/guides/new-architecture), [SDK 56](https://expo.dev/changelog/sdk-56), [SDK 58](https://expo.dev/sdk/58) |

What this means for the page:

1. Buyers want a product, not an app: AI features, a backend and a business console. This supports the hero line.
2. Store rules change every year. "Release assistance" and "ongoing support" are real buyer needs. We help with submission; we never promise approval.
3. Cross-platform is mainstream and stable. We still present native as an option where the product needs it.
4. Enterprise buyers will ask how AI features are controlled. We can link to the AI Agent Development page for depth.

Research limitations, stated plainly:

- **No search volumes or CPC.** Reliable figures need Google Ads Keyword Planner or a paid SEO tool, and I was told not to touch external accounts. I have not estimated any. Suggested next step for you: run the keyword list in section 10 through Keyword Planner for the US, UAE, UK and Germany.
- **No framework market shares.** I could not read the official Stack Overflow 2025 framework figures, and the numbers I found were second-hand, so none are used.
- **Excluded claims.** A widely repeated "75% of new apps will be low-code by 2026" figure could not be traced to a primary Gartner source and is excluded. Vendor "trend" blogs were read for themes only.
- The page itself will not quote market statistics unless you approve them; they serve the plan, not the copy.

---

## 2. Service coverage and evidence

Evidence rules (same three levels as the frozen pages):

- **Portfolio**: shown in our own public portfolio, or in CollectionOS once you approve its assets.
- **Infrastructure**: development and infrastructure experience, not a claim of a shipped mobile app.
- **Potential**: something we can build, depending on scope. Not presented as a delivery.

Important honesty point: the public portfolio contains web products, not shipped mobile apps. The only mobile proof is CollectionOS (Android), which stays unpublished until you supply approved assets. So on this page, "Portfolio" for a category means "we have shipped this kind of product, on the web", and the copy says so.

| Category | Basis on this page | Evidence |
|---|---|---|
| Android application development | Portfolio after CollectionOS approval, Potential before | CollectionOS field collector app (your statement; not yet verified by me) |
| iOS application development | Potential | No shipped iOS app in the portfolio |
| Cross-platform applications | Potential | Depends on the CollectionOS stack; see open questions |
| Native application development | Potential | Same |
| AI-powered mobile applications | Portfolio (web), Potential (mobile) | ORCHESTRA, GeoIQ, YAP use model integrations on the web |
| Enterprise and workforce applications | Portfolio after CollectionOS approval | CollectionOS: GPS tracking, biometric attendance, web dashboard |
| E-commerce applications | Portfolio (web) | AUREN, VIVID storefronts |
| OTT and streaming applications | Potential | None |
| Fintech and payment applications | Portfolio (web, trading interfaces), Potential (consumer payments) | HYPE Terminal, QuantOS, SQUANT, Meridian; P2PxBT escrow |
| Marketplace platforms | Portfolio (web) | P2PxBT escrow marketplace |
| On-demand booking and delivery | Potential | None |
| Healthcare applications | Potential | None. No compliance certification is claimed. |
| Real estate and hospitality | Portfolio (web presentation), Potential (app) | AURA |
| Logistics and field operations | Portfolio after CollectionOS approval | CollectionOS |
| Education and learning | Potential | None |
| Mobile SaaS products | Portfolio (web SaaS), Potential (mobile) | ORCHESTRA, GeoIQ |
| Custom business applications | Portfolio (web) | FactoryOS operations platform |

Crypto-heavy work (P2PxBT, PREDIKT, L1 Chain, AXIOM) is not featured on this page; only the escrow-marketplace pattern is mentioned, without crypto wording, if you agree.

Full product-engineering scope covered on the page (section "Anatomy of an app", one interactive diagram, not twenty cards): product discovery, UI/UX design, interactive prototypes, mobile frontend, backend and APIs, databases, authentication and permissions, AI integrations, payments and subscriptions, GPS, maps and geofencing, push notifications, real-time communication, media streaming, offline capability, device integrations, admin dashboards, analytics and reporting, cloud infrastructure, testing, Google Play and App Store release assistance, documentation and agreed ongoing support.

Wording rules: "release assistance", never "guaranteed approval"; no security certifications claimed; "ownership under agreed terms", never "you own everything".

---

## 3. Page structure

Each section has one job and its own composition.

| # | Section | Job | Composition |
|---|---|---|---|
| 1 | Hero | Say what we are in five seconds | Launch-style stage: three designed app screens in front of a live admin console, connected by real-looking API events |
| 2 | Platforms band | Answer "Android, iOS or both?" | One quiet horizontal band: Android, iOS, cross-platform, native, each with a single sentence on when we choose it |
| 3 | Mobile Product Studio | Flagship proof of capability | Interactive: phone, sync rail, admin console and architecture strip |
| 4 | Mid-page CTA | Capture intent right after the Studio | Existing approved CTA pattern from the AI Automation page, reused unchanged |
| 5 | What we build | Cover all 17 categories honestly | Editorial index (three columns of grouped names with evidence labels), not cards. Hover or focus reveals one line. |
| 6 | Anatomy of an app | Show full product engineering | Exploded-layer diagram: the device at the centre, layers fanned out (interface, logic, data, services, operations); selecting a layer explains it |
| 7 | Proof | Real work, honestly labelled | CollectionOS feature (once approved) plus a slim strip of related web work with the "shipped on the web" label |
| 8 | Technology | What we use, and how we know it | Grouped logo ecosystem with Portfolio, Infrastructure and Potential labels |
| 9 | How we work | Lifecycle, scoping, ownership, support | Horizontal timeline (Discover, Design, Build, Test, Release, Support) with what you get at each step; store and ownership disclaimers here |
| 10 | FAQ | Objections and SEO | Accordion, matched to FAQPage schema |
| 11 | Enquiry | Convert | Brief builder above the existing LeadForm |

---

## 4. Hero visual concept

Desktop (concept 01): headline "More than an app. A complete digital business." with the second sentence in amber. Supporting copy: "Android and iOS applications, engineered together with the backend, intelligent features and management systems your business runs on." Primary CTA "Discuss Your App", secondary "Explore the Product Studio", then a single line of capabilities.

The stage on the right is the signature: three designed screens from three different products (a light workforce app, a warm editorial commerce app, a dark AI assistant), each with its own visual system, standing in front of a dimmed operations console. Two monospace event tags ("POST /attendance · 201 · 140 ms", "order.paid → console") show that the apps and the console are one system. All content is fictional and labelled illustrative.

Mobile (concept 02): headline and both CTAs first, then one phone (commerce) with a live console card overlapping its base. No 3D on mobile.

Implementation notes: everything is HTML, CSS and inline SVG, no images. The LCP element is the headline text. With motion allowed: one entrance rise (about 600 ms) and a single event-tag pulse when the hero enters view. Reduced motion: static. This layout is different from both frozen heroes (no blueprint grid, no trace panel).

H1 decision needed: the display line has no keyword. Recommendation: keep the eyebrow "Mobile app development" inside the H1 element (visually as now), so the H1 reads "Mobile app development. More than an app. A complete digital business." Alternative: H1 "Mobile App Development" with the display line as a styled paragraph.

---

## 5. Mobile Product Studio concept

Purpose: let a visitor pick an app type and see the whole product: the app, what happens on the server, and what the business sees.

Layout (concept 03):

- **Category switch**: six segments (Workforce, E-commerce, Streaming, AI assistant, Booking, Fintech). Accessible as a tablist.
- **Phone**: a working prototype of the chosen app with its own visual system, real navigation and three to five screens.
- **Sync rail**: when the visitor performs an action, a request packet travels to the console (for example `POST /v1/attendance → 201 Created · 140 ms`).
- **Admin console**: a scenario-specific dashboard. The new event appears highlighted at the top of the feed, and affected numbers change (for example "On shift 126 → 127").
- **Architecture strip**: the layers that took part light up (app, API and auth, database, workers, real-time, admin).
- **States row**: loading, success and error for the current action, each reachable on purpose (for example "Try from outside the geofence").
- **Outcomes**: three or four plain-language business outcomes. No invented numbers.

How it works technically: one client island, loaded when it nears the viewport. Scenarios are plain data plus one screen module and one console module each, so every app can look different without duplicating logic. A tiny in-memory event bus connects phone actions to the console and the architecture strip. No network requests, no real payments, no location, camera or microphone access; tests will assert zero requests during interaction, as on the agent page.

Accessibility: all controls are real buttons; the console feed is an `aria-live="polite"` region; the phone has a text label describing the current screen; keyboard order is category, phone, console. Reduced motion: no packet travel, the console updates instantly.

Mobile layout: phone first, then a segmented switch "App · Console · Architecture" so the visitor can see the effect of an action without a cramped side-by-side.

No-JavaScript fallback: a static snapshot of the workforce scenario after the action (phone, console row, architecture), as in concept 03.

---

## 6. Application demonstration scenarios

All names, people, orders and amounts are fictional. Each app has its own visual identity so no two look alike.

### 6.1 Enterprise workforce: "Fieldline" (light, utilitarian, amber accent)

- Screens: Today (shift, geofence map, check-in), Check-in (face verification simulated, geofence check), Visit report (photo placeholder, notes, signature, saved offline), Route.
- Workflow: check in at site → visit → report captured offline → synced when online.
- States: locating; checked in; outside geofence (error, supervisor notified); offline queue (3 pending → 0).
- Console: field operations map with geofences, on-shift count, live visit feed, exceptions queue with approve/reject.
- Architecture: Android app (Kotlin or React Native), Node.js API with roles, PostgreSQL, Redis job queue for payroll exports, WebSocket to the console, push notifications.
- Integrations: maps, on-device face matching (simulated), SMS one-time codes.
- Outcomes: attendance verified at the point of work; visits visible as they happen; payroll-ready records; works offline.
- Relation to CollectionOS: inspired by the same problem space, deliberately generic, no CollectionOS data or screens.

### 6.2 E-commerce: "Maison Rue" (warm editorial, serif display)

- Screens: Home, Product, Bag, Checkout (test mode), Order tracking.
- Workflow: add to bag → pay (simulated) → order tracked; push offer for back-in-stock.
- States: payment processing; paid; card declined (test card).
- Console: orders feed, stock change (11 → 10), fulfilment pick list, abandoned-cart recovery.
- Architecture: cross-platform app, commerce API (custom or headless), PostgreSQL, payment gateway webhooks, push.
- Outcomes: one catalogue for app and web; orders and stock update in real time; recovery of abandoned carts.

### 6.3 OTT and streaming: "Nightreel" (cinematic dark, crimson accent)

- Screens: Home rails, Title, Player (simulated video frames, no real stream), Downloads, Subscription paywall.
- Workflow: subscribe (simulated) → play → download for offline.
- States: buffering; playing; download complete; entitlement expired (error).
- Console: content schedule, concurrent streams, rebuffer rate, completion per episode.
- Architecture: adaptive streaming (HLS) through a CDN, optional DRM, store billing or a subscription service, analytics events.
- Outcomes: one content operation across app and TV; subscription status consistent everywhere; audience insight per title.

### 6.4 AI assistant: "Atlas" (calm dark, warm gradient mark)

- Screens: Chat, tool-call detail, handoff to a person, conversation history.
- Workflow: customer asks about an order → assistant calls a scoped tool → answers → offers live tracking or a person.
- States: thinking; tool call succeeded; tool call refused by policy; handoff.
- Console: conversation review, tool-call log, cost meter, escalation queue.
- Architecture: model gateway (provider-neutral), retrieval over help content, tools through the business API or MCP, guardrails, human handoff.
- Outcomes: faster answers on routine questions; every action logged; people handle what needs judgement. Links to the AI Agent Development page.

### 6.5 Marketplace and booking: "Fixwell" home services (bright, friendly, teal accent)

- Screens: Search by service, provider profile, time-slot picker, booking confirmed, provider on the way (live map, simulated).
- Workflow: pick provider → choose slot → pay deposit (simulated) → track arrival.
- States: slot just taken (conflict error); booking confirmed; provider delayed.
- Console: bookings calendar, dispatch board, provider payouts, ratings moderation.
- Architecture: customer app and provider app, scheduling service, geo queries, split payments through a gateway, notifications.
- Outcomes: no double bookings; live dispatch; payouts reconciled.

### 6.6 Fintech: "Ledgerly" wallet (deep green, precise numerals)

- Screens: Balance and card, Send money, Confirm (biometric simulated), Receipt, Card controls.
- Workflow: send $60 to a contact → risk check → cleared → ledger entries written.
- States: pending; sent; blocked by a velocity rule (error with explanation).
- Console: transaction ledger (double entry), risk rules, KYC review queue, audit trail.
- Architecture: app, API, ledger database, licensed banking or payments provider, webhooks, audit logging.
- Compliance wording: regulated functions run through licensed providers; we do not hold funds; no certification is claimed.
- Outcomes: every movement traceable; risk rules explainable; support sees what the customer sees.

---

## 7. Technology ecosystem and logos

Logo rule (unchanged from the approved approach): a graphical symbol appears only where the owner's published terms allow this kind of use. A silent policy, a remove-on-request arrangement, a personal-use-only licence or a partner-only licence is not permission. No monograms, no lookalikes. Files are downloaded from the owner, stored in `/public/brands`, used unmodified, recorded in `docs/brand-asset-inventory.md`. Downloading needs your go-ahead at implementation time.

Terms checked on 7 December 2026 (official pages only):

| Technology | Logo decision | Basis |
|---|---|---|
| Android | **Symbol permitted: the Android robot**, with the required Creative Commons attribution line in the section footnote. The Android logo and wordmark are not used. | [Android brand guidelines](https://developer.android.com/distribute/marketing-tools/brand-guidelines): robot under CC BY 3.0; other Android marks need brand-team approval |
| Apple iOS | Text tile | [Apple guidelines](https://www.apple.com/legal/intellectual-property/guidelinesfor3rdparties.html): Apple logo only for authorised licensees |
| Kotlin | Conditional: full lockup only (mark may not be separated from the text) | [Kotlin brand assets](https://kotlinlang.org/docs/kotlin-brand-assets.html). Usage rules are published, but no explicit statement of who may use it. Your decision. |
| Swift | Text tile | Trademark of Apple Inc., no third-party logo terms found |
| React Native | Text tile | No official brand guidelines found |
| Expo and EAS | **Symbol permitted** | [Expo brand](https://expo.dev/brand): a permitted logo may be used "to inform others that your project integrates with Expo", less prominently than our own brand |
| Flutter | Text tile | [Flutter brand](https://docs.flutter.dev/brand): logo use allowed on personal sites only; commercial use needs written permission |
| Dart | Text tile | [Dart brand](https://dart.dev/brand): same personal-site-only rule |
| Firebase | Text tile | [Firebase guidelines](https://firebase.google.com/brand-guidelines): lockup for slides and blog posts; not in a way that suggests involvement |
| Supabase | **Symbol permitted** | [Supabase brand](https://supabase.com/brand): "Use the Supabase logos only to refer to Supabase"; icon suited to rows of logos |
| PostgreSQL | Text tile | [Trademark policy](https://www.postgresql.org/about/policies/trademarks/): fair use covers the names, not the elephant logo |
| Node.js | To verify at implementation | Branding page offers logos; the OpenJS trademark policy is a PDF I have not yet read in full |
| AWS | Text tile | [AWS trademark guidelines](https://aws.amazon.com/trademark-guidelines/): "Powered by AWS" only for customer content on AWS; partner badges for partners |
| Redis | **Permitted with attribution** ("Redis is a registered trademark of Redis Ltd.") | [Redis trademark policy](https://redis.io/legal/trademark-policy/): may identify Redis in an informational context |
| Docker | Text tile | [Docker guidelines](https://www.docker.com/legal/trademark-guidelines/): logos only after authorisation |
| Vercel | **Symbol permitted** | [Vercel brands](https://vercel.com/geist/brands): symbol allowed where several brands' symbols are shown |
| Stripe | Text tile | Marks Usage Agreement; the badge is for businesses taking payments with Stripe |
| Razorpay | Text tile | Assets subject to a usage agreement not yet reviewed |
| Google Maps | Text tile | Maps logos are Google trademarks; the geo guidelines cover map imagery, not logo use |
| Mapbox | **Lockup permitted** (wordmark with icon, black or white, at least 30 px high) | [Mapbox brand guidelines](https://www.mapbox.com/brand-guidelines) |
| OpenAI | **Symbol permitted** (already in the registry) | Existing inventory |
| Anthropic, Gemini | Text tiles | Already researched; not repeated |
| Twilio | Text tile | [Twilio trademark](https://www.twilio.com/en-us/legal/trademark): logos need express written permission |
| Figma | **Symbol permitted** | [Figma brand](https://www.figma.com/using-the-figma-brand/): may use marks to identify Figma, truthfully |
| Google Play | Text tile | Play name and icon limited to licensed devices; the badge is for promoting a specific app |
| Apple App Store | Text tile | The badge is for promoting your own app; standalone Apple logo not allowed |
| GitHub | To verify at implementation | Brand site has logos; third-party terms not yet confirmed |
| Sentry | Text tile | Branding page states no third-party terms |
| RevenueCat, OneSignal | Text tiles | No official brand page found |

Result: 8 graphical marks are permitted (Android robot, Expo, Supabase, Redis, Vercel, Mapbox lockup, Figma, OpenAI), 3 need a final check or your decision (Kotlin, Node.js, GitHub), the rest are premium text tiles.

Classification on this page (must match the evidence in section 2):

- Portfolio: Next.js, React, Node.js, PostgreSQL, Supabase, WebSocket, GPT, Claude, Gemini (as on the frozen pages).
- Infrastructure: AWS, Vercel, Redis, GitHub.
- Potential: Kotlin, Swift, React Native, Expo and EAS, Flutter, Dart, Firebase, Docker, Stripe, Razorpay, Google Maps, Mapbox, Twilio, Figma, Sentry, RevenueCat, OneSignal, Google Play and App Store release.
- Android, Kotlin or React Native move to Portfolio only when CollectionOS evidence is approved and its stack is confirmed by you.

---

## 8. Portfolio and asset requirements

### CollectionOS: proposed positioning (text only; nothing published yet)

> **CollectionOS** · Enterprise field operations  
> An Android app for field collection teams, with GPS tracking, biometric attendance and offline-ready visit records, connected to a web management dashboard and backend. Supervisors see who is where and what was collected, as it happens.  
> Role: product design, Android app, backend and dashboard (to confirm)

I have not accessed its repository, environment or records.

Assets needed from you before it can appear:

- 3 to 5 Android screens and 2 dashboard screens, anonymised (no real names, phone numbers, locations, amounts, IDs or client logos). PNG, native device resolution (for example 1080 × 2400 for Android, 1920 × 1080 for the dashboard).
- Written confirmation of what can be said: client name or "enterprise client", year, your role, and the app's stack (Kotlin, React Native or other).
- Any figures you want shown, with their source.

### Other portfolio items, classified for this page

| Item | Use on this page | Label |
|---|---|---|
| FactoryOS | Proof of real-time operations dashboards | Shipped on the web |
| ORCHESTRA Console | Proof of live consoles | Shipped on the web |
| AUREN, VIVID | Proof of premium commerce front ends | Shipped on the web |
| ORCHESTRA, GeoIQ, YAP | Proof of AI integration | Shipped on the web |
| AURA | Real-estate presentation | Shipped on the web |
| P2PxBT | Escrow marketplace pattern (no crypto wording) | Shipped on the web; your call |
| HYPE Terminal, QuantOS, SQUANT, Meridian | Not featured (trading focus) | Omit |
| AXIOM, PREDIKT, L1 Chain | Not featured | Omit |

Illustrative apps in the Studio (Fieldline, Maison Rue, Nightreel, Atlas, Fixwell, Ledgerly) are always labelled "Illustrative · fictional data" and never presented as client work.

External images: none required. Every composition is built in code (HTML, CSS, SVG). No stock photography. If you later want lifestyle photography, it should be commissioned or properly licensed; I would not source it.

---

## 9. Conversion strategy

- Reuse: `LeadForm` with a new `config` (form key `mobile-app-development`), the contact API `LANDING_FORMS` entry, existing consent, attribution and `generate_lead` / `qualified_lead` events, and the `WhatsAppButton` (stays hidden while the number is empty).
- No new analytics events. The brief builder is local UI only.
- CTA placements: hero (primary and secondary), the existing mid-page CTA pattern directly after the Studio, and the final enquiry. No extra CTA sections.
- Brief builder (concept 06): product type, platforms and needs as toggle chips; a one-sentence brief updates live and pre-fills the message field, which stays editable. It never submits on its own.
- What happens next: scoping call → written scope and estimate → build plan.
- Lifecycle and commercial wording (How we work): discovery, design, build, test, release assistance, support; fixed-scope or phased engagements; deployment to your accounts; code and assets transferred "under the agreed terms"; support "as agreed". Store approval: "We prepare and submit to Google Play and the App Store with you. Approval is decided by Google and Apple."
- Pricing line: only if you supply one (as on the agent page).

---

## 10. SEO and navigation

- Title (proposal): "Mobile App Development Services | Android, iOS and Cross-Platform"
- Description (proposal): "Android, iOS and cross-platform mobile apps engineered with the backend, AI features and admin dashboards behind them. From discovery to store release and support."
- Canonical: `https://www.wwwdot.dev/services/mobile-app-development`. Indexable (it is a core service page), unlike the AI Automation landing page.
- Structured data: one self-contained graph, as on the agent page: WebPage, BreadcrumbList, Service (serviceType "Mobile application development", provider = existing Organization, areaServed United States, United Arab Emirates, European Union), FAQPage matching the visible FAQ. No prices, ratings or reviews.
- Sitemap: add the URL. Service directory: a `servicePages` entry so `/services` lists it, excluded from `[slug]` static params exactly like the agent page. Footer: add "Mobile App Development" to the services column only.
- Internal links out: AI Agent Development (from the AI assistant scenario), AI SaaS Development (mobile SaaS), MVP Development (first release), Full-Stack Development (backend and admin), Marketplace Development (booking), Payments and Finance Automation (fintech). Links in: hub, footer, and later the homepage services list (only with your approval, since it is outside this page).

Keyword focus (to check volumes in Keyword Planner): mobile app development services, mobile app development company, android app development services, ios app development company, cross platform app development, react native app development, custom mobile app development, enterprise mobile app development, on-demand app development, ott app development, fintech app development, ai mobile app development; regional variants such as "app development company Dubai" and "mobile app development USA".

Overlap and how to separate:

| Existing page | Overlap | Separation |
|---|---|---|
| MVP Development | "web and mobile-ready product builds" | MVP owns speed-to-first-release and validation; Mobile owns platforms, app categories and store release. Cross-link "launching a first version" to MVP. |
| Full-Stack Development | "mobile-friendly progressive web apps" | Full-Stack owns web apps and PWAs; Mobile owns native and cross-platform store apps. |
| AI SaaS Development | mobile SaaS products | AI SaaS owns SaaS platforms; Mobile mentions mobile SaaS clients and links there. |
| AI Agent Development | AI assistant in apps | Mobile shows an in-app assistant; depth and governance link to the agent page. |
| Marketplace Development | marketplaces and booking | Mobile covers the apps; marketplace mechanics link to that page. |

---

## 11. Shared and new components

Reused unchanged: `LeadForm`, `WhatsAppButton`, `Reveal`, `automation/ui` primitives (`Eyebrow`, `Tag`, `primaryBtn`, `wrap`), `BrandMark` and `brandAssets.ts`, the contact API and tracking, the JSON-LD graph pattern. Frozen pages are not touched.

Registry extension (no change for the frozen pages): optional `attribution` text (Android robot, Redis) and a `lockup` flag (Mapbox, Kotlin) so a full lockup can replace symbol plus name without duplicating the name.

New:

- `src/app/services/mobile-app-development/page.tsx`
- `src/data/mobileDev/` content, scenarios, categories, stack
- `src/lib/mobileSchema.ts`
- `src/components/mobile/`
  - `DeviceFrame` (one phone frame, sizes for hero, studio and mobile)
  - `Hero`
  - `studio/` (client island): `ProductStudio`, `SyncRail`, `ArchitectureStrip`, an event bus, and one screen module plus one console module per scenario (six of each, each with its own visual system)
  - `CategoryIndex`, `AppAnatomy`, `ProofSection`, `TechEcosystem`, `ProcessTimeline`, `BriefBuilder`, `Faq`

Performance budget: the hero ships no client JavaScript beyond the shared layout; the Studio island loads when it approaches the viewport and renders only the active scenario; no images except local logos (and CollectionOS later). Target: mobile Lighthouse performance in the same range as the agent page (90+), accessibility 100, CLS 0, measured once at the end.

---

## 12. Phased implementation roadmap

| Phase | Scope | Review gate |
|---|---|---|
| 0 | Your approval of this plan, the concepts and the open decisions below | Now |
| 1 | Route, metadata, schema, sitemap, hub entry, footer link; hero; platforms band; What we build; How we work; FAQ; enquiry with brief builder (static content first) | Screenshots and Preview |
| 2 | Mobile Product Studio framework plus three scenarios: Workforce, E-commerce, AI assistant | Interactive review on Preview |
| 3 | Remaining scenarios: Streaming, Booking, Fintech; console sync polish; mobile App/Console/Architecture switch | Review |
| 4 | Anatomy of an app; technology ecosystem with approved logo downloads and inventory update | Review |
| 5 | CollectionOS proof section, once you supply approved anonymised assets | Review |
| 6 | Targeted checks (types, build, accessibility, responsive 320 to 1920, reduced motion, no network from the Studio, form and tracking, one mobile Lighthouse run), commit, push, Preview READY | Final |

Each phase is committed and pushed to `feat/paid-traffic-foundations` only. No merge to main, no production deploy, no external account changes. Node.js only.

---

## Open decisions for you

1. H1: keyword inside the H1 with the display line (recommended), or "Mobile App Development" as a separate H1.
2. CollectionOS: can it be named, how should the client be described, and what is the Android app built with (Kotlin, React Native, other)?
3. Logos: approve downloading the 8 permitted marks; decide Kotlin (lockup only) and let me confirm Node.js and GitHub at implementation.
4. P2PxBT: include the escrow-marketplace pattern without crypto wording, or omit.
5. Pricing line: provide one, or leave it out.
6. Approve starting Phase 1.
