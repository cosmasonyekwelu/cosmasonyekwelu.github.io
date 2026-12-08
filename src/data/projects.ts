export type ProjectStatus = "LIVE" | "SLOT_READY";
export type ProjectVisualVariant =
  | "crm"
  | "btc"
  | "social"
  | "ai-agent"
  | "otc-automation";

export interface ProjectCaseStudy {
  problem: string;
  whatIBuilt: string[];
  architectureNotes: string[];
  outcome: string;
  highlights: { label: string; value: string }[];
}

export interface Project {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  domain: string;
  category: "Product Engineering" | "Trading Systems" | "AI Automation";
  status: ProjectStatus;
  isPlaceholder?: boolean;
  year: string;
  role: string;
  tagline: string;
  summary: string;
  primaryStack: string[];
  fullStack: string[];
  liveUrl?: string;
  repoUrl?: string;
  visualVariant: ProjectVisualVariant;
  caseStudy: ProjectCaseStudy;
}

/**
 * To add a new project or fill one of the open AI/automation slots:
 * 1. Edit or append an entry in `projects` below.
 * 2. Set `status: "LIVE"`, remove `isPlaceholder: true`, and add your `liveUrl`.
 * 3. Next.js will automatically generate `/work/<slug>`, update the Order-Book ledger,
 *    wire up the Stack Matrix cross-links, and include the page in `sitemap.xml`.
 */
export const projects: Project[] = [
  {
    slug: "zura-crm",
    index: "01",
    title: "Zura CRM",
    shortTitle: "Zura CRM",
    domain: "SME Business Ops",
    category: "Product Engineering",
    status: "LIVE",
    year: "2025",
    role: "Full-Stack Architecture & Backend Engineering",
    tagline: "Role-gated MERN CRM built for lean SME sales pipelines.",
    summary:
      "Full-stack customer relationship manager with JWT authentication, role-based access control, lead-to-customer pipeline stages, activity logs, and a Postman-verified REST API.",
    primaryStack: ["React", "Node.js", "Express", "MongoDB", "JWT"],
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
    visualVariant: "crm",
    caseStudy: {
      problem:
        "Small and mid-sized teams routinely outgrow spreadsheets and WhatsApp threads long before enterprise CRMs make financial sense. Leads slip through follow-up cracks, owners have no visibility into who touched an account last, and unrestricted sheets create accidental permission leaks.",
      whatIBuilt: [
        "Designed a clean MERN backend structured around strict MVC controllers, Mongoose schemas, and stateless JWT authentication middleware.",
        "Implemented Role-Based Access Control (RBAC) separating workspace administration from day-to-day sales operations.",
        "Built deterministic pipeline stage transitions (New → Subscribed → Former) paired with timestamped activity notes and contact histories.",
        "Added lightweight conversion analytics and a responsive React frontend connected to a fully Postman-tested REST API.",
      ],
      architectureNotes: [
        "Normalized lead, customer, and activity collections in MongoDB with indexed status/owner lookups for instant stage filtering.",
        "Centralized API validation and error envelopes so frontend forms receive deterministic field-level states rather than silent 500s.",
        "Separated auth token verification and role authorization into composable Express middleware layers.",
      ],
      outcome:
        "Delivered a fast, zero-bloat operational CRM that SME teams can onboard onto in minutes—proving end-to-end ownership from schema design and RBAC security through deployed frontend UX.",
      highlights: [
        { label: "Architecture", value: "MERN · MVC REST API" },
        { label: "Access Control", value: "JWT + Role-Based Guards" },
        { label: "Pipeline", value: "New → Subscribed → Former" },
        { label: "Verification", value: "Postman-Tested Endpoints" },
      ],
    },
  },
  {
    slug: "btc-transaction-screenshot-generator",
    index: "02",
    title: "BTC Transaction Screenshot Generator",
    shortTitle: "BTC Tx Generator",
    domain: "On-Chain Utility",
    category: "Trading Systems",
    status: "LIVE",
    year: "2025",
    role: "Creator & Frontend/Data Integration Engineer",
    tagline: "Live on-chain Bitcoin lookup & verifiable device-framed receipt exporter.",
    summary:
      "React + Vite utility that pulls live on-chain Bitcoin transaction data for any BTC address, resolves historical USD valuation, and exports crisp device-framed PNGs via html-to-image.",
    primaryStack: ["React", "Vite", "Axios", "html-to-image", "Blockchain API"],
    fullStack: [
      "React",
      "Vite",
      "JavaScript",
      "Axios",
      "html-to-image",
      "REST APIs",
      "Vercel",
    ],
    liveUrl: "https://bitcoin-transaction-screenshot-gene.vercel.app/",
    visualVariant: "btc",
    caseStudy: {
      problem:
        "In OTC operations, product documentation, and crypto education, sharing raw block-explorer tables is clunky and hard to read on mobile. Teams needed a quick way to pull real on-chain Bitcoin transfers, translate satoshi outputs into historical USD context, and render clean device-framed visuals.",
      whatIBuilt: [
        "Integrated live Blockchain.com on-chain address lookup via Axios to fetch confirmed and unconfirmed Bitcoin transaction histories dynamically.",
        "Engineered client-side historical USD value calculation mapped against transaction timestamps and BTC amounts.",
        "Built customizable, pixel-crisp mobile device frames rendered directly in the DOM and exported client-side to downloadable PNGs using html-to-image.",
        "Optimized request states, invalid address handling, and zero-backend static deployment on Vite + Vercel.",
      ],
      architectureNotes: [
        "100% client-side image rasterization eliminates headless-browser server costs while keeping export latency sub-second.",
        "Clean data normalization layer transforms nested Blockchain.com UTXO inputs/outputs into human-readable transfer records.",
        "Responsive preview canvas ensures consistent export aspect ratios regardless of the user's screen width.",
      ],
      outcome:
        "Turned an everyday OTC/crypto workflow annoyance into a lightweight, zero-server web utility with instant live data fidelity—reflecting direct familiarity with on-chain verification workflows.",
      highlights: [
        { label: "Data Source", value: "Live Blockchain.com API" },
        { label: "Export Engine", value: "Client-Side html-to-image" },
        { label: "Valuation", value: "Historical USD Computation" },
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
    category: "Product Engineering",
    status: "LIVE",
    year: "2025",
    role: "Full-Stack & Real-Time Systems Engineer",
    tagline: "Full MERN social network with live Socket.IO notifications, DMs & feeds.",
    summary:
      "End-to-end X/Twitter platform featuring JWT auth, posts, likes, retweets, follow graphs, hashtag search, media uploads, dark mode, and bi-directional WebSocket updates via Socket.IO.",
    primaryStack: ["React", "Node.js", "MongoDB", "Socket.IO", "JWT"],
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
    visualVariant: "social",
    caseStudy: {
      problem:
        "Social applications look simple on the surface, yet stress-test almost every backend engineering primitive at once: relational follow graphs inside document stores, live presence, real-time messaging fan-out, media handling, and optimistic UI updates.",
      whatIBuilt: [
        "Architected a full MERN backend with JWT session security, user profiles, follow/unfollow graph mutations, likes, retweets, and hashtag/keyword search.",
        "Layered a Socket.IO WebSocket server alongside Express to push real-time direct messages and instant notification events without polling.",
        "Built a mobile-first React + Vite client with media upload flows, live feed updates, and theme-aware dark mode.",
        "Structured REST endpoints and socket rooms cleanly so authenticated users only receive authorized private message events.",
      ],
      architectureNotes: [
        "Mapped active authenticated user IDs to dedicated Socket.IO rooms for low-latency DM delivery and notification fan-out.",
        "Combined REST mutations for durable persistence with WebSocket event broadcasts for responsive cross-client synchronization.",
        "Designed lean projection queries on timeline endpoints to keep payload sizes compact on mobile connections.",
      ],
      outcome:
        "Demonstrated full-stack depth across real-time bi-directional protocols, complex social data models, and responsive frontend state management in a single deployed system.",
      highlights: [
        { label: "Real-Time Layer", value: "Socket.IO WebSocket Rooms" },
        { label: "Core Features", value: "Feed, DMs, Hashtags, Media" },
        { label: "Auth & Persistence", value: "JWT + MongoDB / Mongoose" },
        { label: "Client UX", value: "Mobile-First + Dark Mode" },
      ],
    },
  },
  {
    slug: "ai-lead-ops-agent",
    index: "04",
    title: "Autonomous Lead & CRM Ops Agent",
    shortTitle: "AI Lead Ops Agent",
    domain: "AI Automation · Open Slot",
    category: "AI Automation",
    status: "SLOT_READY",
    isPlaceholder: true,
    year: "2026–27",
    role: "AI Automation Architect (Upcoming Slot)",
    tagline:
      "Reserved case-study slot for an n8n + Claude/OpenAI multi-step lead qualification & CRM sync workflow.",
    summary:
      "Clearly marked portfolio slot reserved for Cosmas's next published AI agent / n8n workflow build. Swap the data object in src/data/projects.ts to publish without touching any UI component.",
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
    visualVariant: "ai-agent",
    caseStudy: {
      problem:
        "[SLOT READY — Replace with your shipped AI automation case study] Inbound business inquiries arrive across email, forms, and WhatsApp with unstructured context—forcing operators to manually triage intent, enrich company details, and copy notes into their CRM.",
      whatIBuilt: [
        "Slot prepared for webhook-triggered n8n orchestration routing inbound leads into a structured LLM classification & extraction node.",
        "Slot prepared for deterministic tool-calling guardrails (JSON schema validation, confidence thresholds, human-in-the-loop escalation).",
        "Slot prepared for automated CRM record creation, draft response generation, and Slack/Telegram operator alerts.",
      ],
      architectureNotes: [
        "Update this entry in `src/data/projects.ts` with your real architecture notes, latency numbers, and live demo or walkthrough link.",
        "Set `status: 'LIVE'` and remove `isPlaceholder: true` when ready to promote this slot.",
      ],
      outcome:
        "Slot armed and wired into the Order-Book Ledger, Stack Matrix, and Case Study routes—ready for immediate publishing during your upcoming AI builds.",
      highlights: [
        { label: "Slot Status", value: "Open · Ready for Content" },
        { label: "Target Stack", value: "n8n · Claude · FastAPI" },
        { label: "Config File", value: "src/data/projects.ts" },
        { label: "Category", value: "AI Automation & Agents" },
      ],
    },
  },
  {
    slug: "otc-desk-alert-agent",
    index: "05",
    title: "OTC Desk Quote & Risk Automation",
    shortTitle: "OTC Quote Agent",
    domain: "Trading + AI · Open Slot",
    category: "Trading Systems",
    status: "SLOT_READY",
    isPlaceholder: true,
    year: "2026–27",
    role: "Systems & Trading Automation Engineer (Upcoming Slot)",
    tagline:
      "Reserved case-study slot for an OTC spread monitoring, on-chain alert, and AI-assisted desk workflow.",
    summary:
      "Clearly marked portfolio slot reserved for a trading + AI automation build combining real market spreads, settlement tracking, and automated counterparty notifications.",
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
    visualVariant: "otc-automation",
    caseStudy: {
      problem:
        "[SLOT READY — Replace with your shipped trading/AI automation project] OTC desks juggle live spot feeds, FX conversion bands, counterparty limits, and settlement confirmations across fragmented tools.",
      whatIBuilt: [
        "Slot prepared for real-time price feed ingestion and spread-threshold alerting via WebSockets and Redis.",
        "Slot prepared for automated quote formatting, settlement proof verification, and audit-logged desk summaries.",
      ],
      architectureNotes: [
        "Edit the `otc-desk-alert-agent` object in `src/data/projects.ts` to drop in your real system specs, screenshots, and repository/live link.",
      ],
      outcome:
        "Slot pre-configured across the portfolio so your next trading-automation release goes live in under two minutes.",
      highlights: [
        { label: "Slot Status", value: "Open · Ready for Content" },
        { label: "Target Stack", value: "Python · WebSockets · Redis" },
        { label: "Config File", value: "src/data/projects.ts" },
        { label: "Category", value: "Trading Systems × AI" },
      ],
    },
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
