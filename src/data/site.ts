export interface SocialLink {
  name: string;
  handle: string;
  url: string;
  tier: "primary" | "social";
  note: string;
}

export interface CareerPhase {
  id: string;
  phase: string;
  title: string;
  tag: string;
  summary: string;
  takeaway: string;
}

export const siteConfig = {
  name: "Cosmas Onyekwelu",
  shortName: "Cosmas",
  monogram: "CO",
  handle: "@CosmasOnyekwelu",
  role: "Full-Stack Engineer · AI Automation Specialist · OTC Trader",
  headline: "Practical software for business, agents, and live markets.",
  subheadline:
    "Lagos-based backend-leaning full-stack developer, AI automation builder, and active OTC crypto trader. I engineer CRMs, autonomous workflows, and market tooling grounded in real execution, risk, and liquidity.",
  email: "onyecosmas@gmail.com",
  location: "Lagos, Nigeria",
  timezone: "Africa/Lagos",
  timezoneLabel: "WAT · UTC+1",
  canonicalUrl: "https://cosmasonyekwelu.com",
  copyrightYear: 2026,
  /**
   * Drop your latest CV PDF into `/public/Cosmas-Onyekwelu-Resume.pdf`
   * and set this string to `"/Cosmas-Onyekwelu-Resume.pdf"`.
   * While `null`, the Command Palette offers a one-click Resume Request shortcut.
   */
  resumeUrl: null as string | null,
  availability: {
    open: true,
    code: "DESK: OPEN",
    summary: "Accepting backend/full-stack roles, AI automation builds & select advisory",
  },
  proofBar: [
    { label: "BASE", value: "Lagos, NG (UTC+1)" },
    { label: "EDGE", value: "Backend × Agents × OTC" },
    { label: "LIVE BUILDS", value: "3 Shipped · 2 AI Slots Open" },
    { label: "NEXT SPRINT", value: "30 AI Products · Jan 1, 2027" },
  ],
  tickerItems: [
    "BACKEND ARCHITECTURE",
    "AI AGENTS & N8N",
    "OTC CRYPTO DESK",
    "NEXT.JS + TYPESCRIPT",
    "PYTHON + FASTAPI",
    "NODE.JS + WEBSOCKETS",
    "CLAUDE & OPENAI API",
    "POSTGRESQL + MONGODB",
    "RISK & LIQUIDITY THINKING",
    "100 DAYS OF BUILDING WITH AI",
  ],
  socialLinks: [
    {
      name: "GitHub",
      handle: "cosmasonyekwelu",
      url: "https://github.com/cosmasonyekwelu",
      tier: "primary",
      note: "Source code & shipped builds",
    },
    {
      name: "LinkedIn",
      handle: "in/cosmasonyekwelu",
      url: "https://www.linkedin.com/in/cosmasonyekwelu",
      tier: "primary",
      note: "Career profile & direct messages",
    },
    {
      name: "X",
      handle: "@CosmasOnyekwelu",
      url: "https://x.com/CosmasOnyekwelu",
      tier: "primary",
      note: "Build logs, AI notes & market takes",
    },
    {
      name: "Substack",
      handle: "cosmasonyekwelu.substack.com",
      url: "https://cosmasonyekwelu.substack.com",
      tier: "primary",
      note: "Long-form essays on engineering & AI",
    },
    {
      name: "Medium",
      handle: "@cosmasonyekwelu",
      url: "https://medium.com/@cosmasonyekwelu",
      tier: "primary",
      note: "Technical walkthroughs & guides",
    },
    {
      name: "Instagram",
      handle: "@cosmasonyekwelu",
      url: "https://www.instagram.com/cosmasonyekwelu",
      tier: "social",
      note: "Visual updates",
    },
    {
      name: "TikTok",
      handle: "@cosmasonyekwelu",
      url: "https://www.tiktok.com/@cosmasonyekwelu",
      tier: "social",
      note: "Short-form demos & build clips",
    },
    {
      name: "Facebook",
      handle: "cosmasonyekwelu",
      url: "https://www.facebook.com/cosmasonyekwelu",
      tier: "social",
      note: "Community updates",
    },
  ] satisfies SocialLink[],
  aboutIntro:
    "My path isn't a straight ten-year corporate ladder—and that's exactly why my product instincts look different from a typical developer's.",
  aboutPhases: [
    {
      id: "phase-01",
      phase: "PHASE 01",
      title: "First Principles in Web Development",
      tag: "FOUNDATION",
      summary:
        "I started out building for the web—learning how interfaces communicate with servers, how databases hold state under pressure, and why simple architectures outlast clever ones.",
      takeaway: "Learned to ship working software before chasing frameworks.",
    },
    {
      id: "phase-02",
      phase: "PHASE 02",
      title: "Years on the OTC Crypto Trading Desk",
      tag: "MARKETS & EXECUTION",
      summary:
        "I spent several dedicated years operating as an active OTC crypto trader—quoting live spreads, managing counterparty risk, verifying on-chain settlements, and moving liquidity when timing actually mattered.",
      takeaway:
        "Trading trained my product judgment: latency costs money, ambiguity breaks trust, and operational tooling has to hold up on bad days.",
    },
    {
      id: "phase-03",
      phase: "PHASE 03",
      title: "Return to Software × Agentic AI",
      tag: "CURRENT CHAPTER",
      summary:
        "As modern LLMs, tool-calling agents, and workflow engines matured, I returned full-force to software engineering—now focused on backend-heavy web apps, n8n/LLM automation pipelines, and practical business systems.",
      takeaway:
        "Next up: documenting 100 Days of Building with AI, starting with 30 shipped products in 30 days on January 1, 2027.",
    },
  ] satisfies CareerPhase[],
} as const;
