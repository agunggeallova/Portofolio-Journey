import { NextResponse } from "next/server";
import { site } from "../../lib/site";

const ITEMS = [
  {
    title: "PLUBIT Crypto Exchange — Product & Exchange Operations",
    link: `${site.url}/work/plubit`,
    description:
      "End-to-end white-label crypto exchange setup, UI/UX, pre-release QA, Broker Panel rollout, and Market Maker operations.",
    pubDate: "2026-11-27T00:00:00.000Z",
  },
  {
    title: "Dungeon of Miners (DOM) — Web, Staking, Mini App & Primal Dragon Arena",
    link: `${site.url}/work/dom`,
    description:
      "Built the Landing Page Website, Staking Website, Frontend Telegram Mini App, and 32-bit arcade Game Mini App 'Primal Dragon Arena' on BNB Smart Chain.",
    pubDate: "2026-12-05T00:00:00.000Z",
  },
  {
    title: "PAIO Community & Partnerships — Web3 Ecosystem Growth",
    link: `${site.url}/work/paio`,
    description:
      "Building an active Web3 community around ecosystem exploration, partnership outreach, and joint campaigns.",
    pubDate: "2026-11-20T00:00:00.000Z",
  },
  {
    title: "0xLab — EVM Contract Scanner & Crypto Market Terminal",
    link: `${site.url}/lab/scanner`,
    description:
      "Interactive Next.js Web3 tools combining GoPlus security intelligence, DexScreener pool liquidity, and live crypto market charts.",
    pubDate: "2026-12-01T00:00:00.000Z",
  },
  {
    title: "Resume & Media Kit — Bagas Ady Santoso (0xbagas)",
    link: `${site.url}/cv`,
    description:
      "Executive summary, Web3 track record since 2017-2018, capabilities, and verified channels.",
    pubDate: "2026-12-01T00:00:00.000Z",
  },
];

const escapeXml = (str) =>
  String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

export async function GET() {
  const updated = new Date("2026-12-01T00:00:00.000Z").toUTCString();
  const itemsXml = ITEMS.map(
    (item) => `    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${escapeXml(item.link)}</link>
      <guid isPermaLink="true">${escapeXml(item.link)}</guid>
      <description>${escapeXml(item.description)}</description>
      <pubDate>${new Date(item.pubDate).toUTCString()}</pubDate>
    </item>`
  ).join("\n");

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(site.name)} (${escapeXml(site.shortName)})</title>
    <link>${site.url}</link>
    <description>Portfolio, case studies, CV, and 0xLab Web3 experiments by Bagas Ady Santoso.</description>
    <language>id</language>
    <lastBuildDate>${updated}</lastBuildDate>
    <atom:link href="${site.url}/feed.xml" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>`;

  return new NextResponse(rss, {
    status: 200,
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
