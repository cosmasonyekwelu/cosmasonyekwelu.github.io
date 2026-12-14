/**
 * Central content & configuration file for cosmasonyekwelu.com
 * Edit this file to update projects, stack, workflows, challenge progress,
 * social links, resume link, or the contact form endpoint — no HTML/CSS edits needed.
 *
 * NOTE ON PLACEHOLDERS:
 * Search this file for "[FILL" to find every field waiting for your real details.
 * Any value containing "[FILL" renders on the page as a subtle "Details coming soon" state.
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
    { label: "SHIPPED", value: "8 Live Systems · AI, OTC & SaaS" },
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
      "Bounded, schema-validated AI agents and n8n pipelines that connect inbound events directly to business actions—triaging leads, automating HR & payroll workflows, and routing exceptions cleanly.",
    outcomes: [
      "Strict JSON schema validation on every LLM step",
      "Self-hosted n8n + API webhook orchestration with retries & guardrails",
      "Human-in-the-loop escalation when confidence drops below threshold",
    ],
    stackTags: ["n8n", "OpenAI RAG", "Claude API", "FastAPI", "PostgreSQL"],
    workflowTitle: "PIPELINE // INBOUND EVENT → RAG / AGENT → OPS DISPATCH",
    workflowSubtitle: "Event-driven AI qualification & automated workflow trace",
    summaryMetric: { label: "AVG EXECUTION", value: "612ms · 0 manual clicks" },
    nodes: [
      {
        id: "trigger",
        step: "01",
        label: "Webhook Trigger",
        service: "n8n / API Gate",
        latencyMs: 38,
        logLine: "RECV POST /hooks/inbound-lead · sig_verified=true · source=web",
        spec: "Validates webhook signature, rejects spam/honeypot traffic, and normalizes inbound metadata.",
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
        service: "OpenAI / Claude Tool",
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
        label: "System Upsert",
        service: "API / Database",
        latencyMs: 118,
        logLine: "DB_UPSERT record_id=ZR-4092 · stage=QUALIFIED · owner=cosmas",
        spec: "Idempotently creates or updates the target record and writes the structured AI summary to the log.",
        payload: {
          record_id: "ZR-4092",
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
 * Filter categories displayed above the Order-Book Project Ledger.
 */
export const PROJECT_FILTERS = [
  "ALL",
  "AI Automation",
  "Team Project",
  "Full-Stack",
  "Marketplace",
  "Trading Systems",
];

/**
 * Projects & Case Studies.
 * Each project is linkable directly via its hash: e.g. https://cosmasonyekwelu.com/#intellihr
 * Fields marked with "[FILL: ...]" display a clean "Details coming soon" state on the page
 * until you replace them with your verified details.
 */
export const PROJECTS = [
  {
    slug: "bambifound",
    index: "01",
    title: "BambiFound",
    shortTitle: "BambiFound",
    domain: "AI · Startup Marketplace",
    categoryTags: ["AI", "AI Automation", "Startup Tools", "Marketplace"],
    featured: true,
    isTeamProject: false,
    status: "LIVE",
    year: "2026",
    // [FILL] Replace with your exact role on BambiFound
    role: "[FILL: role]",
    tagline:
      "An AI-powered co-founder and talent matching ecosystem for tech startups.",
    summary:
      "AI-powered co-founder and talent matching ecosystem helping early-stage tech founders connect with builders and startup opportunities.",
    // [FILL] Replace with your actual BambiFound stack
    primaryStack: ["AI Matching", "[FILL: stack]"],
    fullStack: ["[FILL: stack]"],
    liveUrl: "https://bambifound.netlify.app/",
    repoUrl: "",
    thumbnail: "./assets/projects/bambifound.webp",
    thumbnailAlt:
      "BambiFound — revamped AI co-founder and talent matching landing page showing a founder and backend engineer example match card",
    thumbnailWidth: 1280,
    thumbnailHeight: 800,
    visualVariant: "ai-agent",
    caseStudy: {
      problem:
        "Tech founders struggle to find the right co-founders and domain talent whose skills, goals, and commitment align with an early-stage build.",
      whatIBuilt: [
        "Built an AI-powered co-founder and talent matching ecosystem connecting founders, early-stage startups, and technical/domain builders.",
        // [FILL] Describe your matching approach, profiles, and onboarding flow
        "[FILL: matching approach, profiles, onboarding]",
      ],
      architectureNotes: [
        // [FILL] Document your matching logic, API backend, and data layer
        "[FILL: AI matching architecture, backend services, and database design]",
      ],
      // [FILL] Replace with verified outcome
      outcome: "[FILL: outcome]",
      highlights: [
        { label: "Positioning", value: "Featured · AI & Startup Ecosystem" },
        { label: "My Role", value: "[FILL: role]" },
        { label: "Stack", value: "[FILL: stack]" },
        { label: "Hosting", value: "Live on Netlify" },
      ],
    },
  },
  {
    slug: "intellihr",
    index: "02",
    title: "IntelliHR",
    shortTitle: "IntelliHR",
    domain: "AI Automation · HR Tech",
    categoryTags: ["AI Automation", "HR Tech"],
    featured: false,
    isTeamProject: false,
    status: "LIVE",
    year: "2026",
    // [FILL] Update with your exact role, e.g. "Solo Build · AI Automation & Full-Stack"
    role: "[FILL: e.g. solo build]",
    tagline:
      "AI-powered HR, attendance, and monthly payroll automation driven by an OpenAI RAG agent and self-hosted n8n.",
    summary:
      "Automates HR operations, employee management, attendance logs, and monthly payroll runs using an OpenAI RAG AI agent and self-hosted n8n workflow orchestration.",
    // [FILL] Replace the third entry with your frontend / backend / database stack
    primaryStack: [
      "OpenAI API (RAG)",
      "n8n (self-hosted)",
      "[FILL: frontend/backend/database]",
    ],
    fullStack: [
      "OpenAI API (RAG)",
      "n8n (self-hosted)",
      "[FILL: frontend/backend/database]",
    ],
    liveUrl: "https://intellihr-z83j.vercel.app/",
    repoUrl: "",
    thumbnail: "./assets/projects/intellihr.webp",
    thumbnailAlt:
      "IntelliHR — AI-powered HR and payroll automation landing page showing AI HR Copilot, Payroll Orchestration, and Workforce Control",
    thumbnailWidth: 1280,
    thumbnailHeight: 800,
    visualVariant: "ai-agent",
    caseStudy: {
      problem:
        "HR administration and monthly payroll workflows are repetitive, manual, and error-prone across employee records, attendance tracking, and routine staff policy inquiries.",
      whatIBuilt: [
        "Built automated employee records management, attendance logging, and monthly payroll run workflows.",
        "Integrated an OpenAI RAG AI agent capable of answering HR questions directly from company knowledge.",
        "Orchestrated multi-step HR and payroll workflows through a self-hosted n8n instance.",
      ],
      architectureNotes: [
        "Combines an OpenAI Retrieval-Augmented Generation (RAG) agent with self-hosted n8n workflow orchestration.",
        // [FILL] Add specific backend, vector/database, and n8n webhook notes
        "[FILL: architecture notes — RAG retrieval layer, database schema, and n8n trigger design]",
      ],
      // [FILL] Replace with your verified project outcome
      outcome: "[FILL: outcome — e.g. workflow time saved, accuracy, or adoption]",
      highlights: [
        { label: "Category", value: "AI Automation · HR Tech" },
        { label: "AI Layer", value: "OpenAI API (RAG Agent)" },
        { label: "Orchestration", value: "n8n (Self-Hosted)" },
        { label: "My Role", value: "[FILL: e.g. solo build]" },
      ],
    },
  },
  {
    slug: "otcbook",
    index: "03",
    title: "OTCBook",
    shortTitle: "OTCBook",
    domain: "OTC Trading · FinTech",
    categoryTags: ["Trading Systems", "AI Automation", "Full-Stack", "SaaS"],
    featured: false,
    isTeamProject: false,
    status: "LIVE",
    year: "2026",
    // [FILL] Update with your exact role on OTCBook, e.g. "Solo Build · Founder & Full-Stack"
    role: "[FILL: e.g. solo build]",
    tagline:
      "NGN-first OTC crypto trade journaling, FIFO cost basis & live P&L bookkeeping, invoicing, VAT-ready reports, and AI financial advisory.",
    summary:
      "Bookkeeping and analytics platform built for Nigerian OTC crypto desks—combining NGN-first trade journaling, FIFO cost basis and P&L tracking, branded PDF invoicing, VAT-ready summaries, multi-user workspaces, gamified OTC Points (OP), and an AI Financial Advisory engine.",
    // [FILL] Replace with your verified frontend / backend / database / AI stack
    primaryStack: ["OTC Bookkeeping", "AI Advisory", "[FILL: stack]"],
    fullStack: ["[FILL: frontend/backend/database/AI stack]"],
    liveUrl: "https://ot-cbook.vercel.app/",
    repoUrl: "",
    thumbnail: "./assets/projects/otcbook.webp",
    thumbnailAlt:
      "OTCBook — NGN-first OTC crypto bookkeeping and analytics platform landing page showing portfolio P&L, equity curve, and invoice preview",
    thumbnailWidth: 1280,
    thumbnailHeight: 800,
    visualVariant: "btc",
    caseStudy: {
      problem:
        "Nigerian OTC crypto desks manage high-frequency NGN/crypto trades, FIFO cost basis, counterparty invoicing, and VAT/tax records across scattered spreadsheets—making realised P&L and liquidity oversight slow and error-prone.",
      whatIBuilt: [
        "Built an NGN-first OTC crypto trade journaling and analytics platform covering Buy/Sell trade logging, FIFO cost basis calculation, live P&L tracking, and expense tracking.",
        "Implemented branded PDF invoice generation from logged trades, VAT-ready summaries for Nigerian tax reporting, and multi-user workspaces (Admin, Member, Viewer roles).",
        "Created a public interactive preview of the AI Financial Advisory Engine (OTC Trust Score, liquidity/risk alerts, and advisor prompts) alongside gamified OTC Points (OP), achievement badges, and leaderboards.",
        // [FILL] Add verified authenticated workspace, price adapter, and AI backend details
        "[FILL: authenticated backend workflows, live price adapter implementation, and AI advisory integration details]",
      ],
      architectureNotes: [
        "Vite-bundled SPA hosted on Vercel with PWA manifest support and email-verified authentication routes (/login, /signup).",
        // [FILL] Document your backend API framework, database schema, FIFO engine, and PDF/AI pipeline
        "[FILL: backend API framework, database schema, FIFO engine, and PDF/AI pipeline details]",
      ],
      // [FILL] Replace with verified outcome
      outcome: "[FILL: outcome — e.g. desk usage, trade volume tracked, or engineering milestone]",
      highlights: [
        { label: "Domain", value: "NGN-First OTC Desk Platform" },
        { label: "Core Modules", value: "FIFO P&L · PDF Invoices · VAT" },
        { label: "AI & Engagement", value: "AI Advisory · OTC Points (OP)" },
        { label: "My Role", value: "[FILL: e.g. solo build]" },
      ],
    },
  },
  {
    slug: "worknest",
    index: "04",
    title: "WorkNest",
    shortTitle: "WorkNest",
    domain: "Team Project · SaaS",
    categoryTags: ["Team Project", "Full-Stack", "SaaS"],
    featured: false,
    isTeamProject: true,
    teamContext: "Team project — Tech Studio Academy internship",
    // [FILL] Update with actual team size (e.g. "5 engineers & designers")
    teamSize: "[FILL: team size]",
    status: "LIVE",
    year: "2026",
    role: "My role: Backend Lead + frontend contributions",
    tagline:
      "Workspace and task management platform built as a team project during my internship at Tech Studio Academy.",
    summary:
      "A collaborative workspace and task management platform delivered as a team internship project at Tech Studio Academy, where I served as Backend Lead and also contributed to both backend and frontend implementation.",
    // [FILL] Replace with the verified stack used by your WorkNest team
    primaryStack: ["Team Project", "[FILL: stack]"],
    fullStack: ["[FILL: stack]"],
    liveUrl: "https://worknest-silk.vercel.app/",
    repoUrl: "",
    thumbnail: "./assets/projects/worknest.webp",
    thumbnailAlt: "WorkNest web application hero interface",
    thumbnailWidth: 1280,
    thumbnailHeight: 800,
    visualVariant: "crm",
    caseStudy: {
      problem:
        "Teams need a centralized workspace and task management platform to coordinate work reliably across members, with clean API contracts between backend services and the client application.",
      whatIBuilt: [
        "Built collaboratively as a Tech Studio Academy internship team project (Team size: [FILL: team size]).",
        "My role: Backend Lead + frontend contributions.",
        // [FILL] Detail what you specifically owned on the backend
        "Backend ownership: [FILL: auth, APIs, database design, etc.]",
        // [FILL] Detail what you contributed on the frontend
        "Frontend contributions: [FILL: frontend components, API integration, or UI flows]",
      ],
      architectureNotes: [
        "Delivered collaboratively with cross-functional teammates during the Tech Studio Academy internship.",
        // [FILL] Add backend stack, schema, and collaboration notes
        "[FILL: backend architecture, database schema, and API coordination notes]",
      ],
      // [FILL] Replace with your verified delivery milestone or outcome
      outcome: "[FILL: outcome — internship delivery milestone or lessons learned]",
      highlights: [
        { label: "Build Type", value: "Team Project (Tech Studio Academy)" },
        { label: "My Role", value: "Backend Lead + Frontend" },
        { label: "Team Size", value: "[FILL: team size]" },
        { label: "Stack", value: "[FILL: stack]" },
      ],
    },
  },
  {
    slug: "betahouse",
    index: "05",
    title: "BETAHOUSE",
    shortTitle: "BETAHOUSE",
    domain: "Real Estate · Marketplace",
    categoryTags: ["Full-Stack", "Marketplace"],
    featured: false,
    isTeamProject: false,
    status: "LIVE",
    year: "2025",
    // [FILL] Replace with your verified role on BETAHOUSE
    role: "[FILL: role]",
    tagline:
      "Property browsing and search web app for Nigerian residential listings for sale and rent.",
    summary:
      "Real estate property marketplace allowing visitors to browse Nigerian residential listings for sale and rent, filter by location, property type, and bedroom count, sort by price, and navigate paginated listings.",
    // [FILL] Replace with your verified frontend / backend / database stack
    primaryStack: ["[FILL: stack]"],
    fullStack: ["[FILL: stack]"],
    liveUrl: "https://betahouse-peach.vercel.app/",
    repoUrl: "",
    thumbnail: "./assets/projects/betahouse.webp",
    thumbnailAlt:
      "BETAHOUSE — property search hero with location, property type, and bedroom filters above residential real estate cards",
    thumbnailWidth: 1280,
    thumbnailHeight: 800,
    visualVariant: "crm",
    caseStudy: {
      problem:
        "Home seekers browsing residential sales and rentals across Nigerian cities need a clean interface to narrow listings by location, property type, bedroom count, and price.",
      whatIBuilt: [
        "Public residential property directory displaying For Sale and For Rent listings across Nigerian cities (such as Lagos, Owerri, and Enugu) with Naira pricing, bedroom/bathroom counts, and Featured tags.",
        "Hero search bar with location input, property type input, and bedroom count stepper, alongside price sorting (Default, High to Low, Low to High), pagination, and a Popular Properties carousel.",
        "Live listing feed fetched from a hosted properties API with property media served via Cloudinary, plus Sign In and Sign Up routes.",
        // [FILL] Add backend/auth/persistence features you personally built
        "[FILL: additional features owned — e.g. auth, favorites persistence, or backend endpoints]",
      ],
      architectureNotes: [
        "Live site serves a Vite-bundled frontend hosted on Vercel consuming a remote `/api/properties` endpoint on Render with Cloudinary image delivery.",
        // [FILL] Add verified backend framework, database, and schema details
        "[FILL: backend framework, database, and API implementation details]",
      ],
      // [FILL] Replace with verified outcome
      outcome: "[FILL: outcome]",
      highlights: [
        { label: "Domain", value: "Real Estate Listings & Search" },
        { label: "My Role", value: "[FILL: role]" },
        { label: "Stack", value: "[FILL: stack]" },
        { label: "Live Data", value: "Hosted Properties API + Cloudinary" },
      ],
    },
  },
  {
    slug: "zura-crm",
    index: "06",
    title: "Zura CRM",
    shortTitle: "Zura CRM",
    domain: "SME Business Ops",
    categoryTags: ["Full-Stack", "SaaS"],
    featured: false,
    isTeamProject: false,
    status: "LIVE",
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
    thumbnail: "./assets/projects/zura-crm.webp",
    thumbnailAlt:
      "Zura CRM — full-stack SME customer relationship manager landing page with free trial onboarding form",
    thumbnailWidth: 1280,
    thumbnailHeight: 800,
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
    index: "07",
    title: "BTC Transaction Screenshot Generator",
    shortTitle: "BTC Tx Generator",
    domain: "On-Chain Utility",
    categoryTags: ["Trading Systems", "Full-Stack"],
    featured: false,
    isTeamProject: false,
    status: "LIVE",
    year: "2025",
    role: "Creator & Frontend / On-Chain Integration",
    tagline:
      "Live on-chain Bitcoin lookup & verifiable device-framed receipt exporter.",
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
    thumbnail: "./assets/projects/btc-transaction-generator.webp",
    thumbnailAlt:
      "BTC Transaction Screenshot Generator — dark-mode Bitcoin address lookup tool with live iPhone Sent BTC receipt preview",
    thumbnailWidth: 1280,
    thumbnailHeight: 800,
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
    index: "08",
    title: "TwitterPlus",
    shortTitle: "TwitterPlus",
    domain: "Real-Time Social Engine",
    categoryTags: ["Full-Stack"],
    featured: false,
    isTeamProject: false,
    status: "LIVE",
    year: "2025",
    role: "Full-Stack & Real-Time Systems Engineer",
    tagline:
      "Full MERN X/Twitter clone with Socket.IO live DMs, notifications & feeds.",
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
    thumbnail: "./assets/projects/twitterplus.webp",
    thumbnailAlt:
      "TwitterPlus — dark-mode social platform onboarding screen with sign-up and sign-in actions",
    thumbnailWidth: 1280,
    thumbnailHeight: 800,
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
  { id: "python", name: "Python", group: "Backend", tier: "core", usage: "Backend services, data scripts, trading utilities, and AI agent runtimes.", projectSlugs: [] },
  { id: "fastapi", name: "FastAPI", group: "Backend", tier: "core", usage: "Typed async Python APIs for LLM services, webhooks, and market feeds.", projectSlugs: [] },
  { id: "django", name: "Django & DRF", group: "Backend", tier: "production", usage: "Structured relational backends, admin ops, and business REST APIs.", projectSlugs: [] },
  { id: "websockets", name: "WebSockets / Socket.IO", group: "Backend", tier: "core", usage: "Bi-directional live notifications, DMs, and real-time market tick delivery.", projectSlugs: ["twitterplus"] },
  { id: "rest-mvc", name: "REST & MVC Architecture", group: "Backend", tier: "core", usage: "Clean controller/service layering, predictable error contracts, and auth flows.", projectSlugs: ["zura-crm", "btc-transaction-generator", "twitterplus"] },

  // AI & Automation
  { id: "openai", name: "OpenAI API (RAG)", group: "AI & Automation", tier: "core", usage: "RAG knowledge agents, JSON-mode pipelines, embeddings, and production LLM workflows.", projectSlugs: ["intellihr"] },
  { id: "n8n", name: "n8n Workflow Automation", group: "AI & Automation", tier: "core", usage: "Self-hosted multi-step orchestration stitching webhooks, HR/payroll runs, CRMs, and LLMs.", projectSlugs: ["intellihr"] },
  { id: "claude", name: "Claude AI (Anthropic)", group: "AI & Automation", tier: "core", usage: "Structured reasoning, tool-use agents, and high-precision document/lead extraction.", projectSlugs: [] },
  { id: "ai-agents", name: "AI Agents & Tool Calling", group: "AI & Automation", tier: "core", usage: "Bounded autonomous loops with validation gates and human-in-the-loop fallbacks.", projectSlugs: ["intellihr", "bambifound"] },
  { id: "prompt-eng", name: "Prompt Engineering & Evals", group: "AI & Automation", tier: "production", usage: "Deterministic system specs, schema enforcement, and low-hallucination prompts.", projectSlugs: ["intellihr"] },

  // Frontend
  { id: "html-css-js", name: "HTML5 · CSS3 · Modern JS", group: "Frontend", tier: "core", usage: "Framework-free web standards, fluid layouts, View Transitions, and high-speed UX.", projectSlugs: ["btc-transaction-generator"] },
  { id: "react", name: "React", group: "Frontend", tier: "core", usage: "Component architecture for operational dashboards, tools, and real-time feeds.", projectSlugs: ["zura-crm", "btc-transaction-generator", "twitterplus"] },
  { id: "nextjs", name: "Next.js & TypeScript", group: "Frontend", tier: "core", usage: "Type-safe full-stack web apps and structured API/UI contracts.", projectSlugs: [] },
  { id: "tailwind", name: "Tailwind CSS", group: "Frontend", tier: "production", usage: "Rapid responsive UI composition for product interfaces.", projectSlugs: [] },
  { id: "vite", name: "Vite", group: "Frontend", tier: "production", usage: "Fast client-side builds for focused single-purpose tools and SPAs.", projectSlugs: ["otcbook", "btc-transaction-generator", "twitterplus", "betahouse"] },
  { id: "state", name: "TanStack Query & Zustand", group: "Frontend", tier: "production", usage: "Server-cache synchronization and predictable lightweight client state.", projectSlugs: [] },

  // Databases
  { id: "postgresql", name: "PostgreSQL", group: "Databases", tier: "core", usage: "Primary relational store for transactional integrity, reporting, and audit trails.", projectSlugs: [] },
  { id: "mongodb", name: "MongoDB & Mongoose", group: "Databases", tier: "core", usage: "Flexible document modeling for CRM records, activity logs, and social graphs.", projectSlugs: ["zura-crm", "twitterplus"] },
  { id: "redis", name: "Redis", group: "Databases", tier: "production", usage: "Rate limiting, pub/sub messaging, low-latency market state, and job queues.", projectSlugs: [] },
  { id: "supabase-prisma", name: "Supabase & Prisma", group: "Databases", tier: "production", usage: "Type-safe Postgres migrations, auth integration, and rapid SaaS shipping.", projectSlugs: [] },
  { id: "vectors", name: "Pinecone & ChromaDB", group: "Databases", tier: "specialized", usage: "Semantic retrieval and memory stores for RAG and agent knowledge bases.", projectSlugs: [] },
  { id: "sql-other", name: "MySQL & SQLite", group: "Databases", tier: "specialized", usage: "Relational integrations and lightweight local/edge persistence.", projectSlugs: [] },

  // Tools
  { id: "git-ci", name: "Git & GitHub Actions", group: "Tools", tier: "core", usage: "Clean branch workflows, scheduled automations, and automated deployments.", projectSlugs: ["zura-crm", "btc-transaction-generator", "twitterplus"] },
  { id: "docker", name: "Docker", group: "Tools", tier: "production", usage: "Reproducible containers for APIs, self-hosted n8n runners, and background workers.", projectSlugs: ["intellihr"] },
  { id: "cloud", name: "Vercel · Netlify · Render · GH Pages", group: "Tools", tier: "core", usage: "Static & frontend edge delivery paired with managed backend and cloud compute.", projectSlugs: ["intellihr", "otcbook", "worknest", "bambifound", "betahouse", "zura-crm", "btc-transaction-generator", "twitterplus"] },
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
