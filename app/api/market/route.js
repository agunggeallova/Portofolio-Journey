import { NextResponse } from "next/server";

export const maxDuration = 10;

const WINDOW_MS = 60_000;
const MAX_HITS = 30;
const hits = new Map();

function overLimit(ip) {
  const now = Date.now();
  if (hits.size > 5000) {
    for (const [key, entry] of hits) {
      if (now - entry.start > WINDOW_MS) hits.delete(key);
    }
  }
  let entry = hits.get(ip);
  if (!entry || now - entry.start > WINDOW_MS) {
    entry = { start: now, count: 0 };
    hits.set(ip, entry);
  }
  entry.count += 1;
  return entry.count > MAX_HITS;
}

async function fetchCoinGeckoFallback(limit) {
  const url = `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=${limit}&page=1&sparkline=false&price_change_percentage=24h`;
  const res = await fetch(url, {
    headers: { Accept: "application/json", "User-Agent": "0xbagas-market/1.0" },
    next: { revalidate: 60 },
  });
  if (!res.ok) throw new Error("CoinGecko unavailable");
  const rows = await res.json();
  if (!Array.isArray(rows)) throw new Error("Unexpected CoinGecko payload");

  return rows.map((coin, index) => ({
    id: coin.id,
    cmc_rank: coin.market_cap_rank || index + 1,
    name: coin.name,
    symbol: String(coin.symbol || "").toUpperCase(),
    circulating_supply: coin.circulating_supply || 0,
    logoUrl: coin.image || null,
    quote: {
      USD: {
        price: coin.current_price || 0,
        percent_change_24h: coin.price_change_percentage_24h || 0,
        market_cap: coin.market_cap || 0,
        volume_24h: coin.total_volume || 0,
      },
    },
  }));
}

export async function GET(request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (overLimit(ip)) {
    return NextResponse.json(
      { error: "Terlalu banyak permintaan. Coba lagi sebentar." },
      { status: 429, headers: { "Retry-After": "60" } }
    );
  }

  const { searchParams } = new URL(request.url);
  const requested = Number(searchParams.get("limit")) || 100;
  const limit = [25, 50, 100].reduce((best, n) =>
    Math.abs(n - requested) < Math.abs(best - requested) ? n : best
  );

  // Use CoinMarketCap if key is configured, otherwise fall back cleanly to live CoinGecko data
  if (process.env.CMC_API_KEY) {
    try {
      const api = await fetch(
        `https://pro-api.coinmarketcap.com/v1/cryptocurrency/listings/latest?limit=${limit}&convert=USD`,
        { headers: { "X-CMC_PRO_API_KEY": process.env.CMC_API_KEY } }
      );
      const result = await api.json();
      if (api.ok && Array.isArray(result.data)) {
        return NextResponse.json(
          { source: "CoinMarketCap", data: result.data },
          { headers: { "Cache-Control": "s-maxage=60, stale-while-revalidate=120" } }
        );
      }
    } catch {
      // Fall through to public CoinGecko feed
    }
  }

  try {
    const data = await fetchCoinGeckoFallback(limit);
    return NextResponse.json(
      { source: "CoinGecko", data },
      { headers: { "Cache-Control": "s-maxage=60, stale-while-revalidate=120" } }
    );
  } catch {
    return NextResponse.json(
      { error: "Layanan data market sedang sibuk. Coba muat ulang sebentar lagi." },
      { status: 502 }
    );
  }
}
