export interface SimulationNode {
  id: string;
  step: string;
  label: string;
  service: string;
  latencyMs: number;
  logLine: string;
  spec: string;
  payload: Record<string, string | number | boolean>;
}

export interface CapabilityLane {
  id: "product-engineering" | "ai-automation" | "trading-systems";
  code: string;
  title: string;
  shortTitle: string;
  headline: string;
  description: string;
  outcomes: string[];
  stackTags: string[];
  workflowTitle: string;
  workflowSubtitle: string;
  summaryMetric: { label: string; value: string };
  nodes: SimulationNode[];
}

export const capabilityLanes: CapabilityLane[] = [
  {
    id: "ai-automation",
    code: "01 // AI AUTOMATION & AGENTS",
    title: "AI Automation & Agents",
    shortTitle: "AI & Agents",
    headline: "Workflows that execute, not chatbots that stall.",
    description:
      "I design bounded, schema-validated AI agents and n8n pipelines that connect inbound events to real business actions—triaging leads, enriching records, drafting context-aware replies, and routing exceptions cleanly.",
    outcomes: [
      "Deterministic JSON outputs with Zod/schema validation",
      "n8n + FastAPI webhook orchestration with retry & dead-letter handling",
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
        spec: "Validates HMAC webhook signature, strips spam/honeypot payloads, and normalizes contact metadata.",
        payload: {
          event: "lead.created",
          company: "Kora Logistics NG",
          intent_raw: "Need automated WhatsApp + CRM pipeline",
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
        spec: "Runs structured extraction with strict output schema so downstream automations never parse brittle prose.",
        payload: {
          tier: "PRIORITY_A",
          lane: "AI_AUTOMATION",
          confidence: 0.94,
          requires_human_review: false,
        },
      },
      {
        id: "sync",
        step: "03",
        label: "CRM Upsert",
        service: "Zura API / DB",
        latencyMs: 118,
        logLine: "DB_UPSERT deal_id=ZR-4092 · stage=QUALIFIED · owner=cosmas",
        spec: "Idempotently creates or updates the CRM contact and attaches the structured AI summary to the activity timeline.",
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
        logLine: "DISPATCHED draft_reply=queued · operator_ping=sent · status=SETTLED",
        spec: "Queues a personalized response draft and sends a one-tap approval alert to the operator.",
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
    shortTitle: "Product Eng",
    headline: "Backend-leaning web software built for daily operations.",
    description:
      "From multi-role CRMs to real-time WebSocket platforms, I focus on resilient schemas, clean REST contracts, strict auth boundaries, and responsive interfaces that hold up once real customers arrive.",
    outcomes: [
      "Clean auth, JWT & RBAC policy boundaries from day one",
      "Indexed MongoDB / PostgreSQL schemas designed around real queries",
      "Type-safe Next.js & React UIs with zero unnecessary bloat",
    ],
    stackTags: ["Next.js", "TypeScript", "Node.js", "Express", "MongoDB"],
    workflowTitle: "PIPELINE // AUTH → RBAC GUARD → PIPELINE MUTATION",
    workflowSubtitle: "Zura CRM deal-stage update & live audit commit trace",
    summaryMetric: { label: "API ROUNDTRIP", value: "164ms · 200 OK" },
    nodes: [
      {
        id: "auth",
        step: "01",
        label: "JWT Verify",
        service: "Auth Middleware",
        latencyMs: 19,
        logLine: "AUTH_OK token=valid · actor=ops_lead · workspace=lagos_sme",
        spec: "Verifies signed JWT claims, checks token revocation state, and hydrates workspace scope.",
        payload: {
          actor: "ops_lead",
          role: "MANAGER",
          mfa_session: true,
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
        spec: "Enforces role-level mutation rules before any write touches persistence.",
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
        spec: "Persists stage change alongside an immutable timestamped activity note for full accountability.",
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
        service: "Socket / UI Cache",
        latencyMs: 47,
        logLine: "EMIT workspace:deals_updated · connected_clients=6 · status=OK",
        spec: "Pushes instant state invalidation across active team sessions with zero stale rows.",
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
    shortTitle: "Trading Systems",
    headline: "Software shaped by real spread, liquidity, and settlement risk.",
    description:
      "Active OTC crypto trading keeps my engineering practical. I build on-chain verification utilities, live feed consumers, and settlement tooling where accuracy, clarity, and speed aren't optional.",
    outcomes: [
      "Live on-chain API integration & historical USD valuation logic",
      "Risk-first UX: explicit confirmations, exact decimals, zero ambiguity",
      "Real-time price & execution alerts wired into operator workflows",
    ],
    stackTags: ["Blockchain API", "WebSockets", "Python", "Redis", "React"],
    workflowTitle: "PIPELINE // ON-CHAIN LOOKUP → FX VALUATION → PROOF",
    workflowSubtitle: "Live BTC settlement check & counterparty proof trace",
    summaryMetric: { label: "PROOF LATENCY", value: "428ms · 6 CONFS" },
    nodes: [
      {
        id: "onchain",
        step: "01",
        label: "On-Chain Fetch",
        service: "Blockchain API",
        latencyMs: 184,
        logLine: "CHAIN_SYNC tx=8f3c...a91d · amount=0.42500000 BTC · confs=6",
        spec: "Queries live Bitcoin UTXO endpoints and extracts verified confirmation depth and output amounts.",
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
        logLine: "RATE_LOCK pair=BTC/USDT · feed=live_spot · spread_bps=35",
        spec: "Computes exact execution notional value against live BTC/USDT spot feeds using safe decimal math.",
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
        spec: "Validates settlement threshold, confirmation floor, and counterparty exposure rules before release.",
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
        spec: "Renders a clean, human-readable settlement proof artifact ready for documentation or counterparty dispatch.",
        payload: {
          receipt_exported: true,
          format: "device-framed-png",
          status: "SETTLED",
        },
      },
    ],
  },
];
