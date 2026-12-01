import { site } from "../lib/site";

const AI_ANSWER_ENGINES = [
  "GPTBot",
  "ClaudeBot",
  "PerplexityBot",
  "OAI-SearchBot",
  "Google-Extended",
  "DeepSeekBot",
  "Applebot-Extended",
];

const BLOCKED_SCRAPERS = ["CCBot", "ByteSpider"];

export default function robots() {
  return {
    rules: [
      ...AI_ANSWER_ENGINES.map((agent) => ({
        userAgent: agent,
        allow: "/",
        disallow: "/api/",
      })),
      ...BLOCKED_SCRAPERS.map((agent) => ({
        userAgent: agent,
        disallow: "/",
      })),
      {
        userAgent: "*",
        allow: "/",
        disallow: "/api/",
      },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
