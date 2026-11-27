import { NextResponse } from "next/server";
import { mediumUrl } from "../../../lib/site";

/*
  Auto-updating Medium RSS feed endpoint for https://medium.com/@bagasady
  Revalidates every 30 minutes via ISR so newly published Medium research
  articles appear automatically on 0xbagas.web.id.
*/

function stripCdata(str = "") {
  return str.replace(/^<!\[CDATA\[([\s\S]*?)\]\]>$/, "$1").trim();
}

function decodeHtml(str = "") {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/g, "'")
    .replace(/\s*—\s*/g, " | ")
    .trim();
}

export async function GET() {
  try {
    const res = await fetch("https://medium.com/feed/@bagasady", {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; RSSReader/1.0; +https://www.0xbagas.web.id)",
        Accept: "application/rss+xml, application/xml, text/xml",
      },
      next: { revalidate: 1800 },
    });

    if (!res.ok) {
      return NextResponse.json({ ok: false, profileUrl: mediumUrl, articles: [] });
    }

    const xml = await res.text();
    const itemRegex = /<item>([\s\S]*?)<\/item>/g;
    const articles = [];
    let match;

    while ((match = itemRegex.exec(xml)) !== null && articles.length < 4) {
      const block = match[1];
      const rawTitle = block.match(/<title>([\s\S]*?)<\/title>/)?.[1] || "";
      const title = decodeHtml(stripCdata(rawTitle));
      if (!title) continue;

      const rawLink = block.match(/<link>([\s\S]*?)<\/link>/)?.[1]?.trim() || mediumUrl;
      const url = rawLink.split("?")[0];
      const pubDate = block.match(/<pubDate>([\s\S]*?)<\/pubDate>/)?.[1]?.trim() || "";

      const catRegex = /<category>([\s\S]*?)<\/category>/g;
      const categories = [];
      let cm;
      while ((cm = catRegex.exec(block)) !== null && categories.length < 3) {
        categories.push(decodeHtml(stripCdata(cm[1])));
      }

      const contentEncoded =
        block.match(/<content:encoded>([\s\S]*?)<\/content:encoded>/)?.[1] || "";
      const plainWords = stripCdata(contentEncoded)
        .replace(/<[^>]+>/g, " ")
        .trim()
        .split(/\s+/).length;
      const readMin = Math.max(2, Math.round(plainWords / 200));

      articles.push({
        title,
        url,
        published: pubDate,
        categories,
        readMin,
      });
    }

    return NextResponse.json(
      {
        ok: true,
        profileUrl: mediumUrl,
        articles,
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=1800, stale-while-revalidate=7200",
        },
      }
    );
  } catch {
    return NextResponse.json({ ok: false, profileUrl: mediumUrl, articles: [] });
  }
}
