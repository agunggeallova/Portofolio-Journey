"use client";

import { useState } from "react";
import { ArrowRight, ArrowUpRight, ShieldAlert, ShieldCheck, Copy, Check } from "lucide-react";
import LabHeader from "./LabHeader";
import { useTheme } from "../sakelar/ThemeContext";
import { useLanguage } from "../../lib/LanguageContext";

const CHAINS = [
  { id: "ethereum", label: "Ethereum" },
  { id: "bsc", label: "BNB Smart Chain" },
  { id: "polygon", label: "Polygon" },
  { id: "arbitrum", label: "Arbitrum" },
  { id: "base", label: "Base" },
  { id: "avalanche", label: "Avalanche" },
];

const SAMPLES = [
  { label: "PEPE (ETH)", chain: "ethereum", address: "0x6982508145454ce325ddbe47a25d4ec3d2311933" },
  { label: "LINK (ETH)", chain: "ethereum", address: "0x514910771af9ca656af840dff83e8264ecf986ca" },
  { label: "CAKE (BSC)", chain: "bsc", address: "0x0e09fabb73bd3ade0a17ecc321fd13a19e81ce82" },
  { label: "DEGEN (Base)", chain: "base", address: "0x4ed4e862860bed51a9570b96d89af5e1b0efefed" },
];

const CHECKS = [
  {
    key: "is_honeypot",
    title: "Honeypot Check",
    idDesc: "Token bisa dibeli namun berpotensi terkunci saat dijual.",
    enDesc: "Token may be purchasable but potentially locked when attempting to sell.",
  },
  {
    key: "cannot_sell_all",
    title: "Sell Restriction",
    idDesc: "Pemegang berpotensi tidak bisa menjual seluruh saldo token.",
    enDesc: "Holders might be restricted from selling their full token balance.",
  },
  {
    key: "hidden_owner",
    title: "Hidden Owner",
    idDesc: "Kontrak menyimpan akses administratif tersembunyi.",
    enDesc: "Contract contains obfuscated or hidden administrative privileges.",
  },
  {
    key: "is_mintable",
    title: "Mintable Supply",
    idDesc: "Owner berpotensi mencetak suplai token tambahan.",
    enDesc: "Owner retains the ability to mint additional token supply.",
  },
  {
    key: "can_take_back_ownership",
    title: "Ownership Recovery",
    idDesc: "Kepemilikan kontrak berpotensi diambil kembali setelah renounce.",
    enDesc: "Contract ownership may potentially be reclaimed after renouncement.",
  },
  {
    key: "transfer_pausable",
    title: "Transfer Pause",
    idDesc: "Owner memiliki fungsi jeda aktivitas transfer.",
    enDesc: "Owner controls a function that can pause token transfers.",
  },
  {
    key: "is_blacklisted",
    title: "Blacklist Function",
    idDesc: "Alamat wallet tertentu dapat diblokir oleh kontrak.",
    enDesc: "Specific wallet addresses can be blacklisted from transferring.",
  },
  {
    key: "is_proxy",
    title: "Upgradeable Proxy",
    idDesc: "Logika smart contract dapat diubah lewat kontrak proxy.",
    enDesc: "Smart contract implementation can be swapped behind a proxy.",
  },
];

const isRiskFlag = (val) => String(val) === "1" || val === true;
const fmtShort = (n) =>
  new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 2 }).format(n || 0);
const fmtUsd = (n) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: n < 1 ? 6 : 2,
  }).format(n || 0);
const fmtTax = (val) =>
  val ? `${(Number(val) * 100).toFixed(1).replace(/\.0$/, "")}%` : "0%";

export default function ScannerApp() {
  const { theme } = useTheme();
  const { lang } = useLanguage();
  const isEn = lang === "en";

  const [chain, setChain] = useState("ethereum");
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [tokenData, setTokenData] = useState(null);
  const [scannedAddress, setScannedAddress] = useState("");
  const [dexPair, setDexPair] = useState(null);
  const [copied, setCopied] = useState(false);

  const runScan = async (targetChain, targetAddress) => {
    const cleanAddr = targetAddress.trim();
    if (!cleanAddr) return;
    setLoading(true);
    setError("");
    setTokenData(null);
    setDexPair(null);

    try {
      const res = await fetch(
        `/api/scan?chain=${encodeURIComponent(targetChain)}&address=${encodeURIComponent(cleanAddr)}`
      );
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Scan gagal.");
      setTokenData(json.data);
      setScannedAddress(cleanAddr);

      // Fetch live DEX pair asynchronously without blocking security results
      fetch(`/api/dex?chain=${encodeURIComponent(targetChain)}&address=${encodeURIComponent(cleanAddr)}`)
        .then((r) => r.json())
        .then((d) => {
          if (d?.pair) setDexPair(d.pair);
        })
        .catch(() => {});
    } catch (err) {
      setError(err.message || "Terjadi kesalahan saat memindai kontrak.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runScan(chain, address);
  };

  const handleSample = (sample) => {
    setChain(sample.chain);
    setAddress(sample.address);
    runScan(sample.chain, sample.address);
  };

  const handleCopyContract = async () => {
    if (!scannedAddress) return;
    try {
      await navigator.clipboard.writeText(scannedAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  const riskCount = tokenData ? CHECKS.filter((c) => isRiskFlag(tokenData[c.key])).length : 0;
  const riskTier = riskCount >= 4 ? "HIGH" : riskCount >= 2 ? "MEDIUM" : "LOW";

  return (
    <div className="min-h-screen pb-24" style={{ backgroundColor: "var(--sk-bg)", color: "var(--sk-fg)" }}>
      <LabHeader active="scanner" />

      <main className="mx-auto mt-10 max-w-[1040px] px-4 sm:mt-14 sm:px-6">
        {/* Hero */}
        <section>
          <div
            className="font-geist-mono inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.14em]"
            style={{ color: "var(--sk-fg-dim)" }}
          >
            <span className="h-1.5 w-1.5 rounded-full pulse-dot" style={{ backgroundColor: "var(--sk-fg-strong)" }} />
            <span>0xLAB · ONCHAIN RISK + DEX LIQUIDITY</span>
          </div>

          <h1
            className="mt-3 font-semibold tracking-[-0.04em]"
            style={{
              fontSize: "clamp(32px, 4.8vw, 52px)",
              lineHeight: 1.06,
              color: "var(--sk-fg-strong)",
            }}
          >
            {isEn ? "EVM Contract Scanner." : "EVM Contract Scanner."}
            <span className="block" style={{ color: "var(--sk-fg-dim)" }}>
              {isEn
                ? "Inspect contract security & live DEX liquidity."
                : "Cek sinyal keamanan & likuiditas DEX real-time."}
            </span>
          </h1>

          <p className="mt-4 max-w-[620px] text-[14.5px] leading-[1.68]" style={{ color: "var(--sk-fg-muted)" }}>
            {isEn
              ? "Paste any EVM token contract address to run GoPlus security checks alongside active DexScreener pool liquidity and chart data."
              : "Masukkan alamat smart contract token EVM untuk mengecek parameter keamanan kontrak sekaligus memantau chart & likuiditas pair DEX paling aktif."}
          </p>
        </section>

        {/* Search Form Bento */}
        <section className="mt-8">
          <div className="sk-card rounded-[20px] p-2">
            <form
              onSubmit={handleSubmit}
              className="grid gap-2.5 rounded-[14px] border p-2.5 md:grid-cols-[200px_1fr_auto]"
              style={{ borderColor: "var(--sk-line)", backgroundColor: "var(--sk-bg)" }}
            >
              <select
                value={chain}
                onChange={(e) => setChain(e.target.value)}
                aria-label="Select EVM network"
                className="h-12 rounded-[10px] border px-3.5 text-[13.5px] font-medium outline-none"
                style={{
                  borderColor: "var(--sk-line-strong)",
                  backgroundColor: "var(--sk-surface)",
                  color: "var(--sk-fg-strong)",
                }}
              >
                {CHAINS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>

              <input
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder={isEn ? "0x... paste EVM contract address" : "0x... masukkan contract address"}
                className="font-geist-mono h-12 min-w-0 rounded-[10px] border px-4 text-[13px] outline-none"
                style={{
                  borderColor: "var(--sk-line-strong)",
                  backgroundColor: "var(--sk-surface)",
                  color: "var(--sk-fg-strong)",
                }}
              />

              <button
                type="submit"
                disabled={loading}
                className="sk-press inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-[13px] font-semibold transition hover:opacity-90 disabled:opacity-50"
                style={{
                  backgroundColor: "var(--sk-btn-primary-bg)",
                  color: "var(--sk-btn-primary-fg)",
                }}
              >
                <span>{loading ? (isEn ? "Scanning..." : "Memindai...") : isEn ? "Scan Contract" : "Scan Kontrak"}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>

          {/* 1-Click Quick Samples */}
          <div className="mt-3.5 flex flex-wrap items-center gap-2">
            <span className="font-geist-mono text-[10.5px] uppercase tracking-[0.1em]" style={{ color: "var(--sk-fg-dim)" }}>
              {isEn ? "Quick Test:" : "Coba Cepat:"}
            </span>
            {SAMPLES.map((s) => (
              <button
                key={s.address}
                type="button"
                onClick={() => handleSample(s)}
                className="sk-press rounded-full border px-3 py-1 font-geist-mono text-[11px] transition hover:opacity-100 opacity-85"
                style={{
                  borderColor: "var(--sk-line)",
                  backgroundColor: "var(--sk-surface)",
                  color: "var(--sk-fg)",
                }}
              >
                {s.label}
              </button>
            ))}
          </div>

          <p className="font-geist-mono mt-3 text-[10.5px] tracking-[0.06em]" style={{ color: "var(--sk-fg-dim)" }}>
            {isEn
              ? "SECURITY DATA VIA GOPLUS · MARKET & CHART VIA DEXSCREENER · ALWAYS DYOR."
              : "DATA KEAMANAN DARI GOPLUS · DATA PASAR & CHART DARI DEXSCREENER · TETAP LAKUKAN RISET MANDIRI (DYOR)."}
          </p>
        </section>

        {error && (
          <div className="mt-6 rounded-[14px] border border-red-500/30 bg-red-500/10 p-4 font-geist-mono text-[12.5px] text-red-400">
            {error}
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="sk-card mt-6 animate-pulse rounded-[20px] p-6">
            <div className="h-6 w-48 rounded bg-white/10" />
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <div className="h-20 rounded-[12px] bg-white/5" />
              <div className="h-20 rounded-[12px] bg-white/5" />
              <div className="h-20 rounded-[12px] bg-white/5" />
            </div>
          </div>
        )}

        {/* Scan Result */}
        {tokenData && !loading && (
          <section className="mt-7 space-y-5">
            <div className="sk-card overflow-hidden rounded-[20px] p-2">
              <div className="overflow-hidden rounded-[14px] border" style={{ borderColor: "var(--sk-line)", backgroundColor: "var(--sk-bg)" }}>
                <div className="flex flex-col justify-between gap-4 border-b p-5 sm:flex-row sm:items-center sm:p-6" style={{ borderColor: "var(--sk-line)" }}>
                  <div className="flex min-w-0 items-center gap-4">
                    <div
                      className="font-geist-mono flex h-12 w-12 shrink-0 items-center justify-center rounded-full border text-[13px] font-bold"
                      style={{
                        borderColor: "var(--sk-line-strong)",
                        backgroundColor: "var(--sk-surface)",
                        color: "var(--sk-fg-strong)",
                      }}
                    >
                      {(tokenData.token_symbol || "0x").slice(0, 4)}
                    </div>
                    <div className="min-w-0">
                      <h2 className="truncate text-[22px] font-semibold tracking-tight" style={{ color: "var(--sk-fg-strong)" }}>
                        {tokenData.token_name || "Unknown Token"}
                      </h2>
                      <div className="mt-1 flex items-center gap-2">
                        <span className="font-geist-mono truncate text-[11.5px]" style={{ color: "var(--sk-fg-dim)" }}>
                          {scannedAddress}
                        </span>
                        <button
                          type="button"
                          onClick={handleCopyContract}
                          aria-label="Copy address"
                          className="shrink-0 opacity-70 hover:opacity-100"
                          style={{ color: "var(--sk-fg)" }}
                        >
                          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="sm:text-right">
                    <div
                      className={`text-[24px] font-semibold tracking-tight ${
                        riskTier === "HIGH"
                          ? "text-red-400"
                          : riskTier === "MEDIUM"
                            ? "text-amber-400"
                            : ""
                      }`}
                      style={riskTier === "LOW" ? { color: "var(--sk-fg-strong)" } : undefined}
                    >
                      {riskTier} ({riskCount}/8)
                    </div>
                    <div className="font-geist-mono text-[10px] uppercase tracking-[0.1em]" style={{ color: "var(--sk-fg-dim)" }}>
                      {isEn ? "AUTO RISK TIER" : "TINGKAT RISIKO OTOMATIS"}
                    </div>
                  </div>
                </div>

                <div className="grid divide-y sm:grid-cols-3 sm:divide-x sm:divide-y-0" style={{ borderColor: "var(--sk-line)" }}>
                  <div className="p-5">
                    <div className="font-geist-mono text-[10px] uppercase tracking-[0.1em]" style={{ color: "var(--sk-fg-dim)" }}>
                      BUY TAX
                    </div>
                    <div className="font-geist-mono mt-1.5 text-[18px] font-semibold" style={{ color: "var(--sk-fg-strong)" }}>
                      {fmtTax(tokenData.buy_tax)}
                    </div>
                  </div>
                  <div className="p-5" style={{ borderColor: "var(--sk-line)" }}>
                    <div className="font-geist-mono text-[10px] uppercase tracking-[0.1em]" style={{ color: "var(--sk-fg-dim)" }}>
                      SELL TAX
                    </div>
                    <div className="font-geist-mono mt-1.5 text-[18px] font-semibold" style={{ color: "var(--sk-fg-strong)" }}>
                      {fmtTax(tokenData.sell_tax)}
                    </div>
                  </div>
                  <div className="p-5" style={{ borderColor: "var(--sk-line)" }}>
                    <div className="font-geist-mono text-[10px] uppercase tracking-[0.1em]" style={{ color: "var(--sk-fg-dim)" }}>
                      HOLDERS
                    </div>
                    <div className="font-geist-mono mt-1.5 text-[18px] font-semibold" style={{ color: "var(--sk-fg-strong)" }}>
                      {Number(tokenData.holder_count || 0).toLocaleString("en-US")}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Live DEX Chart Card */}
            {dexPair && (
              <div className="sk-card overflow-hidden rounded-[20px] p-2">
                <div className="overflow-hidden rounded-[14px] border" style={{ borderColor: "var(--sk-line)", backgroundColor: "var(--sk-bg)" }}>
                  <div className="flex items-center justify-between border-b px-5 py-3.5" style={{ borderColor: "var(--sk-line)" }}>
                    <span className="text-[14.5px] font-semibold" style={{ color: "var(--sk-fg-strong)" }}>
                      Live DEX Pair Chart
                    </span>
                    <a
                      href={dexPair.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border px-3 py-1 font-geist-mono text-[11px]"
                      style={{
                        borderColor: "var(--sk-line-strong)",
                        backgroundColor: "var(--sk-surface)",
                        color: "var(--sk-fg)",
                      }}
                    >
                      <span>DexScreener</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </div>

                  <div className="grid divide-y border-b sm:grid-cols-3 sm:divide-x sm:divide-y-0" style={{ borderColor: "var(--sk-line)" }}>
                    <div className="p-4 sm:px-5">
                      <div className="font-geist-mono text-[10px] uppercase tracking-[0.1em]" style={{ color: "var(--sk-fg-dim)" }}>
                        {isEn ? "PRICE USD" : "HARGA USD"}
                      </div>
                      <div className="font-geist-mono mt-1 text-[16px] font-semibold" style={{ color: "var(--sk-fg-strong)" }}>
                        {fmtUsd(Number(dexPair.priceUsd))}
                      </div>
                    </div>
                    <div className="p-4 sm:px-5" style={{ borderColor: "var(--sk-line)" }}>
                      <div className="font-geist-mono text-[10px] uppercase tracking-[0.1em]" style={{ color: "var(--sk-fg-dim)" }}>
                        {isEn ? "LIQUIDITY" : "LIKUIDITAS"}
                      </div>
                      <div className="font-geist-mono mt-1 text-[16px] font-semibold" style={{ color: "var(--sk-fg-strong)" }}>
                        ${fmtShort(dexPair.liquidity?.usd)}
                      </div>
                    </div>
                    <div className="p-4 sm:px-5" style={{ borderColor: "var(--sk-line)" }}>
                      <div className="font-geist-mono text-[10px] uppercase tracking-[0.1em]" style={{ color: "var(--sk-fg-dim)" }}>
                        VOLUME 24H
                      </div>
                      <div className="font-geist-mono mt-1 text-[16px] font-semibold" style={{ color: "var(--sk-fg-strong)" }}>
                        ${fmtShort(dexPair.volume?.h24)}
                      </div>
                    </div>
                  </div>

                  <iframe
                    src={`https://dexscreener.com/${dexPair.chainId}/${dexPair.pairAddress}?embed=1&theme=${theme === "light" ? "light" : "dark"}&trades=0&info=0`}
                    title="DexScreener Chart"
                    className="h-[380px] w-full border-0 sm:h-[430px]"
                  />
                </div>
              </div>
            )}

            {/* Security Parameter Grid */}
            <div className="grid gap-3 md:grid-cols-2">
              {CHECKS.map((chk) => {
                const flagged = isRiskFlag(tokenData[chk.key]);
                return (
                  <article
                    key={chk.key}
                    className="flex items-start justify-between gap-3 rounded-[16px] border p-4 sm:p-5"
                    style={{
                      borderColor: flagged ? "rgba(248,113,113,0.4)" : "var(--sk-line)",
                      backgroundColor: "var(--sk-surface)",
                    }}
                  >
                    <div>
                      <h3 className="text-[14px] font-semibold" style={{ color: "var(--sk-fg-strong)" }}>
                        {chk.title}
                      </h3>
                      <p className="mt-1 text-[12.5px] leading-relaxed" style={{ color: "var(--sk-fg-muted)" }}>
                        {isEn ? chk.enDesc : chk.idDesc}
                      </p>
                    </div>
                    <span
                      className={`font-geist-mono inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] font-medium ${
                        flagged ? "border-red-500/40 bg-red-500/10 text-red-400" : ""
                      }`}
                      style={
                        !flagged
                          ? {
                              borderColor: "var(--sk-line-strong)",
                              backgroundColor: "var(--sk-bg)",
                              color: "var(--sk-fg)",
                            }
                          : undefined
                      }
                    >
                      {flagged ? <ShieldAlert className="h-3 w-3" /> : <ShieldCheck className="h-3 w-3" />}
                      <span>{flagged ? "RISK FOUND" : "CLEAR"}</span>
                    </span>
                  </article>
                );
              })}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
