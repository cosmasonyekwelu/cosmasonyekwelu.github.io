/**
 * Central content & configuration file for cosmasonyekwelu.com
 * Edit this file to update projects, stack, workflows, challenge progress,
 * social links, resume link, or the contact form endpoint — no HTML/CSS edits needed.
 */

/**
 * Contact Form Endpoint (Formspree or Web3Forms).
 * 1. Create a free form at https://formspree.io/ (pointed to onyecosmas@gmail.com)
 *    and paste your endpoint below, e.g. "https://formspree.io/f/xabcdefg"
 *    OR use Web3Forms ("https://api.web3forms.com/submit") and set WEB3FORMS_ACCESS_KEY.
 * 2. While left as the placeholder string below, submitting the form gracefully
 *    offers a pre-filled mailto: dispatch fallback with zero broken UX.
 */
export const CONTACT_FORM_ENDPOINT = "https://formspree.io/f/YOUR_FORMSPREE_ID";
export const WEB3FORMS_ACCESS_KEY = ""; // Optional if using Web3Forms instead of Formspree

export const SITE = {
  name: "Cosmas Onyekwelu",
  shortName: "Cosmas",
  monogram: "CO",
  handle: "@CosmasOnyekwelu",
  email: "onyecosmas@gmail.com",
  location: "Lagos, Nigeria",
  timezone: "Africa/Lagos",
  timezoneLabel: "WAT · UTC+1",
  canonicalUrl: "https://cosmasonyekwelu.com/",
  copyrightYear: 2026,
  /**
   * Drop your resume PDF in ./assets/Cosmas-Onyekwelu-Resume.pdf and set:
   * resumeUrl: "./assets/Cosmas-Onyekwelu-Resume.pdf"
   * While null, the Cmd+K menu offers a one-click Resume Request shortcut.
   */
  resumeUrl: null,
  availability: {
    code: "DESK: OPEN",
    summary: "Open for backend/full-stack roles, AI automation builds & select advisory",
  },
  headline: "Practical software for business, agents, and live markets.",
  subheadline:
    "Lagos-based backend-leaning full-stack developer, AI Automation Specialist, and active OTC crypto trader. I engineer CRMs, autonomous workflows, and market tooling grounded in real execution, risk, and liquidity.",
  proofBar: [
    { label: "BASE", value: "Lagos, NG (UTC+1)" },
    { label: "EDGE", value: "Backend × Agents × OTC" },
    { label: "SHIPPED", value: "3 Live Systems · 2 AI Slots Open" },
    { label: "NEXT SPRINT", value: "30 AI Products · Jan 1, 2027" },
  ],
  tickerItems: [
    "BACKEND ARCHITECTURE",
    "AI AGENTS & N8N",
    "OTC CRYPTO DESK",
    "NODE.JS + PYTHON",
    "FASTAPI + EXPRESS",
    "CLAUDE & OPENAI API",
    "POSTGRESQL + MONGODB",
    "WEBSOCKETS & REAL-TIME",
    "RISK & LIQUIDITY THINKING",
    "100 DAYS OF BUILDING WITH AI",
  ],
  socialLinks: [
    {
      name: "GitHub",
      handle: "cosmasonyekwelu",
      url: "https://github.com/cosmasonyekwelu",
      tier: "primary",
    },
    {
      name: "LinkedIn",
      handle: "in/cosmasonyekwelu",
      url: "https://www.linkedin.com/in/cosmasonyekwelu",
      tier: "primary",
    },
    {
      name: "X",
      handle: "@CosmasOnyekwelu",
      url: "https://x.com/CosmasOnyekwelu",
      tier: "primary",
    },
    {
      name: "Substack",
      handle: "cosmasonyekwelu.substack.com",
      url: "https://cosmasonyekwelu.substack.com",
      tier: "primary",
    },
    {
      name: "Medium",
      handle: "@cosmasonyekwelu",
      url: "https://medium.com/@cosmasonyekwelu",
      tier: "primary",
    },
    {
      name: "Instagram",
      handle: "@cosmasonyekwelu",
      url: "https://www.instagram.com/cosmasonyekwelu",
      tier: "social",
    },
    {
      name: "TikTok",
      handle: "@cosmasonyekwelu",
      url: "https://www.tiktok.com/@cosmasonyekwelu",
      tier: "social",
    },
    {
      name: "Facebook",
      handle: "cosmasonyekwelu",
      url: "https://www.facebook.com/cosmasonyekwelu",
      tier: "social",
    },
  ],
  aboutIntro:
    "My path isn't one continuous ten-year software streak—it's three distinct chapters that sharpened how I build under real constraints.",
  aboutPhases: [
    {
      phase: "PHASE 01",
      tag: "FOUNDATION",
      title: "First Principles in Web Development",
      summary:
        "I started out building for the web—learning how interfaces talk to servers, how relational and document stores hold state, and why straightforward engineering beats fragile abstractions.",
      edge: "Learned to ship dependable tools before chasing trends.",
    },
    {
      phase: "PHASE 02",
      tag: "MARKETS & EXECUTION",
      title: "Years on the OTC Crypto Trading Desk",
      summary:
        "I spent dedicated years operating as an active OTC crypto trader—quoting live spreads, managing counterparty risk, verifying on-chain settlements, and moving liquidity when timing mattered.",
      edge: "Trading trained my product judgment: latency costs money, ambiguity breaks trust, and operational software must hold up on volatile days.",
    },
    {
      phase: "PHASE 03",
      tag: "CURRENT CHAPTER",
      title: "Return to Software × Agentic AI",
      summary:
        "As LLMs, tool-calling agents, and workflow automation engines matured, I returned full-force to backend-leaning software engineering—shipping business CRMs, n8n/AI pipelines, and market utilities.",
      edge: "Next milestone: 100 Days of Building with AI, opening with 30 products in 30 days on January 1, 2027.",
    },
  ],
};

export const WORKFLOWS = [
  {
    id: "ai-automation",
    code: "01 // AI AUTOMATION & AGENTS",
    title: "AI Automation & Agents",
    description:
      "Bounded, schema-validated AI agents and n8n pipelines that connect inbound events directly to business actions—triaging leads, enriching CRM records, and routing exceptions cleanly.",
    outcomes: [
      "Strict JSON schema validation on every LLM step",
      "n8n + FastAPI webhook orchestration with retries & guardrails",
      "Human-in-the-loop escalation when confidence drops below threshold",
    ],
    stackTags: ["n8n", "Claude API", "OpenAI", "FastAPI", "PostgreSQL"],
    workflowTitle: "PIPELINE // INBOUND LEAD → ENRICH → CRM DISPATCH",
    workflowSubtitle: "Event-driven qualification & automated follow-up trace",
    summaryMetric: { label: "AVG EXECUTION", value: "612ms · 0 manual clicks" },
    nodes: [
      {
        id: "trigger",
        step: "01",
        label: "Webhook Trigger",
        service: "n8n / API Gate",
        latencyMs: 38,
        logLine: "RECV POST /hooks/inbound-lead · sig_verified=true · source=web",
        spec: "Validates webhook signature, rejects spam/honeypot traffic, and normalizes contact metadata.",
        payload: {
          event: "lead.created",
          company: "Kora Logistics NG",
          intent: "WhatsApp + CRM automation pipeline",
          verified: true,
        },
      },
      {
        id: "classify",
        step: "02",
        label: "Agent Classifier",
        service: "Claude Tool Call",
        latencyMs: 342,
        logLine: "LLM_EXEC intent=high_value_automation · confidence=0.94 · schema=OK",
        spec: "Runs structured extraction with strict output schema so downstream systems never parse brittle prose.",
        payload: {
          tier: "PRIORITY_A",
          lane: "AI_AUTOMATION",
          confidence: 0.94,
          human_review: false,
        },
      },
      {
        id: "sync",
        step: "03",
        label: "CRM Upsert",
        service: "Zura API / DB",
        latencyMs: 118,
        logLine: "DB_UPSERT deal_id=ZR-4092 · stage=QUALIFIED · owner=cosmas",
        spec: "Idempotently creates or updates the CRM contact and writes the structured AI brief to the activity log.",
        payload: {
          deal_id: "ZR-4092",
          stage: "QUALIFIED",
          deduped: true,
          latency_ms: 118,
        },
      },
      {
        id: "dispatch",
        step: "04",
        label: "Operator Dispatch",
        service: "Email + Alert",
        latencyMs: 114,
        logLine: "DISPATCHED draft_reply=queued · operator_ping=sent · SETTLED",
        spec: "Queues a context-aware reply draft and pushes a one-tap approval ping to the operator.",
        payload: {
          channel: "email+telegram",
          draft_ready: true,
          status: "SETTLED",
        },
      },
    ],
  },
  {
    id: "product-engineering",
    code: "02 // PRODUCT ENGINEERING",
    title: "Product Engineering",
    description:
      "Backend-leaning web applications built for daily operations: multi-role CRMs, clean REST contracts, JWT/RBAC auth boundaries, real-time WebSockets, and fast responsive UIs.",
    outcomes: [
      "Clean JWT authentication & role-based authorization from day one",
      "Indexed MongoDB / PostgreSQL schemas shaped around real queries",
      "Fast, maintainable interfaces with predictable API error contracts",
    ],
    stackTags: ["Node.js", "Express", "Python", "React", "MongoDB"],
    workflowTitle: "PIPELINE // AUTH → RBAC GUARD → PIPELINE COMMIT",
    workflowSubtitle: "Zura CRM deal-stage transition & real-time sync trace",
    summaryMetric: { label: "API ROUNDTRIP", value: "164ms · 200 OK" },
    nodes: [
      {
        id: "auth",
        step: "01",
        label: "JWT Verify",
        service: "Auth Middleware",
        latencyMs: 19,
        logLine: "AUTH_OK token=valid · actor=ops_lead · workspace=lagos_sme",
        spec: "Verifies signed JWT claims, checks revocation state, and scopes requests to the active workspace.",
        payload: {
          actor: "ops_lead",
          role: "MANAGER",
          session_valid: true,
          ttl_sec: 3410,
        },
      },
      {
        id: "rbac",
        step: "02",
        label: "RBAC Guard",
        service: "Policy Layer",
        latencyMs: 12,
        logLine: "POLICY_ALLOW action=deal.advance · scope=workspace_owned",
        spec: "Enforces role-level write permissions before any mutation reaches the database layer.",
        payload: {
          resource: "deal:ZR-218",
          permission: "pipeline:write",
          allowed: true,
        },
      },
      {
        id: "commit",
        step: "03",
        label: "DB Transaction",
        service: "MongoDB / Mongoose",
        latencyMs: 86,
        logLine: "WRITE_COMMIT stage=New->Subscribed · activity_logged=true",
        spec: "Updates deal stage alongside an immutable timestamped activity note for full accountability.",
        payload: {
          prev_stage: "New",
          next_stage: "Subscribed",
          audit_written: true,
        },
      },
      {
        id: "broadcast",
        step: "04",
        label: "Client Sync",
        service: "Socket.IO / Cache",
        latencyMs: 47,
        logLine: "EMIT workspace:deals_updated · connected_clients=6 · OK",
        spec: "Broadcasts state invalidation across active team sessions with zero stale views.",
        payload: {
          transport: "websocket",
          clients_synced: 6,
          status: "CONSISTENT",
        },
      },
    ],
  },
  {
    id: "trading-systems",
    code: "03 // TRADING SYSTEMS & OTC",
    title: "Trading Systems",
    description:
      "Software shaped by live spreads, settlement latency, and counterparty risk. I build on-chain verification tools, real-time feed consumers, and risk-aware desk automation.",
    outcomes: [
      "Live on-chain API integration & timestamped USD/USDT valuation",
      "Zero-ambiguity UX: exact decimals, confirmations & audit trails",
      "Real-time price & settlement alerting wired into operator channels",
    ],
    stackTags: ["Blockchain API", "WebSockets", "Python", "Redis", "JavaScript"],
    workflowTitle: "PIPELINE // ON-CHAIN LOOKUP → LIVE FX → PROOF",
    workflowSubtitle: "Live BTC settlement verification & counterparty proof trace",
    summaryMetric: { label: "PROOF LATENCY", value: "428ms · 6 CONFS" },
    nodes: [
      {
        id: "onchain",
        step: "01",
        label: "On-Chain Fetch",
        service: "Blockchain API",
        latencyMs: 184,
        logLine: "CHAIN_SYNC tx=8f3c...a91d · amount=0.42500000 BTC · confs=6",
        spec: "Queries live Bitcoin endpoints and parses confirmation depth and exact satoshi outputs.",
        payload: {
          network: "BTC_MAINNET",
          amount_btc: 0.425,
          confirmations: 6,
          finalized: true,
        },
      },
      {
        id: "pricing",
        step: "02",
        label: "Spot & Historical FX",
        service: "Rate Engine",
        latencyMs: 92,
        logLine: "RATE_LOCK pair=BTC/USDT · feed=live_exchange_sync · spread_bps=35",
        spec: "Calculates exact execution notional value against live BTC/USDT exchange rates using safe decimal math.",
        payload: {
          pair: "BTC/USDT",
          feed: "live_exchange_sync",
          spread_bps: 35,
          decimal_safe: true,
        },
      },
      {
        id: "risk",
        step: "03",
        label: "Risk Check",
        service: "Desk Rules",
        latencyMs: 31,
        logLine: "RISK_PASS counterparty_limit=OK · double_spend=false",
        spec: "Verifies confirmation floor and counterparty exposure limits prior to settlement release.",
        payload: {
          min_confs_met: true,
          exposure_band: "GREEN",
          release_approved: true,
        },
      },
      {
        id: "receipt",
        step: "04",
        label: "Proof Render",
        service: "html-to-image / Audit",
        latencyMs: 121,
        logLine: "ARTIFACT_READY format=PNG · audit_hash=sha256:4b9e... · SETTLED",
        spec: "Exports a clean, device-framed settlement proof artifact ready for documentation or client dispatch.",
        payload: {
          receipt_exported: true,
          format: "device-framed-png",
          status: "SETTLED",
        },
      },
    ],
  },
];

/**
 * Projects & Case Studies.
 * Each project is linkable directly via its hash: e.g. https://cosmasonyekwelu.com/#zura-crm
 * To publish one of the open AI/automation slots (04 or 05), edit the object below,
 * set status: "LIVE", remove isPlaceholder: true, and add your liveUrl.
 */
export const PROJECTS = [
  {
    slug: "zura-crm",
    index: "01",
    title: "Zura CRM",
    shortTitle: "Zura CRM",
    domain: "SME Business Ops",
    status: "LIVE",
    isPlaceholder: false,
    year: "2025",
    role: "Full-Stack Architecture & Backend Engineering",
    tagline: "Role-gated MERN CRM engineered for lean SME sales pipelines.",
    summary:
      "Full-stack customer relationship manager for SMEs with JWT authentication, role-based access control, deterministic pipeline stages, contact activity notes, and a Postman-verified REST API.",
    primaryStack: ["React", "Node.js", "Express", "MongoDB", "JWT Auth"],
    fullStack: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Mongoose",
      "JWT Auth",
      "REST APIs",
      "Postman",
      "Vercel",
    ],
    liveUrl: "https://zuracrmfront-phz7.vercel.app/",
    repoUrl: "",
    visualVariant: "crm",
    caseStudy: {
      problem:
        "Small and growing teams outgrow spreadsheets and WhatsApp threads well before enterprise CRMs make sense. Follow-ups slip through cracks, owners lose visibility into account history, and unrestricted shared sheets risk accidental permission leaks.",
      whatIBuilt: [
        "Built a structured MERN backend with MVC controllers, Mongoose schemas, and stateless JWT authentication middleware.",
        "Implemented Role-Based Access Control (RBAC) separating workspace administration from day-to-day sales operations.",
        "Created deterministic pipeline stages (New → Subscribed → Former) linked to timestamped notes and contact histories.",
        "Delivered lightweight conversion analytics and a responsive React client backed by a Postman-tested REST API.",
      ],
      architectureNotes: [
        "Indexed MongoDB lead, customer, and activity collections around status and owner lookups for fast pipeline filtering.",
        "Standardized validation and error envelopes so UI forms surface exact field states rather than generic server failures.",
        "Separated token verification and role authorization into composable Express middleware.",
      ],
      outcome:
        "Shipped a fast, zero-bloat operational CRM that SME teams can adopt in minutes—proving end-to-end ownership from data modeling and RBAC security to deployed UI.",
      highlights: [
        { label: "Architecture", value: "MERN · MVC REST API" },
        { label: "Security", value: "JWT + Role-Based Guards" },
        { label: "Pipeline", value: "New → Subscribed → Former" },
        { label: "QA", value: "Postman-Verified Suite" },
      ],
    },
  },
  {
    slug: "btc-transaction-generator",
    index: "02",
    title: "BTC Transaction Screenshot Generator",
    shortTitle: "BTC Tx Generator",
    domain: "On-Chain Utility",
    status: "LIVE",
    isPlaceholder: false,
    year: "2025",
    role: "Creator & Frontend / On-Chain Integration",
    tagline: "Live on-chain Bitcoin lookup & verifiable device-framed receipt exporter.",
    summary:
      "React + Vite utility pulling live on-chain data for any BTC address, computing historical USD values, and rendering downloadable device-framed PNGs client-side with html-to-image.",
    primaryStack: ["React", "Vite", "Axios", "html-to-image", "Blockchain API"],
    fullStack: [
      "React",
      "Vite",
      "JavaScript",
      "Axios",
      "html-to-image",
      "Blockchain.com API",
      "REST APIs",
      "Vercel",
    ],
    liveUrl: "https://bitcoin-transaction-screenshot-gene.vercel.app/",
    repoUrl: "",
    visualVariant: "btc",
    caseStudy: {
      problem:
        "In OTC workflows, product mockups, and crypto education, raw block-explorer tables are noisy and awkward to share on mobile. Teams needed a quick way to query live on-chain Bitcoin transactions, compute historical USD context, and export crisp device-framed visuals.",
      whatIBuilt: [
        "Wired live Blockchain.com on-chain address lookup via Axios to retrieve confirmed and pending BTC transaction histories.",
        "Computed historical USD transfer values aligned to transaction timestamps and BTC outputs.",
        "Built clean mobile device frames exported client-side into downloadable PNGs using html-to-image with zero backend rendering cost.",
        "Handled invalid address states, network errors, and fast static delivery via Vite + Vercel.",
      ],
      architectureNotes: [
        "100% client-side DOM-to-PNG rasterization eliminates headless browser hosting costs while keeping exports sub-second.",
        "Normalized nested UTXO input/output payloads from Blockchain.com into clean, human-readable transfer records.",
      ],
      outcome:
        "Turned an everyday OTC and documentation friction point into a fast, zero-server web utility grounded directly in real on-chain verification workflows.",
      highlights: [
        { label: "Data Feed", value: "Live Blockchain.com API" },
        { label: "Export", value: "Client-Side html-to-image" },
        { label: "Valuation", value: "Historical USD Math" },
        { label: "Runtime", value: "React + Vite (Zero Server)" },
      ],
    },
  },
  {
    slug: "twitterplus",
    index: "03",
    title: "TwitterPlus",
    shortTitle: "TwitterPlus",
    domain: "Real-Time Social Engine",
    status: "LIVE",
    isPlaceholder: false,
    year: "2025",
    role: "Full-Stack & Real-Time Systems Engineer",
    tagline: "Full MERN X/Twitter clone with Socket.IO live DMs, notifications & feeds.",
    summary:
      "End-to-end social platform built on MERN + Socket.IO featuring JWT auth, tweets, likes, retweets, follow graphs, hashtag search, media uploads, dark mode, and live WebSocket messaging.",
    primaryStack: ["React", "Node.js", "MongoDB", "Socket.IO", "JWT Auth"],
    fullStack: [
      "React",
      "Vite",
      "Node.js",
      "Express",
      "MongoDB",
      "Mongoose",
      "Socket.IO",
      "WebSockets",
      "JWT Auth",
      "Vercel",
    ],
    liveUrl: "https://twitterplusfront.vercel.app/",
    repoUrl: "",
    visualVariant: "social",
    caseStudy: {
      problem:
        "Real-time social platforms stress-test nearly every full-stack engineering primitive simultaneously: follow graphs inside document stores, authenticated WebSocket rooms, live notification fan-out, media uploads, and mobile-first state updates.",
      whatIBuilt: [
        "Built a complete MERN backend supporting JWT auth, posts, likes, retweets, follow/unfollow mutations, profiles, and hashtag/keyword search.",
        "Added a Socket.IO WebSocket layer alongside Express for real-time direct messages and instant notification pushes without polling.",
        "Designed a responsive mobile-first React + Vite UI with media uploads and dark mode.",
      ],
      architectureNotes: [
        "Bound authenticated user IDs to dedicated Socket.IO rooms so private DMs and alerts route cleanly only to authorized recipients.",
        "Combined durable REST writes with real-time WebSocket broadcasts to keep multi-tab feeds synchronized.",
      ],
      outcome:
        "Validated end-to-end execution across real-time bi-directional messaging, non-trivial social data models, and responsive frontend state.",
      highlights: [
        { label: "Real-Time", value: "Socket.IO Auth Rooms" },
        { label: "Features", value: "Feed, DMs, Hashtags, Media" },
        { label: "Persistence", value: "MongoDB + Mongoose" },
        { label: "UX", value: "Mobile-First + Dark Mode" },
      ],
    },
  },
  {
    slug: "ai-lead-ops-agent",
    index: "04",
    title: "Autonomous Lead & CRM Ops Agent",
    shortTitle: "AI Lead Ops Agent",
    domain: "AI Automation · Open Slot",
    status: "SLOT_READY",
    isPlaceholder: true,
    year: "2026–27",
    role: "AI Automation Architect (Upcoming Slot)",
    tagline:
      "Reserved portfolio slot for an n8n + Claude/OpenAI lead triage & CRM synchronization workflow.",
    summary:
      "Intentionally reserved slot for an upcoming shipped AI agent / n8n automation build. Swap the single object in data.js to publish without editing any HTML or CSS.",
    primaryStack: ["n8n", "Claude API", "OpenAI API", "FastAPI", "PostgreSQL"],
    fullStack: [
      "n8n Workflow Automation",
      "Claude AI (Anthropic)",
      "OpenAI API",
      "AI Agents",
      "Python",
      "FastAPI",
      "PostgreSQL",
    ],
    liveUrl: "",
    repoUrl: "",
    visualVariant: "ai-agent",
    caseStudy: {
      problem:
        "[OPEN SLOT — Replace in data.js when ready] Inbound SME leads arrive across email, web forms, and messaging apps with unstructured context—forcing manual triage and slow CRM entry.",
      whatIBuilt: [
        "Slot prepared for webhook-triggered n8n orchestration piping inbound events into schema-constrained Claude/OpenAI classification.",
        "Slot prepared for deterministic tool-calling guardrails, confidence gates, and automated CRM record creation + draft replies.",
      ],
      architectureNotes: [
        "Edit the `ai-lead-ops-agent` object inside `data.js`, set `status: 'LIVE'` and `isPlaceholder: false`, and paste your live demo or Loom walkthrough URL.",
      ],
      outcome:
        "Pre-wired across the Order-Book Ledger, Stack Matrix, Command Palette, and `#ai-lead-ops-agent` hash route so publishing takes under two minutes.",
      highlights: [
        { label: "Slot Status", value: "Open · Ready in data.js" },
        { label: "Target Stack", value: "n8n · Claude · FastAPI" },
        { label: "Category", value: "AI Automation & Agents" },
        { label: "Hash Route", value: "#ai-lead-ops-agent" },
      ],
    },
  },
  {
    slug: "otc-desk-alert-agent",
    index: "05",
    title: "OTC Desk Quote & Risk Automation",
    shortTitle: "OTC Quote Agent",
    domain: "Trading + AI · Open Slot",
    status: "SLOT_READY",
    isPlaceholder: true,
    year: "2026–27",
    role: "Systems & Trading Automation (Upcoming Slot)",
    tagline:
      "Reserved portfolio slot for an OTC spread monitor, settlement tracker, and AI-assisted desk bot.",
    summary:
      "Intentionally reserved slot for a trading + AI automation project combining live market feeds, spread rules, and automated counterparty notifications.",
    primaryStack: ["Python", "FastAPI", "WebSockets", "Redis", "AI Agents"],
    fullStack: [
      "Python",
      "FastAPI",
      "WebSockets",
      "Redis",
      "PostgreSQL",
      "AI Agents",
      "n8n Workflow Automation",
    ],
    liveUrl: "",
    repoUrl: "",
    visualVariant: "otc-automation",
    caseStudy: {
      problem:
        "[OPEN SLOT — Replace in data.js when ready] Active OTC desks track live spot prices, FX spreads, counterparty caps, and on-chain confirmations across disconnected apps.",
      whatIBuilt: [
        "Slot prepared for WebSocket price ingestion, Redis spread-threshold alerts, and structured settlement verification summaries.",
      ],
      architectureNotes: [
        "Update the `otc-desk-alert-agent` object in `data.js` with your real architecture notes and live/demo link.",
      ],
      outcome:
        "Ready to promote to a live case study directly from `data.js` with zero layout edits.",
      highlights: [
        { label: "Slot Status", value: "Open · Ready in data.js" },
        { label: "Target Stack", value: "Python · WebSockets · Redis" },
        { label: "Category", value: "Trading Systems × AI" },
        { label: "Hash Route", value: "#otc-desk-alert-agent" },
      ],
    },
  },
];

export const STACK_GROUPS = [
  {
    id: "Backend",
    code: "01 // BACKEND",
    tagline: "APIs, real-time sockets, auth boundaries & service architecture",
  },
  {
    id: "AI & Automation",
    code: "02 // AI & AUTOMATION",
    tagline: "Tool-calling agents, n8n pipelines & deterministic LLM ops",
  },
  {
    id: "Frontend",
    code: "03 // FRONTEND",
    tagline: "Fast, tactile interfaces with disciplined state & zero layout jank",
  },
  {
    id: "Databases",
    code: "04 // DATABASES",
    tagline: "Relational, document, cache & vector persistence layers",
  },
  {
    id: "Tools",
    code: "05 // TOOLS & INFRA",
    tagline: "Containers, CI/CD, API contract verification & production shipping",
  },
];

export const STACK_ITEMS = [
  // Backend
  { id: "nodejs", name: "Node.js", group: "Backend", tier: "core", usage: "Primary JavaScript runtime for production REST APIs and real-time socket servers.", projectSlugs: ["zura-crm", "twitterplus"] },
  { id: "express", name: "Express", group: "Backend", tier: "core", usage: "Middleware-driven REST APIs with JWT verification and RBAC enforcement.", projectSlugs: ["zura-crm", "twitterplus"] },
  { id: "python", name: "Python", group: "Backend", tier: "core", usage: "Backend services, data scripts, trading utilities, and AI agent runtimes.", projectSlugs: ["ai-lead-ops-agent", "otc-desk-alert-agent"] },
  { id: "fastapi", name: "FastAPI", group: "Backend", tier: "core", usage: "Typed async Python APIs for LLM services, webhooks, and market feeds.", projectSlugs: ["ai-lead-ops-agent", "otc-desk-alert-agent"] },
  { id: "django", name: "Django & DRF", group: "Backend", tier: "production", usage: "Structured relational backends, admin ops, and business REST APIs.", projectSlugs: ["zura-crm"] },
  { id: "websockets", name: "WebSockets / Socket.IO", group: "Backend", tier: "core", usage: "Bi-directional live notifications, DMs, and real-time market tick delivery.", projectSlugs: ["twitterplus", "otc-desk-alert-agent"] },
  { id: "rest-mvc", name: "REST & MVC Architecture", group: "Backend", tier: "core", usage: "Clean controller/service layering, predictable error contracts, and auth flows.", projectSlugs: ["zura-crm", "btc-transaction-generator", "twitterplus"] },

  // AI & Automation
  { id: "claude", name: "Claude AI (Anthropic)", group: "AI & Automation", tier: "core", usage: "Structured reasoning, tool-use agents, and high-precision document/lead extraction.", projectSlugs: ["ai-lead-ops-agent"] },
  { id: "openai", name: "OpenAI API", group: "AI & Automation", tier: "core", usage: "JSON-mode pipelines, embeddings, classification, and production LLM workflows.", projectSlugs: ["ai-lead-ops-agent"] },
  { id: "n8n", name: "n8n Workflow Automation", group: "AI & Automation", tier: "core", usage: "Event-driven multi-step automation stitching webhooks, CRMs, APIs, and LLMs.", projectSlugs: ["ai-lead-ops-agent", "otc-desk-alert-agent"] },
  { id: "ai-agents", name: "AI Agents & Tool Calling", group: "AI & Automation", tier: "core", usage: "Bounded autonomous loops with validation gates and human-in-the-loop fallbacks.", projectSlugs: ["ai-lead-ops-agent", "otc-desk-alert-agent"] },
  { id: "prompt-eng", name: "Prompt Engineering & Evals", group: "AI & Automation", tier: "production", usage: "Deterministic system specs, schema enforcement, and low-hallucination prompts.", projectSlugs: ["ai-lead-ops-agent"] },

  // Frontend
  { id: "html-css-js", name: "HTML5 · CSS3 · Modern JS", group: "Frontend", tier: "core", usage: "Framework-free web standards, fluid layouts, View Transitions, and high-speed UX.", projectSlugs: ["btc-transaction-generator"] },
  { id: "react", name: "React", group: "Frontend", tier: "core", usage: "Component architecture for operational dashboards, tools, and real-time feeds.", projectSlugs: ["zura-crm", "btc-transaction-generator", "twitterplus"] },
  { id: "nextjs", name: "Next.js & TypeScript", group: "Frontend", tier: "core", usage: "Type-safe full-stack web apps and structured API/UI contracts.", projectSlugs: ["zura-crm", "ai-lead-ops-agent"] },
  { id: "tailwind", name: "Tailwind CSS", group: "Frontend", tier: "production", usage: "Rapid responsive UI composition for product interfaces.", projectSlugs: ["zura-crm"] },
  { id: "vite", name: "Vite", group: "Frontend", tier: "production", usage: "Fast client-side builds for focused single-purpose tools and SPAs.", projectSlugs: ["btc-transaction-generator", "twitterplus"] },
  { id: "state", name: "TanStack Query & Zustand", group: "Frontend", tier: "production", usage: "Server-cache synchronization and predictable lightweight client state.", projectSlugs: ["zura-crm", "twitterplus"] },

  // Databases
  { id: "postgresql", name: "PostgreSQL", group: "Databases", tier: "core", usage: "Primary relational store for transactional integrity, reporting, and audit trails.", projectSlugs: ["ai-lead-ops-agent", "otc-desk-alert-agent"] },
  { id: "mongodb", name: "MongoDB & Mongoose", group: "Databases", tier: "core", usage: "Flexible document modeling for CRM records, activity logs, and social graphs.", projectSlugs: ["zura-crm", "twitterplus"] },
  { id: "redis", name: "Redis", group: "Databases", tier: "production", usage: "Rate limiting, pub/sub messaging, low-latency market state, and job queues.", projectSlugs: ["otc-desk-alert-agent"] },
  { id: "supabase-prisma", name: "Supabase & Prisma", group: "Databases", tier: "production", usage: "Type-safe Postgres migrations, auth integration, and rapid SaaS shipping.", projectSlugs: ["ai-lead-ops-agent"] },
  { id: "vectors", name: "Pinecone & ChromaDB", group: "Databases", tier: "specialized", usage: "Semantic retrieval and memory stores for RAG and agent knowledge bases.", projectSlugs: ["ai-lead-ops-agent"] },
  { id: "sql-other", name: "MySQL & SQLite", group: "Databases", tier: "specialized", usage: "Relational integrations and lightweight local/edge persistence.", projectSlugs: [] },

  // Tools
  { id: "git-ci", name: "Git & GitHub Actions", group: "Tools", tier: "core", usage: "Clean branch workflows, scheduled automations, and automated deployments.", projectSlugs: ["zura-crm", "btc-transaction-generator", "twitterplus"] },
  { id: "docker", name: "Docker", group: "Tools", tier: "production", usage: "Reproducible containers for APIs, n8n runners, and background workers.", projectSlugs: ["ai-lead-ops-agent", "otc-desk-alert-agent"] },
  { id: "cloud", name: "Vercel · Render · AWS · GH Pages", group: "Tools", tier: "core", usage: "Static edge delivery paired with managed backend and cloud compute.", projectSlugs: ["zura-crm", "btc-transaction-generator", "twitterplus"] },
  { id: "api-qa", name: "Postman & Swagger / OpenAPI", group: "Tools", tier: "core", usage: "API contract testing, auth verification, and clear endpoint specs.", projectSlugs: ["zura-crm", "twitterplus"] },
];

export const NEWSLETTER = {
  name: "Substack Dispatch",
  tagline:
    "Field notes on software engineering, agentic AI, and building durable developer careers.",
  substackUrl: "https://cosmasonyekwelu.substack.com",
  feedJsonPath: "./posts.json",
  topics: ["Software Engineering", "Agentic AI", "Developer Careers"],
};

export const FALLBACK_POSTS = [
  {
    id: "fallback-1",
    title: "Why Most AI Automations Break in Production (And How Schema Gates Fix Them)",
    excerpt:
      "Moving past prompt demos: treating LLM calls like untrusted external APIs with strict validation, idempotency, and operator escalation.",
    date: "Substack Dispatch",
    tag: "Agentic AI",
    url: "https://cosmasonyekwelu.substack.com",
  },
  {
    id: "fallback-2",
    title: "What Years on an OTC Crypto Desk Taught Me About Backend Engineering",
    excerpt:
      "Liquidity, counterparty risk, and settlement latency change how you design APIs, error states, and internal business software.",
    date: "Substack Dispatch",
    tag: "Software Engineering",
    url: "https://cosmasonyekwelu.substack.com",
  },
  {
    id: "fallback-3",
    title: "Returning to Software Engineering in the AI Era Without Faking a Linear Resume",
    excerpt:
      "Practical notes on rebuilding engineering depth in public, shipping real tools over clones, and compounding domain edge.",
    date: "Substack Dispatch",
    tag: "Developer Careers",
    url: "https://cosmasonyekwelu.substack.com",
  },
];

/**
 * Update this object daily during "100 Days of Building with AI".
 * Flip any slot's status to "shipped" or "building", set its title and optional url,
 * and increment completedDays.
 */
export const CHALLENGE = {
  name: "100 Days of Building with AI",
  sprintName: "Opening Sprint: 30 Products in 30 Days",
  launchIso: "2027-01-01T00:00:00+01:00", // January 1, 2027 · 00:00 Lagos WAT
  launchDisplay: "January 1, 2027",
  totalDays: 100,
  completedDays: 0,
  sprintTarget: 30,
  manifesto:
    "Shipping small, sharp, real-world software every day in public—starting with 30 focused AI products in 30 consecutive days. Documented daily on X and Substack.",
  followUrl: "https://x.com/CosmasOnyekwelu",
  sprintSlots: Array.from({ length: 30 }, (_, idx) => {
    const day = idx + 1;
    return {
      day,
      status: "scheduled", // "scheduled" | "building" | "shipped"
      title: `Product #${String(day).padStart(2, "0")} — Queued for Jan ${day}, 2027`,
      url: "",
    };
  }),
};
