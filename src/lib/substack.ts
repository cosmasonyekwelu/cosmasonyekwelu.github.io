import { fallbackPosts, newsletterConfig, type WritingPost } from "@/data/posts";

function decodeEntities(input: string): string {
  return input
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex: string) => {
      const code = Number.parseInt(hex, 16);
      return Number.isFinite(code) ? String.fromCodePoint(code) : "";
    })
    .replace(/&#(\d+);/g, (_, dec: string) => {
      const code = Number.parseInt(dec, 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : "";
    })
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&rsquo;/g, "\u2019")
    .replace(/&lsquo;/g, "\u2018")
    .replace(/&rdquo;/g, "\u201D")
    .replace(/&ldquo;/g, "\u201C")
    .replace(/&mdash;/g, "\u2014")
    .replace(/&ndash;/g, "\u2013")
    .replace(/&hellip;/g, "\u2026")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function extractTag(block: string, tag: string): string {
  const regex = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, "i");
  const match = block.match(regex);
  return match ? decodeEntities(match[1]) : "";
}

function formatPubDate(rawDate: string): string {
  const parsed = new Date(rawDate);
  if (Number.isNaN(parsed.getTime())) return "Recent";
  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function inferTag(title: string, excerpt: string): string {
  const text = `${title} ${excerpt}`.toLowerCase();
  if (/(agent|llm|ai|automation|n8n|claude|openai|prompt)/.test(text)) {
    return "Agentic AI";
  }
  if (/(career|interview|hire|resume|developer|learning|journey)/.test(text)) {
    return "Developer Careers";
  }
  return "Software Engineering";
}

export async function getSubstackPosts(limit = 3): Promise<{
  posts: WritingPost[];
  isLive: boolean;
}> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 3000);

  try {
    const response = await fetch(newsletterConfig.rssUrl, {
      signal: controller.signal,
      next: { revalidate: 3600 },
      headers: {
        Accept: "application/rss+xml, application/xml, text/xml",
      },
    });

    if (!response.ok) {
      return { posts: fallbackPosts.slice(0, limit), isLive: false };
    }

    const xml = await response.text();
    const itemMatches = xml.match(/<item>[\s\S]*?<\/item>/gi);

    if (!itemMatches || itemMatches.length === 0) {
      return { posts: fallbackPosts.slice(0, limit), isLive: false };
    }

    const parsedPosts: WritingPost[] = itemMatches
      .slice(0, limit)
      .map((itemXml, index) => {
        const title = extractTag(itemXml, "title");
        const link = extractTag(itemXml, "link") || newsletterConfig.substackUrl;
        const rawDescription = extractTag(itemXml, "description");
        const pubDate = extractTag(itemXml, "pubDate");
        const excerpt =
          rawDescription.length > 165
            ? `${rawDescription.slice(0, 162).trim()}...`
            : rawDescription || "Read the full essay on Substack.";

        return {
          id: `rss-${index}-${link}`,
          title: title || "Substack Dispatch",
          excerpt,
          date: formatPubDate(pubDate),
          tag: inferTag(title, excerpt),
          url: link,
          source: "live-rss" as const,
        };
      })
      .filter((post) => Boolean(post.title));

    if (parsedPosts.length === 0) {
      return { posts: fallbackPosts.slice(0, limit), isLive: false };
    }

    return { posts: parsedPosts, isLive: true };
  } catch {
    return { posts: fallbackPosts.slice(0, limit), isLive: false };
  } finally {
    clearTimeout(timeout);
  }
}
