"use client";

import { useMemo, useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import LabHeader from "./LabHeader";
import { useLanguage } from "../../lib/LanguageContext";

const PRESETS = [
  {
    id: "dom",
    label: "DOM Model (1B · 6 Halvings)",
    supply: 1_000_000_000,
    price: 0.015,
    tgePct: 10,
    cliffMonths: 0,
    vestingMonths: 36,
    eras: 6,
  },
  {
    id: "defi",
    label: "Web3 Launch (100M · Vesting)",
    supply: 100_000_000,
    price: 0.25,
    tgePct: 12,
    cliffMonths: 6,
    vestingMonths: 30,
    eras: 4,
  },
  {
    id: "scarcity",
    label: "Hard Cap (21M · 8 Halvings)",
    supply: 21_000_000,
    price: 1.5,
    tgePct: 5,
    cliffMonths: 0,
    vestingMonths: 48,
    eras: 8,
  },
];

const fmtCompact = (n) => {
  const val = Number.isFinite(n) ? n : 0;
  const trim = (x) => x.toFixed(2).replace(/\.?0+$/, "");
  if (val >= 1_000_000_000) return `${trim(val / 1_000_000_000)}B`;
  if (val >= 1_000_000) return `${trim(val / 1_000_000)}M`;
  if (val >= 1_000) return `${trim(val / 1_000)}K`;
  return String(Math.round(val));
};

const fmtMoney = (n) => {
  const val = Number.isFinite(n) ? n : 0;
  if (val >= 1_000_000) return `$${fmtCompact(val)}`;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: val < 1 ? 4 : 2,
  }).format(val);
};

export default function TokenomicsApp() {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  const [activePreset, setActivePreset] = useState("dom");
  const [supply, setSupply] = useState(1_000_000_000);
  const [price, setPrice] = useState(0.015);
  const [tgePct, setTgePct] = useState(10);
  const [cliffMonths, setCliffMonths] = useState(0);
  const [vestingMonths, setVestingMonths] = useState(36);
  const [eras, setEras] = useState(6);

  const applyPreset = (p) => {
    setActivePreset(p.id);
    setSupply(p.supply);
    setPrice(p.price);
    setTgePct(p.tgePct);
    setCliffMonths(p.cliffMonths);
    setVestingMonths(p.vestingMonths);
    setEras(p.eras);
  };

  const metrics = useMemo(() => {
    const safeSupply = Math.max(1, Number(supply) || 0);
    const safePrice = Math.max(0, Number(price) || 0);
    const tgeRatio = Math.min(100, Math.max(0, Number(tgePct) || 0)) / 100;

    const fdv = safeSupply * safePrice;
    const tgeTokens = safeSupply * tgeRatio;
    const initialMcap = tgeTokens * safePrice;

    // 6-month intervals over total horizon (cliff + vesting)
    const totalMonths = Math.max(6, cliffMonths + vestingMonths);
    const steps = 12;
    const schedule = [];
    for (let i = 0; i <= steps; i += 1) {
      const m = Math.round((i / steps) * totalMonths);
      let unlockedPct = tgeRatio * 100;
      if (m > cliffMonths && vestingMonths > 0) {
        const vestedFraction = Math.min(1, (m - cliffMonths) / vestingMonths);
        unlockedPct += (1 - tgeRatio) * 100 * vestedFraction;
      }
      schedule.push({
        month: m,
        pct: Math.min(100, unlockedPct),
        tokens: (safeSupply * Math.min(100, unlockedPct)) / 100,
      });
    }

    // Halving Era distribution (each era emits 50% of remaining pool or geometric series normalized to 100%)
    const rawWeights = Array.from({ length: eras }, (_, idx) => Math.pow(0.5, idx));
    const weightSum = rawWeights.reduce((acc, w) => acc + w, 0);
    let runningCum = 0;
    const eraRows = rawWeights.map((w, idx) => {
      const sharePct = (w / weightSum) * 100;
      const poolTokens = (safeSupply * sharePct) / 100;
      runningCum += sharePct;
      return {
        era: idx + 1,
        sharePct,
        poolTokens,
        cumulativePct: Math.min(100, runningCum),
      };
    });

    return {
      fdv,
      tgeTokens,
      initialMcap,
      totalMonths,
      schedule,
      eraRows,
      era1Tokens: eraRows[0]?.poolTokens || 0,
    };
  }, [supply, price, tgePct, cliffMonths, vestingMonths, eras]);

  // SVG path points for 640x210 chart
  const svgChart = useMemo(() => {
    const w = 640;
    const h = 190;
    const padX = 28;
    const padY = 18;
    const innerW = w - padX * 2;
    const innerH = h - padY * 2;
    const pts = metrics.schedule.map((pt, i) => {
      const x = Number((padX + (i / (metrics.schedule.length - 1)) * innerW).toFixed(1));
      const y = Number((padY + innerH - (pt.pct / 100) * innerH).toFixed(1));
      return { x, y, month: pt.month, pct: pt.pct };
    });
    const lineD = pts.map((p, idx) => `${idx === 0 ? "M" : "L"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
    const areaD = `${lineD} L${pts[pts.length - 1].x.toFixed(1)} ${(padY + innerH).toFixed(1)} L${pts[0].x.toFixed(1)} ${(padY + innerH).toFixed(1)} Z`;
    return { w, h, padX, padY, innerH, pts, lineD, areaD };
  }, [metrics.schedule]);

  return (
    <div className="min-h-screen pb-24" style={{ backgroundColor: "var(--sk-bg)", color: "var(--sk-fg)" }}>
      <LabHeader active="tokenomics" />

      <main className="mx-auto mt-10 max-w-[1080px] px-4 sm:mt-14 sm:px-6">
        {/* Hero */}
        <section>
          <div
            className="font-geist-mono inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.14em]"
            style={{ color: "var(--sk-fg-dim)" }}
          >
            <span className="h-1.5 w-1.5 rounded-full pulse-dot" style={{ backgroundColor: "var(--sk-fg-strong)" }} />
            <span>0xLAB · TOKENOMICS &amp; HALVING SIMULATOR</span>
          </div>

          <h1
            className="mt-3 font-semibold tracking-[-0.04em]"
            style={{
              fontSize: "clamp(32px, 4.8vw, 52px)",
              lineHeight: 1.06,
              color: "var(--sk-fg-strong)",
            }}
          >
            Tokenomics Lab.
            <span className="block" style={{ color: "var(--sk-fg-dim)" }}>
              {isEn
                ? "Model FDV, vesting unlocks & halving eras interactively."
                : "Simulasi FDV, jadwal unlock vesting & era Halving secara live."}
            </span>
          </h1>

          <p className="mt-4 max-w-[640px] text-[14.5px] leading-[1.68]" style={{ color: "var(--sk-fg-muted)" }}>
            {isEn
              ? "Experiment with supply caps, TGE circulating percentages, cliff & vesting durations, and shared-pool Halving curves inspired by real Web3 products like DOM."
              : "Uji skenario suplai tetap, persentase TGE, masa cliff & vesting linear, hingga pembagian pool era Halving yang dipakai produk Web3 nyata seperti DOM."}
          </p>

          {/* 1-Click Presets */}
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="font-geist-mono text-[10.5px] uppercase tracking-[0.1em]" style={{ color: "var(--sk-fg-dim)" }}>
              {isEn ? "Presets:" : "Preset Model:"}
            </span>
            {PRESETS.map((p) => {
              const isAct = activePreset === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => applyPreset(p)}
                  className="sk-press rounded-full border px-3.5 py-1.5 font-geist-mono text-[11px] font-medium transition"
                  style={{
                    borderColor: isAct ? "var(--sk-fg-strong)" : "var(--sk-line)",
                    backgroundColor: isAct ? "var(--sk-btn-primary-bg)" : "var(--sk-surface)",
                    color: isAct ? "var(--sk-btn-primary-fg)" : "var(--sk-fg)",
                  }}
                >
                  {p.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* Top 4 Live Metric Snapshots */}
        <section className="mt-8">
          <div className="sk-card overflow-hidden rounded-[20px] p-2">
            <div
              className="grid grid-cols-2 divide-y overflow-hidden rounded-[14px] border sm:grid-cols-4 sm:divide-x sm:divide-y-0"
              style={{ borderColor: "var(--sk-line)", backgroundColor: "var(--sk-bg)" }}
            >
              <div className="p-4 sm:p-5">
                <div className="font-geist-mono text-[10px] uppercase tracking-[0.1em]" style={{ color: "var(--sk-fg-dim)" }}>
                  FULLY DILUTED (FDV)
                </div>
                <div className="font-geist-mono mt-2 text-[22px] font-semibold tabular-nums" style={{ color: "var(--sk-fg-strong)" }}>
                  {fmtMoney(metrics.fdv)}
                </div>
              </div>
              <div className="p-4 sm:p-5" style={{ borderColor: "var(--sk-line)" }}>
                <div className="font-geist-mono text-[10px] uppercase tracking-[0.1em]" style={{ color: "var(--sk-fg-dim)" }}>
                  TGE MARKET CAP ({tgePct}%)
                </div>
                <div className="font-geist-mono mt-2 text-[22px] font-semibold tabular-nums" style={{ color: "var(--sk-fg-strong)" }}>
                  {fmtMoney(metrics.initialMcap)}
                </div>
              </div>
              <div className="p-4 sm:p-5" style={{ borderColor: "var(--sk-line)" }}>
                <div className="font-geist-mono text-[10px] uppercase tracking-[0.1em]" style={{ color: "var(--sk-fg-dim)" }}>
                  ERA 1 HALVING POOL
                </div>
                <div className="font-geist-mono mt-2 text-[22px] font-semibold tabular-nums" style={{ color: "var(--sk-fg-strong)" }}>
                  {fmtCompact(metrics.era1Tokens)}
                </div>
              </div>
              <div className="p-4 sm:p-5" style={{ borderColor: "var(--sk-line)" }}>
                <div className="font-geist-mono text-[10px] uppercase tracking-[0.1em]" style={{ color: "var(--sk-fg-dim)" }}>
                  FULL UNLOCK HORIZON
                </div>
                <div className="font-geist-mono mt-2 text-[22px] font-semibold tabular-nums" style={{ color: "var(--sk-fg-strong)" }}>
                  {metrics.totalMonths} {isEn ? "Mo" : "Bln"}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Parameters Controls + Interactive SVG Unlock Chart */}
        <section className="mt-5 grid gap-5 lg:grid-cols-12">
          {/* Controls Bento */}
          <div className="sk-card overflow-hidden rounded-[20px] p-2 lg:col-span-5">
            <div
              className="flex h-full flex-col justify-between space-y-5 rounded-[14px] border p-5 sm:p-6"
              style={{ borderColor: "var(--sk-line)", backgroundColor: "var(--sk-bg)" }}
            >
              <div className="flex items-center gap-2 font-geist-mono text-[11px] uppercase tracking-[0.12em]" style={{ color: "var(--sk-fg-dim)" }}>
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span>{isEn ? "PARAMETERS" : "PARAMETER SIMULASI"}</span>
              </div>

              <div className="space-y-4">
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="block">
                    <span className="font-geist-mono mb-1.5 block text-[10px] uppercase tracking-[0.1em]" style={{ color: "var(--sk-fg-dim)" }}>
                      MAX SUPPLY
                    </span>
                    <input
                      type="number"
                      min={1}
                      step={1000000}
                      value={supply}
                      onChange={(e) => {
                        setActivePreset("custom");
                        setSupply(Number(e.target.value) || 0);
                      }}
                      className="font-geist-mono w-full rounded-[10px] border px-3 py-2 text-[13px] outline-none"
                      style={{
                        borderColor: "var(--sk-line-strong)",
                        backgroundColor: "var(--sk-surface)",
                        color: "var(--sk-fg-strong)",
                      }}
                    />
                  </label>

                  <label className="block">
                    <span className="font-geist-mono mb-1.5 block text-[10px] uppercase tracking-[0.1em]" style={{ color: "var(--sk-fg-dim)" }}>
                      TOKEN PRICE (USD)
                    </span>
                    <input
                      type="number"
                      min={0}
                      step={0.001}
                      value={price}
                      onChange={(e) => {
                        setActivePreset("custom");
                        setPrice(Number(e.target.value) || 0);
                      }}
                      className="font-geist-mono w-full rounded-[10px] border px-3 py-2 text-[13px] outline-none"
                      style={{
                        borderColor: "var(--sk-line-strong)",
                        backgroundColor: "var(--sk-surface)",
                        color: "var(--sk-fg-strong)",
                      }}
                    />
                  </label>
                </div>

                <div>
                  <div className="mb-1.5 flex justify-between font-geist-mono text-[10.5px]">
                    <span style={{ color: "var(--sk-fg-dim)" }}>TGE CIRCULATING UNLOCK</span>
                    <span style={{ color: "var(--sk-fg-strong)" }}>{tgePct}% ({fmtCompact(metrics.tgeTokens)})</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={60}
                    value={tgePct}
                    onChange={(e) => {
                      setActivePreset("custom");
                      setTgePct(Number(e.target.value));
                    }}
                    className="w-full accent-white"
                  />
                </div>

                <div>
                  <div className="mb-1.5 flex justify-between font-geist-mono text-[10.5px]">
                    <span style={{ color: "var(--sk-fg-dim)" }}>CLIFF PERIOD</span>
                    <span style={{ color: "var(--sk-fg-strong)" }}>{cliffMonths} {isEn ? "Months" : "Bulan"}</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={18}
                    value={cliffMonths}
                    onChange={(e) => {
                      setActivePreset("custom");
                      setCliffMonths(Number(e.target.value));
                    }}
                    className="w-full accent-white"
                  />
                </div>

                <div>
                  <div className="mb-1.5 flex justify-between font-geist-mono text-[10.5px]">
                    <span style={{ color: "var(--sk-fg-dim)" }}>LINEAR VESTING</span>
                    <span style={{ color: "var(--sk-fg-strong)" }}>{vestingMonths} {isEn ? "Months" : "Bulan"}</span>
                  </div>
                  <input
                    type="range"
                    min={6}
                    max={60}
                    step={6}
                    value={vestingMonths}
                    onChange={(e) => {
                      setActivePreset("custom");
                      setVestingMonths(Number(e.target.value));
                    }}
                    className="w-full accent-white"
                  />
                </div>

                <div>
                  <div className="mb-2 flex justify-between font-geist-mono text-[10.5px]">
                    <span style={{ color: "var(--sk-fg-dim)" }}>HALVING ERAS</span>
                    <span style={{ color: "var(--sk-fg-strong)" }}>{eras} Eras</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {[4, 6, 8].map((count) => {
                      const active = eras === count;
                      return (
                        <button
                          key={count}
                          type="button"
                          onClick={() => {
                            setActivePreset("custom");
                            setEras(count);
                          }}
                          className="sk-press rounded-[10px] border py-1.5 font-geist-mono text-[11.5px] font-medium transition"
                          style={{
                            borderColor: active ? "var(--sk-fg-strong)" : "var(--sk-line)",
                            backgroundColor: active ? "var(--sk-btn-primary-bg)" : "var(--sk-surface)",
                            color: active ? "var(--sk-btn-primary-fg)" : "var(--sk-fg)",
                          }}
                        >
                          {count} Eras
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Monochrome Circulating Supply SVG Curve */}
          <div className="sk-card overflow-hidden rounded-[20px] p-2 lg:col-span-7">
            <div
              className="flex h-full flex-col justify-between rounded-[14px] border p-5 sm:p-6"
              style={{ borderColor: "var(--sk-line)", backgroundColor: "var(--sk-bg)" }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="font-geist-mono text-[10.5px] uppercase tracking-[0.12em]" style={{ color: "var(--sk-fg-dim)" }}>
                    CIRCULATING UNLOCK TRAJECTORY
                  </div>
                  <h2 className="mt-1 text-[18px] font-semibold tracking-tight" style={{ color: "var(--sk-fg-strong)" }}>
                    {isEn ? "0% to 100% Token Release Curve" : "Kurva Rilis Suplai (0% - 100%)"}
                  </h2>
                </div>
                <span className="font-geist-mono rounded-full border px-3 py-1 text-[10.5px]" style={{ borderColor: "var(--sk-line)", color: "var(--sk-fg-muted)" }}>
                  TGE {tgePct}% · {metrics.totalMonths}M
                </span>
              </div>

              <div className="mt-5 overflow-hidden rounded-[12px] border p-3 sm:p-4" style={{ borderColor: "var(--sk-line)", backgroundColor: "var(--sk-surface)" }}>
                <svg viewBox={`0 0 ${svgChart.w} ${svgChart.h}`} className="h-auto w-full">
                  {[0.25, 0.5, 0.75, 1].map((lvl) => {
                    const y = svgChart.padY + svgChart.innerH * (1 - lvl);
                    return (
                      <line
                        key={lvl}
                        x1={svgChart.padX}
                        y1={y}
                        x2={svgChart.w - svgChart.padX}
                        y2={y}
                        stroke="var(--sk-line)"
                        strokeDasharray="3 4"
                      />
                    );
                  })}
                  <path d={svgChart.areaD} fill="currentColor" opacity="0.08" />
                  <path
                    d={svgChart.lineD}
                    fill="none"
                    stroke="var(--sk-fg-strong)"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {svgChart.pts.map((pt, idx) => (
                    <g key={idx}>
                      <circle cx={pt.x} cy={pt.y} r="3" fill="var(--sk-fg-strong)" />
                      {idx % 3 === 0 && (
                        <text
                          x={pt.x}
                          y={svgChart.h - 2}
                          textAnchor="middle"
                          fill="var(--sk-fg-dim)"
                          fontSize="9"
                          className="font-geist-mono"
                        >
                          M{pt.month}
                        </text>
                      )}
                    </g>
                  ))}
                </svg>
              </div>

              <p className="font-geist-mono mt-4 text-[11px] leading-relaxed" style={{ color: "var(--sk-fg-dim)" }}>
                {isEn
                  ? `TGE unlocks ${fmtCompact(metrics.tgeTokens)} tokens (${fmtMoney(metrics.initialMcap)}). Remaining ${(100 - tgePct)}% releases linearly after a ${cliffMonths}-month cliff over ${vestingMonths} months.`
                  : `Saat TGE terbuka ${fmtCompact(metrics.tgeTokens)} token (${fmtMoney(metrics.initialMcap)}). Sisa ${(100 - tgePct)}% rilis bertahap setelah cliff ${cliffMonths} bulan selama ${vestingMonths} bulan.`}
              </p>
            </div>
          </div>
        </section>

        {/* Halving Era Breakdown Table */}
        <section className="mt-5">
          <div className="sk-card overflow-hidden rounded-[20px] p-2">
            <div className="overflow-x-auto rounded-[14px] border" style={{ borderColor: "var(--sk-line)", backgroundColor: "var(--sk-bg)" }}>
              <div className="border-b px-5 py-4" style={{ borderColor: "var(--sk-line)" }}>
                <div className="font-geist-mono text-[10.5px] uppercase tracking-[0.12em]" style={{ color: "var(--sk-fg-dim)" }}>
                  SHARED-POOL HALVING SCHEDULE ({eras} ERAS · 50% STEP DECAY)
                </div>
              </div>
              <table className="w-full min-w-[600px] border-collapse text-left">
                <thead>
                  <tr className="border-b font-geist-mono text-[10px] uppercase tracking-[0.08em]" style={{ borderColor: "var(--sk-line)", backgroundColor: "var(--sk-surface)", color: "var(--sk-fg-dim)" }}>
                    <th className="px-5 py-3">ERA</th>
                    <th className="px-5 py-3">POOL SHARE</th>
                    <th className="px-5 py-3">TOKENS IN ERA</th>
                    <th className="px-5 py-3">ERA VALUATION (@ PRICE)</th>
                    <th className="px-5 py-3">CUMULATIVE SUPPLY</th>
                  </tr>
                </thead>
                <tbody>
                  {metrics.eraRows.map((row) => (
                    <tr key={row.era} className="border-b text-[13.5px]" style={{ borderColor: "var(--sk-line)" }}>
                      <td className="font-geist-mono px-5 py-3.5 font-semibold" style={{ color: "var(--sk-fg-strong)" }}>
                        Era {row.era}
                      </td>
                      <td className="font-geist-mono px-5 py-3.5" style={{ color: "var(--sk-fg-muted)" }}>
                        {row.sharePct.toFixed(2)}%
                      </td>
                      <td className="font-geist-mono px-5 py-3.5 font-medium" style={{ color: "var(--sk-fg-strong)" }}>
                        {fmtCompact(row.poolTokens)}
                      </td>
                      <td className="font-geist-mono px-5 py-3.5" style={{ color: "var(--sk-fg-muted)" }}>
                        {fmtMoney(row.poolTokens * price)}
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="h-1.5 w-24 overflow-hidden rounded-full" style={{ backgroundColor: "var(--sk-surface)" }}>
                            <div
                              className="h-full rounded-full"
                              style={{
                                width: `${row.cumulativePct.toFixed(2)}%`,
                                backgroundColor: "var(--sk-fg-strong)",
                              }}
                            />
                          </div>
                          <span className="font-geist-mono text-[11.5px]" style={{ color: "var(--sk-fg-dim)" }}>
                            {row.cumulativePct.toFixed(1)}%
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
