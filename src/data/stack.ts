export type StackGroupId =
  | "Frontend"
  | "Backend"
  | "AI & Automation"
  | "Databases"
  | "Tools";

export interface StackItem {
  id: string;
  name: string;
  group: StackGroupId;
  usage: string;
  tier: "core" | "production" | "specialized";
  projectSlugs: string[];
}

export const stackGroups: {
  id: StackGroupId;
  code: string;
  tagline: string;
}[] = [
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
    code: "05 // INFRA & TOOLS",
    tagline: "Containers, CI/CD, API verification & production deployment",
  },
];

export const stackItems: StackItem[] = [
  // Backend
  {
    id: "nodejs",
    name: "Node.js",
    group: "Backend",
    usage: "Primary JS runtime for production REST APIs and real-time socket servers.",
    tier: "core",
    projectSlugs: ["zura-crm", "twitterplus"],
  },
  {
    id: "express",
    name: "Express",
    group: "Backend",
    usage: "Middleware-driven REST APIs with JWT guards and RBAC enforcement.",
    tier: "core",
    projectSlugs: ["zura-crm", "twitterplus"],
  },
  {
    id: "python",
    name: "Python",
    group: "Backend",
    usage: "Backend services, data scripts, trading utilities, and AI agent runtimes.",
    tier: "core",
    projectSlugs: ["ai-lead-ops-agent", "otc-desk-alert-agent"],
  },
  {
    id: "fastapi",
    name: "FastAPI",
    group: "Backend",
    usage: "Typed async Python APIs for LLM services, webhooks, and market feeds.",
    tier: "core",
    projectSlugs: ["ai-lead-ops-agent", "otc-desk-alert-agent"],
  },
  {
    id: "django",
    name: "Django & DRF",
    group: "Backend",
    usage: "Batteries-included relational backends, admin ops, and structured REST APIs.",
    tier: "production",
    projectSlugs: ["zura-crm"],
  },
  {
    id: "websockets",
    name: "WebSockets / Socket.IO",
    group: "Backend",
    usage: "Bi-directional live notifications, DMs, and real-time market tick delivery.",
    tier: "core",
    projectSlugs: ["twitterplus", "otc-desk-alert-agent"],
  },
  {
    id: "rest-apis",
    name: "REST & MVC Architecture",
    group: "Backend",
    usage: "Clean controller/service layering, predictable error contracts, and auth flows.",
    tier: "core",
    projectSlugs: ["zura-crm", "btc-transaction-screenshot-generator", "twitterplus"],
  },

  // AI & Automation
  {
    id: "claude",
    name: "Claude AI (Anthropic)",
    group: "AI & Automation",
    usage: "Structured reasoning, tool-use agents, and high-precision document/lead extraction.",
    tier: "core",
    projectSlugs: ["ai-lead-ops-agent"],
  },
  {
    id: "openai",
    name: "OpenAI API",
    group: "AI & Automation",
    usage: "JSON-mode pipelines, embeddings, classification, and production LLM workflows.",
    tier: "core",
    projectSlugs: ["ai-lead-ops-agent"],
  },
  {
    id: "n8n",
    name: "n8n Workflow Automation",
    group: "AI & Automation",
    usage: "Event-driven multi-step automation stitching webhooks, CRMs, APIs, and LLMs.",
    tier: "core",
    projectSlugs: ["ai-lead-ops-agent", "otc-desk-alert-agent"],
  },
  {
    id: "ai-agents",
    name: "AI Agents & Tool Calling",
    group: "AI & Automation",
    usage: "Bounded autonomous loops with validation gates and human-in-the-loop fallbacks.",
    tier: "core",
    projectSlugs: ["ai-lead-ops-agent", "otc-desk-alert-agent"],
  },
  {
    id: "prompt-engineering",
    name: "Prompt Engineering & Evals",
    group: "AI & Automation",
    usage: "Deterministic system specs, schema enforcement, and low-hallucination prompts.",
    tier: "production",
    projectSlugs: ["ai-lead-ops-agent"],
  },

  // Frontend
  {
    id: "nextjs",
    name: "Next.js (App Router)",
    group: "Frontend",
    usage: "Server-first React architecture, ISR feeds, SEO metadata, and edge-ready builds.",
    tier: "core",
    projectSlugs: ["zura-crm"],
  },
  {
    id: "typescript",
    name: "TypeScript",
    group: "Frontend",
    usage: "End-to-end static contracts across APIs, UI state, and workflow schemas.",
    tier: "core",
    projectSlugs: ["zura-crm", "ai-lead-ops-agent"],
  },
  {
    id: "react",
    name: "React",
    group: "Frontend",
    usage: "Component architecture for operational dashboards, tools, and real-time feeds.",
    tier: "core",
    projectSlugs: ["zura-crm", "btc-transaction-screenshot-generator", "twitterplus"],
  },
  {
    id: "tailwindcss",
    name: "Tailwind CSS",
    group: "Frontend",
    usage: "Design-token-driven styling with custom utility architecture and responsive polish.",
    tier: "core",
    projectSlugs: ["zura-crm", "btc-transaction-screenshot-generator"],
  },
  {
    id: "vite",
    name: "Vite",
    group: "Frontend",
    usage: "Fast client-side builds for focused single-purpose tools and SPA frontends.",
    tier: "production",
    projectSlugs: ["btc-transaction-screenshot-generator", "twitterplus"],
  },
  {
    id: "tanstack-zustand",
    name: "TanStack Query & Zustand",
    group: "Frontend",
    usage: "Server-cache synchronization and predictable lightweight client state.",
    tier: "production",
    projectSlugs: ["zura-crm", "twitterplus"],
  },

  // Databases
  {
    id: "postgresql",
    name: "PostgreSQL",
    group: "Databases",
    usage: "Primary relational store for transactional integrity, reporting, and audit trails.",
    tier: "core",
    projectSlugs: ["ai-lead-ops-agent", "otc-desk-alert-agent"],
  },
  {
    id: "mongodb",
    name: "MongoDB & Mongoose",
    group: "Databases",
    usage: "Flexible document modeling for CRM records, activity feeds, and social graphs.",
    tier: "core",
    projectSlugs: ["zura-crm", "twitterplus"],
  },
  {
    id: "redis",
    name: "Redis",
    group: "Databases",
    usage: "Rate limiting, pub/sub messaging, low-latency market state, and job queues.",
    tier: "production",
    projectSlugs: ["otc-desk-alert-agent"],
  },
  {
    id: "supabase-prisma",
    name: "Supabase & Prisma",
    group: "Databases",
    usage: "Type-safe Postgres migrations, auth integration, and rapid SaaS shipping.",
    tier: "production",
    projectSlugs: ["ai-lead-ops-agent"],
  },
  {
    id: "vector-dbs",
    name: "Pinecone & ChromaDB",
    group: "Databases",
    usage: "Semantic retrieval and memory stores for RAG and agent knowledge bases.",
    tier: "specialized",
    projectSlugs: ["ai-lead-ops-agent"],
  },
  {
    id: "mysql-sqlite",
    name: "MySQL & SQLite",
    group: "Databases",
    usage: "Relational legacy integrations and local/edge prototyping databases.",
    tier: "specialized",
    projectSlugs: [],
  },

  // Tools
  {
    id: "git-actions",
    name: "Git & GitHub Actions",
    group: "Tools",
    usage: "Clean branch workflows, automated checks, and continuous deployment pipelines.",
    tier: "core",
    projectSlugs: ["zura-crm", "btc-transaction-screenshot-generator", "twitterplus"],
  },
  {
    id: "docker",
    name: "Docker",
    group: "Tools",
    usage: "Reproducible containers for API services, n8n runners, and background workers.",
    tier: "production",
    projectSlugs: ["ai-lead-ops-agent", "otc-desk-alert-agent"],
  },
  {
    id: "vercel-render-aws",
    name: "Vercel · Render · AWS",
    group: "Tools",
    usage: "Production frontend edge delivery paired with managed backend & cloud infra.",
    tier: "core",
    projectSlugs: ["zura-crm", "btc-transaction-screenshot-generator", "twitterplus"],
  },
  {
    id: "postman-swagger",
    name: "Postman & OpenAPI",
    group: "Tools",
    usage: "Contract testing, auth flow validation, and clean endpoint documentation.",
    tier: "core",
    projectSlugs: ["zura-crm", "twitterplus"],
  },
];
