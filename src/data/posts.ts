export interface WritingPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  tag: string;
  url: string;
  source: "live-rss" | "featured-preview";
}

export const newsletterConfig = {
  name: "Cosmas Onyekwelu — Substack Dispatch",
  tagline: "Field notes on software engineering, agentic AI, and building resilient developer careers.",
  substackUrl: "https://cosmasonyekwelu.substack.com",
  rssUrl: "https://cosmasonyekwelu.substack.com/feed",
  topics: ["Software Engineering", "Agentic AI", "Developer Careers"],
};

/**
 * Automatically replaced whenever live posts are returned from Substack's RSS feed.
 * If the feed has no published items yet or is temporarily unreachable, these clearly marked
 * dispatch previews keep the Writing section useful and honest with zero broken states.
 */
export const fallbackPosts: WritingPost[] = [
  {
    id: "preview-agentic-ops",
    title: "Why Most AI Automations Break in Production (And How Schema Gates Fix Them)",
    excerpt:
      "Moving past prompt demos: treating LLM calls like untrusted external APIs with strict validation, idempotency keys, and operator escalation paths.",
    date: "Upcoming Dispatch",
    tag: "Agentic AI",
    url: "https://cosmasonyekwelu.substack.com",
    source: "featured-preview",
  },
  {
    id: "preview-otc-product-thinking",
    title: "What Years on an OTC Crypto Desk Taught Me About Backend Engineering",
    excerpt:
      "Liquidity, counterparty risk, and settlement latency change how you design APIs, error states, and internal business software.",
    date: "Upcoming Dispatch",
    tag: "Software Engineering",
    url: "https://cosmasonyekwelu.substack.com",
    source: "featured-preview",
  },
  {
    id: "preview-non-linear-dev-career",
    title: "Returning to Software Engineering in the AI Era Without Faking a Linear Resume",
    excerpt:
      "Practical lessons on rebuilding engineering depth in public, shipping real tools over clones, and compounding domain edge.",
    date: "Upcoming Dispatch",
    tag: "Developer Careers",
    url: "https://cosmasonyekwelu.substack.com",
    source: "featured-preview",
  },
];
