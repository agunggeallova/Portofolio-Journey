"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { RefreshCw, Search } from "lucide-react";
import LabHeader from "./LabHeader";
import { useTheme } from "../sakelar/ThemeContext";
import { useLanguage } from "../../lib/LanguageContext";

const fmtMoney = (n) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: n < 1 ? 6 : 2,
  }).format(n || 0);

const fmtShort = (n) =>
  new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 2 }).format(n || 0);

const fmtChange = (n) => `${n >= 0 ? "+" : ""}${(n || 0).toFixed(2)}%`;

const getLogoSrc = (coin) =>
  coin?.logoUrl || `https://s2.coinmarketcap.com/static/img/coins/64x64/${coin?.id}.png`;

export default function MarketApp() {
  const { theme } = useTheme();
  const { lang } = useLanguage();
  const isEn = lang === "en";

  const [coins, setCoins] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [source, setSource] = useState("LIVE FEED");
  const [statusText, setStatusText] = useState("SYNCING...");
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchMarketData = useCallback(async () => {
    const res = await fetch("/api/market?limit=100");
    const json = await res.json();
    if (!res.ok || !Array.isArray(json.data)) {
      throw new Error(json.error || "Gagal memuat data market.");
    }
    return json;
  }, []);

  const applyMarketPayload = useCallback((json) => {
    setCoins(json.data);
    setSource(String(json.source || "COINMARKETCAP").toUpperCase());
    setStatusText(`LIVE · ${new Date().toLocaleTimeString("id-ID")}`);
    setSelectedId((prev) => {
      if (prev && json.data.some((c) => c.id === prev)) return prev;
      const btc = json.data.find((c) => c.symbol === "BTC");
      return btc ? btc.id : json.data[0]?.id ?? null;
    });
  }, []);

  const loadMarket = useCallback(async () => {
    setLoading(true);
    setError("");
    setStatusText("SYNCING...");
    try {
      const json = await fetchMarketData();
      applyMarketPayload(json);
    } catch (err) {
      setError(err.message);
      setStatusText("OFFLINE");
    } finally {
      setLoading(false);
    }
  }, [fetchMarketData, applyMarketPayload]);

  useEffect(() => {
    let active = true;
    fetchMarketData()
      .then((json) => {
        if (active) applyMarketPayload(json);
      })
      .catch((err) => {
        if (active) {
          setError(err.message);
          setStatusText("OFFLINE");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [fetchMarketData, applyMarketPayload]);

  const selected = useMemo(
    () => coins.find((c) => c.id === selectedId) || coins[0] || null,
    [coins, selectedId]
  );

  const snapshots = useMemo(() => {
    if (!coins.length) return { leader: "-", gainer: "-", volume: "-", tracked: "-" };
    const topGain = [...coins].sort(
      (a, b) => (b.quote?.USD?.percent_change_24h || 0) - (a.quote?.USD?.percent_change_24h || 0)
    )[0];
    const topVol = [...coins].sort(
      (a, b) => (b.quote?.USD?.volume_24h || 0) - (a.quote?.USD?.volume_24h || 0)
    )[0];
    return {
      leader: coins[0]?.symbol || "-",
      gainer: topGain ? `${topGain.symbol} ${fmtChange(topGain.quote?.USD?.percent_change_24h)}` : "-",
      volume: topVol?.symbol || "-",
      tracked: String(coins.length),
    };
  }, [coins]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return coins;
    return coins.filter(
      (c) => c.name.toLowerCase().includes(q) || c.symbol.toLowerCase().includes(q)
    );
  }, [coins, search]);

  const selectedUsd = selected?.quote?.USD;
  const selectedChange = selectedUsd?.percent_change_24h || 0;

  return (
    <div className="min-h-screen pb-24" style={{ backgroundColor: "var(--sk-bg)", color: "var(--sk-fg)" }}>
      <LabHeader active="market" />

      <main className="mx-auto mt-10 max-w-[1100px] px-4 sm:mt-14 sm:px-6">
        {/* Hero */}
        <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div
              className="font-geist-mono inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.14em]"
              style={{ color: "var(--sk-fg-dim)" }}
            >
              <span className="h-1.5 w-1.5 rounded-full pulse-dot" style={{ backgroundColor: "var(--sk-fg-strong)" }} />
              <span>0xLAB · LIVE CRYPTO MARKET DATA</span>
            </div>
            <h1
              className="mt-3 font-semibold tracking-[-0.04em]"
              style={{
                fontSize: "clamp(32px, 4.8vw, 52px)",
                lineHeight: 1.06,
                color: "var(--sk-fg-strong)",
              }}
            >
              Market Terminal.
              <span className="block" style={{ color: "var(--sk-fg-dim)" }}>
                {isEn
                  ? "Track live market prices & interactive charts."
                  : "Pantau pergerakan harga & chart live."}
              </span>
            </h1>
          </div>

          <div className="font-geist-mono text-[11px] leading-relaxed sm:text-right" style={{ color: "var(--sk-fg-dim)" }}>
            <div>SOURCE: {source}</div>
            <div>
              STATUS: <span style={{ color: error ? "#f87171" : "var(--sk-fg-strong)" }}>{statusText}</span>
            </div>
          </div>
        </section>

        {/* Top 4 Bento Snapshots */}
        <section className="mt-8">
          <div className="sk-card overflow-hidden rounded-[20px] p-2">
            <div
              className="grid grid-cols-2 divide-y overflow-hidden rounded-[14px] border sm:grid-cols-4 sm:divide-x sm:divide-y-0"
              style={{ borderColor: "var(--sk-line)", backgroundColor: "var(--sk-bg)" }}
            >
              <div className="p-4 sm:p-5">
                <div className="font-geist-mono text-[10px] uppercase tracking-[0.1em]" style={{ color: "var(--sk-fg-dim)" }}>
                  MARKET LEADER
                </div>
                <div className="mt-2 text-[22px] font-semibold tracking-tight" style={{ color: "var(--sk-fg-strong)" }}>
                  {snapshots.leader}
                </div>
              </div>
              <div className="p-4 sm:p-5" style={{ borderColor: "var(--sk-line)" }}>
                <div className="font-geist-mono text-[10px] uppercase tracking-[0.1em]" style={{ color: "var(--sk-fg-dim)" }}>
                  TOP GAINER 24H
                </div>
                <div className="mt-2 text-[20px] font-semibold tracking-tight sm:text-[22px]" style={{ color: "var(--sk-fg-strong)" }}>
                  {snapshots.gainer}
                </div>
              </div>
              <div className="p-4 sm:p-5" style={{ borderColor: "var(--sk-line)" }}>
                <div className="font-geist-mono text-[10px] uppercase tracking-[0.1em]" style={{ color: "var(--sk-fg-dim)" }}>
                  TOP VOLUME
                </div>
                <div className="mt-2 text-[22px] font-semibold tracking-tight" style={{ color: "var(--sk-fg-strong)" }}>
                  {snapshots.volume}
                </div>
              </div>
              <div className="p-4 sm:p-5" style={{ borderColor: "var(--sk-line)" }}>
                <div className="font-geist-mono text-[10px] uppercase tracking-[0.1em]" style={{ color: "var(--sk-fg-dim)" }}>
                  ASSETS TRACKED
                </div>
                <div className="mt-2 text-[22px] font-semibold tracking-tight" style={{ color: "var(--sk-fg-strong)" }}>
                  {snapshots.tracked}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive TradingView Chart + Asset Summary Split */}
        <section className="mt-5 grid gap-5 lg:grid-cols-12">
          <div className="sk-card overflow-hidden rounded-[20px] p-2 lg:col-span-8">
            <div className="overflow-hidden rounded-[14px] border" style={{ borderColor: "var(--sk-line)", backgroundColor: "var(--sk-bg)" }}>
              <div className="flex items-center justify-between border-b px-5 py-3.5" style={{ borderColor: "var(--sk-line)" }}>
                <div className="flex items-center gap-2.5">
                  {selected && (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={getLogoSrc(selected)}
                      alt={selected.name}
                      className="h-6 w-6 rounded-full object-cover"
                    />
                  )}
                  <span className="text-[15px] font-semibold" style={{ color: "var(--sk-fg-strong)" }}>
                    {selected ? selected.name : isEn ? "Select asset" : "Pilih aset"}
                  </span>
                </div>
                <span
                  className="font-geist-mono rounded-full border px-3 py-1 text-[10.5px]"
                  style={{ borderColor: "var(--sk-line-strong)", backgroundColor: "var(--sk-surface)", color: "var(--sk-fg-dim)" }}
                >
                  {selected?.symbol || "-"}
                </span>
              </div>

              <iframe
                key={`${selected?.symbol || "BTC"}-${theme}`}
                src={`https://s.tradingview.com/widgetembed/?symbol=BINANCE:${encodeURIComponent(selected?.symbol || "BTC")}USDT&interval=60&hidesidetoolbar=1&symboledit=1&saveimage=0&toolbarbg=%230a0a0a&studies=[]&theme=${theme === "light" ? "light" : "dark"}&style=1&locale=${isEn ? "en" : "id"}`}
                title="Interactive Price Chart"
                className="h-[340px] w-full border-0 sm:h-[400px]"
              />
            </div>
          </div>

          <aside className="sk-card overflow-hidden rounded-[20px] p-2 lg:col-span-4">
            <div
              className="flex h-full flex-col justify-between rounded-[14px] border p-5 sm:p-6"
              style={{ borderColor: "var(--sk-line)", backgroundColor: "var(--sk-bg)" }}
            >
              <div>
                <h2 className="text-[20px] font-semibold tracking-tight" style={{ color: "var(--sk-fg-strong)" }}>
                  {isEn ? "Asset " : "Ringkasan "}
                  <span style={{ color: "var(--sk-fg-dim)" }}>{isEn ? "snapshot." : "aset."}</span>
                </h2>
                <div className="mt-4 flex flex-wrap items-baseline gap-2.5">
                  <span className="text-[28px] font-semibold tracking-tight tabular-nums" style={{ color: "var(--sk-fg-strong)" }}>
                    {selectedUsd ? fmtMoney(selectedUsd.price) : "-"}
                  </span>
                  {selectedUsd && (
                    <span
                      className="font-geist-mono text-[12px] font-semibold"
                      style={{ color: selectedChange >= 0 ? "var(--sk-fg-strong)" : "#f87171" }}
                    >
                      {fmtChange(selectedChange)}
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-[12px] border" style={{ borderColor: "var(--sk-line)", backgroundColor: "var(--sk-line)" }}>
                <div className="p-3.5" style={{ backgroundColor: "var(--sk-surface)" }}>
                  <span className="font-geist-mono block text-[9.5px] uppercase tracking-[0.08em]" style={{ color: "var(--sk-fg-dim)" }}>
                    RANK
                  </span>
                  <b className="font-geist-mono mt-1.5 block text-[13px]" style={{ color: "var(--sk-fg-strong)" }}>
                    {selected ? `#${selected.cmc_rank}` : "-"}
                  </b>
                </div>
                <div className="p-3.5" style={{ backgroundColor: "var(--sk-surface)" }}>
                  <span className="font-geist-mono block text-[9.5px] uppercase tracking-[0.08em]" style={{ color: "var(--sk-fg-dim)" }}>
                    MARKET CAP
                  </span>
                  <b className="font-geist-mono mt-1.5 block text-[13px]" style={{ color: "var(--sk-fg-strong)" }}>
                    {selectedUsd ? `$${fmtShort(selectedUsd.market_cap)}` : "-"}
                  </b>
                </div>
                <div className="p-3.5" style={{ backgroundColor: "var(--sk-surface)" }}>
                  <span className="font-geist-mono block text-[9.5px] uppercase tracking-[0.08em]" style={{ color: "var(--sk-fg-dim)" }}>
                    VOLUME 24H
                  </span>
                  <b className="font-geist-mono mt-1.5 block text-[13px]" style={{ color: "var(--sk-fg-strong)" }}>
                    {selectedUsd ? `$${fmtShort(selectedUsd.volume_24h)}` : "-"}
                  </b>
                </div>
                <div className="p-3.5" style={{ backgroundColor: "var(--sk-surface)" }}>
                  <span className="font-geist-mono block text-[9.5px] uppercase tracking-[0.08em]" style={{ color: "var(--sk-fg-dim)" }}>
                    SUPPLY
                  </span>
                  <b className="font-geist-mono mt-1.5 block text-[13px]" style={{ color: "var(--sk-fg-strong)" }}>
                    {selected ? fmtShort(selected.circulating_supply) : "-"}
                  </b>
                </div>
              </div>
            </div>
          </aside>
        </section>

        {/* Search & Refresh Tools */}
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <div
            className="flex flex-1 items-center gap-2.5 rounded-full border px-4 py-2.5"
            style={{ borderColor: "var(--sk-line)", backgroundColor: "var(--sk-surface)" }}
          >
            <Search className="h-4 w-4 shrink-0" style={{ color: "var(--sk-fg-dim)" }} />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={
                isEn
                  ? "Search token name or symbol: BTC, ETH, SOL, BNB..."
                  : "Cari nama token atau simbol: BTC, ETH, SOL, BNB..."
              }
              className="w-full bg-transparent text-[13.5px] outline-none"
              style={{ color: "var(--sk-fg-strong)" }}
            />
          </div>

          <button
            type="button"
            onClick={loadMarket}
            disabled={loading}
            className="sk-press inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[12.5px] font-semibold transition hover:opacity-90 disabled:opacity-50"
            style={{
              backgroundColor: "var(--sk-btn-primary-bg)",
              color: "var(--sk-btn-primary-fg)",
            }}
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
            <span>{isEn ? "Refresh" : "Muat Ulang"}</span>
          </button>
        </div>

        {/* Market Table */}
        <section className="mt-4">
          <div className="sk-card overflow-hidden rounded-[20px] p-2">
            <div className="overflow-x-auto rounded-[14px] border" style={{ borderColor: "var(--sk-line)", backgroundColor: "var(--sk-bg)" }}>
              <table className="w-full min-w-[720px] border-collapse text-left">
                <thead>
                  <tr className="border-b font-geist-mono text-[10px] uppercase tracking-[0.08em]" style={{ borderColor: "var(--sk-line)", backgroundColor: "var(--sk-surface)", color: "var(--sk-fg-dim)" }}>
                    <th className="px-4 py-3.5">#</th>
                    <th className="px-4 py-3.5">ASSET</th>
                    <th className="px-4 py-3.5">PRICE</th>
                    <th className="px-4 py-3.5">24H</th>
                    <th className="px-4 py-3.5">MARKET CAP</th>
                    <th className="px-4 py-3.5">VOLUME 24H</th>
                  </tr>
                </thead>
                <tbody>
                  {loading && coins.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="font-geist-mono px-4 py-14 text-center text-[11.5px]" style={{ color: "var(--sk-fg-dim)" }}>
                        {isEn ? "LOADING MARKET DATA..." : "MEMUAT MARKET DATA..."}
                      </td>
                    </tr>
                  ) : error && coins.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="font-geist-mono px-4 py-14 text-center text-[11.5px] text-red-400">
                        {error}
                      </td>
                    </tr>
                  ) : filtered.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="font-geist-mono px-4 py-14 text-center text-[11.5px]" style={{ color: "var(--sk-fg-dim)" }}>
                        {isEn ? "NO MATCHING TOKEN FOUND." : "TOKEN TIDAK DITEMUKAN."}
                      </td>
                    </tr>
                  ) : (
                    filtered.map((coin) => {
                      const d = coin.quote?.USD || {};
                      const chg = d.percent_change_24h || 0;
                      const isSel = selected?.id === coin.id;
                      return (
                        <tr
                          key={coin.id}
                          onClick={() => setSelectedId(coin.id)}
                          className="cursor-pointer border-b text-[13.5px] transition-colors hover:bg-white/[0.03]"
                          style={{
                            borderColor: "var(--sk-line)",
                            backgroundColor: isSel ? "var(--sk-surface)" : "transparent",
                          }}
                        >
                          <td className="font-geist-mono px-4 py-3.5 text-[11.5px]" style={{ color: "var(--sk-fg-dim)" }}>
                            {coin.cmc_rank}
                          </td>
                          <td className="px-4 py-3.5">
                            <div className="flex items-center gap-2.5 font-semibold" style={{ color: "var(--sk-fg-strong)" }}>
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={getLogoSrc(coin)}
                                alt=""
                                loading="lazy"
                                className="h-6 w-6 rounded-full bg-white/5 object-cover"
                              />
                              <span>{coin.name}</span>
                              <span className="font-geist-mono text-[11px] font-normal" style={{ color: "var(--sk-fg-dim)" }}>
                                {coin.symbol}
                              </span>
                            </div>
                          </td>
                          <td className="font-geist-mono px-4 py-3.5 text-[13px] tabular-nums" style={{ color: "var(--sk-fg-strong)" }}>
                            {fmtMoney(d.price)}
                          </td>
                          <td
                            className="font-geist-mono px-4 py-3.5 text-[12.5px] font-medium tabular-nums"
                            style={{ color: chg >= 0 ? "var(--sk-fg-strong)" : "#f87171" }}
                          >
                            {fmtChange(chg)}
                          </td>
                          <td className="font-geist-mono px-4 py-3.5 text-[13px] tabular-nums" style={{ color: "var(--sk-fg-muted)" }}>
                            ${fmtShort(d.market_cap)}
                          </td>
                          <td className="font-geist-mono px-4 py-3.5 text-[13px] tabular-nums" style={{ color: "var(--sk-fg-muted)" }}>
                            ${fmtShort(d.volume_24h)}
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
