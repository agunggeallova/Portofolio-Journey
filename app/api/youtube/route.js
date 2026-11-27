import { NextResponse } from "next/server";
import { youtubeChannelId, youtubeUrl } from "../../../lib/site";

/*
  Auto-updating YouTube feed endpoint for https://www.youtube.com/@BagasAdy
  Uses YouTube's official public Atom XML feed (zero API key required).
  Cached with ISR (revalidates automatically every 15 minutes) so any new
  upload or Short on @BagasAdy appears on the portfolio automatically.
*/

function decodeXml(str = "") {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s*—\s*/g, " | ")
    .trim();
}

export async function GET() {
  try {
    const feedUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${youtubeChannelId}`;
    const res = await fetch(feedUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; 0xBagasPortfolio/2.0)",
        Accept: "application/atom+xml,application/xml,text/xml",
      },
      next: { revalidate: 900 },
    });

    if (!res.ok) {
      return NextResponse.json(
        { ok: false, channelUrl: youtubeUrl, videos: [] },
        { status: 200 }
      );
    }

    const xml = await res.text();
    const channelTitleMatch = xml.match(/<feed[\s\S]*?<title>([\s\S]*?)<\/title>/);
    const channelTitle = channelTitleMatch ? decodeXml(channelTitleMatch[1]) : "Bagas Plays";

    const entryRegex = /<entry>([\s\S]*?)<\/entry>/g;
    const videos = [];
    let match;

    while ((match = entryRegex.exec(xml)) !== null && videos.length < 6) {
      const block = match[1];
      const videoId = block.match(/<yt:videoId>([^<]+)<\/yt:videoId>/)?.[1]?.trim();
      if (!videoId) continue;

      const rawTitle = block.match(/<title>([\s\S]*?)<\/title>/)?.[1] || "";
      const title = decodeXml(rawTitle);
      const href =
        block.match(/<link[^>]+rel="alternate"[^>]+href="([^"]+)"/)?.[1] ||
        `https://www.youtube.com/watch?v=${videoId}`;
      const published = block.match(/<published>([^<]+)<\/published>/)?.[1] || "";
      const description = decodeXml(
        block.match(/<media:description>([\s\S]*?)<\/media:description>/)?.[1] || ""
      );
      const viewsRaw = block.match(/<media:statistics[^>]+views="(\d+)"/)?.[1];
      const views = viewsRaw ? Number(viewsRaw) : 0;
      const isShort = href.includes("/shorts/") || /#shorts/i.test(title);

      videos.push({
        id: videoId,
        title: title.replace(/#shorts/gi, "").trim(),
        url: href,
        published,
        views,
        isShort,
        thumbnail: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
        snippet: description.split("\n").filter(Boolean)[0]?.slice(0, 140) || "",
      });
    }

    return NextResponse.json(
      {
        ok: true,
        channelTitle,
        channelUrl: youtubeUrl,
        syncedAt: new Date().toISOString(),
        videos,
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=900, stale-while-revalidate=3600",
        },
      }
    );
  } catch {
    return NextResponse.json(
      { ok: false, channelUrl: youtubeUrl, videos: [] },
      { status: 200 }
    );
  }
}
