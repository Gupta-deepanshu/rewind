import type { MetadataRoute } from "next";

/** AI training/answer crawlers: blocked everywhere (they add server load, not visitors). */
const AI_CRAWLERS = [
  "GPTBot",
  "ChatGPT-User",
  "CCBot",
  "ClaudeBot",
  "anthropic-ai",
  "Google-Extended",
  "PerplexityBot",
  "Bytespider",
  "Amazonbot",
];

/**
 * Search engines may crawl the shop floor (home, aisles, decades, box sets, new arrivals), but not:
 * - /api/ and /search/ (search and the AI clerk run on every request),
 * - /films/<slug> and /people/<slug>: any TMDB film or person is built on its first visit and
 *   stored (a Vercel ISR write), and they link to each other, so a crawler could walk millions,
 * - any URL with a query string (aisle sorting and paging render per request).
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: AI_CRAWLERS, disallow: "/" },
      { userAgent: "*", allow: "/", disallow: ["/api/", "/search/", "/films/", "/people/", "/*?"] },
    ],
  };
}
