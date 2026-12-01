"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { MapPin, Sparkles, Terminal, Image as ImageIcon, Plus, ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { useLanguage } from "../../lib/LanguageContext";
import { translations } from "../../lib/translations";
import { site } from "../../lib/site";

function AnimatedStat({ value, label }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const match = String(value).match(/^(\d+)(.*)$/);
  const target = match ? Number(match[1]) : 0;
  const suffix = match ? match[2] : "";
  const startFrom = target > 1900 ? 2000 : 0;

  const [displayNum, setDisplayNum] = useState(startFrom);
  const [runKey, setRunKey] = useState(0);
  const animatingRef = useRef(false);

  useEffect(() => {
    if (!inView) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;
    const duration = 1500;
    const startTime = performance.now();
    animatingRef.current = true;

    const tick = (now) => {
      if (prefersReduced) {
        setDisplayNum(target);
        animatingRef.current = false;
        return;
      }
      const elapsed = now - startTime;
      const p = Math.min(1, elapsed / duration);
      // Smooth easeOutExpo curve
      const eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
      const current = Math.round(startFrom + (target - startFrom) * eased);
      setDisplayNum(current);

      if (p < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        animatingRef.current = false;
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      animatingRef.current = false;
    };
  }, [inView, target, startFrom, runKey]);

  const handleReplay = () => {
    if (!animatingRef.current && inView) {
      setRunKey((k) => k + 1);
    }
  };

  return (
    <div
      ref={ref}
      onMouseEnter={handleReplay}
      className="group cursor-default p-4 transition-colors hover:bg-white/[0.02] sm:p-5"
      style={{ borderColor: "var(--sk-line)" }}
    >
      <dd
        className="flex items-baseline text-[24px] font-semibold tracking-[-0.03em] tabular-nums sm:text-[32px]"
        style={{ color: "var(--sk-fg-strong)" }}
      >
        <span>{displayNum}</span>
        {suffix && (
          <span
            className="ml-0.5 transition-transform duration-300 group-hover:-translate-y-0.5"
            style={{ color: "var(--sk-fg-muted)" }}
          >
            {suffix}
          </span>
        )}
      </dd>
      <dt
        className="mt-1 text-[11px] font-medium sm:text-[12px]"
        style={{ color: "var(--sk-fg-dim)" }}
      >
        {label}
      </dt>
    </div>
  );
}

export default function AboutPortrait() {
  const { lang } = useLanguage();
  const t = translations[lang]?.about || translations.id.about;
  const [viewMode, setViewMode] = useState("photo"); // "photo" | "json"
  const [openPanel, setOpenPanel] = useState(0);

  // Subtle 3D tilt spring for Bagas's real portrait card
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [5, -5]), {
    stiffness: 200,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-5, 5]), {
    stiffness: 200,
    damping: 24,
  });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <section
      id="about"
      className="scroll-mt-20 border-b py-16 sm:py-[130px]"
      style={{ borderColor: "var(--sk-line)" }}
    >
      <div className="sk-container">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Authentic Bio + Pillars + Stats */}
          <div className="lg:col-span-7">
            <Reveal>
              <span
                className="font-geist-mono inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.14em]"
                style={{ color: "var(--sk-fg-dim)" }}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: "var(--sk-fg)" }}
                />
                {t.eyebrow}
              </span>

              <h2
                className="mt-4 font-medium tracking-[-0.04em]"
                style={{
                  fontSize: "clamp(30px, 3.6vw, 47px)",
                  lineHeight: 1.13,
                  color: "var(--sk-fg-strong)",
                }}
              >
                {t.headingPre}
                <span>{t.headingHighlight}</span>
                <span className="block" style={{ color: "var(--sk-fg-dim)" }}>
                  {t.headingPost}
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <div
                className="mt-5 space-y-4 text-[14.5px] leading-[1.75] sm:mt-6 sm:text-[15px]"
                style={{ color: "var(--sk-fg-muted)" }}
              >
                {t.lead.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
              <p
                className="font-geist-mono mt-6 text-[11px] uppercase tracking-[0.18em]"
                style={{ color: "var(--sk-fg)" }}
              >
                {t.tagline}
              </p>
            </Reveal>

            {/* Focus Pillars */}
            <Reveal delay={0.14}>
              <div className="mt-6 flex flex-wrap gap-2">
                {t.pillars.map((pill) => (
                  <span
                    key={pill.label}
                    className="rounded-full border px-3 py-1.5 font-geist-mono text-[11px] font-medium transition-colors sm:px-3.5 sm:text-[11.5px]"
                    style={{
                      borderColor: "var(--sk-line)",
                      backgroundColor: "var(--sk-surface)",
                      color: "var(--sk-fg)",
                    }}
                  >
                    {pill.label}
                  </span>
                ))}
              </div>
            </Reveal>

            {/* Hairline 3-Column Metrics */}
            <Reveal delay={0.2}>
              <dl
                className="sk-card mt-8 grid grid-cols-3 divide-x overflow-hidden rounded-[16px]"
                style={{
                  borderColor: "var(--sk-line)",
                }}
              >
                {t.stats.map((stat) => (
                  <AnimatedStat key={stat.label} value={stat.value} label={stat.label} />
                ))}
              </dl>
            </Reveal>
          </div>

          {/* Right Column: Bagas's REAL Portrait Card with 3D Tilt & Photo/JSON Toggle */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <Reveal delay={0.12}>
              <motion.div
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={{
                  rotateX,
                  rotateY,
                  transformStyle: "preserve-3d",
                }}
                className="sk-card relative overflow-hidden rounded-[22px] p-2"
              >
                {/* Window Header */}
                <div
                  className="flex items-center justify-between border-b px-4 py-3"
                  style={{ borderColor: "var(--sk-line)" }}
                >
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-current opacity-20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-current opacity-20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-current opacity-20" />
                    <span
                      className="font-geist-mono ml-2 text-[11px]"
                      style={{ color: "var(--sk-fg-dim)" }}
                    >
                      {viewMode === "photo" ? "bagas-ady-santoso.webp" : "profile.json"}
                    </span>
                  </div>

                  <div
                    className="inline-flex rounded-lg border p-0.5"
                    style={{
                      borderColor: "var(--sk-line)",
                      backgroundColor: "var(--sk-bg)",
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setViewMode("photo")}
                      className="inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors"
                      style={{
                        backgroundColor:
                          viewMode === "photo" ? "var(--sk-pill-active)" : "transparent",
                        color: viewMode === "photo" ? "var(--sk-fg-strong)" : "var(--sk-fg-dim)",
                      }}
                    >
                      <ImageIcon className="h-3 w-3" />
                      Foto
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode("json")}
                      className="inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors"
                      style={{
                        backgroundColor:
                          viewMode === "json" ? "var(--sk-pill-active)" : "transparent",
                        color: viewMode === "json" ? "var(--sk-fg-strong)" : "var(--sk-fg-dim)",
                      }}
                    >
                      <Terminal className="h-3 w-3" />
                      JSON
                    </button>
                  </div>
                </div>

                {viewMode === "photo" ? (
                  <div className="group relative aspect-[4/4.4] w-full overflow-hidden rounded-[14px] bg-[#0e1012]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/bagas-ady-santoso.webp"
                      alt="Foto Bagas Ady Santoso (0xbagas)"
                      className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />

                    <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                      <div>
                        <div className="text-[16px] font-semibold tracking-tight text-white">
                          {site.name}
                        </div>
                        <div className="mt-0.5 flex items-center gap-1.5 text-[12px] text-zinc-300">
                          <MapPin className="h-3 w-3 text-white" />
                          <span>Indonesia · Remote Worldwide</span>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-black/60 px-2.5 py-1 font-geist-mono text-[10px] font-medium text-white backdrop-blur-md">
                        <Sparkles className="h-3 w-3" />
                        0xbagas
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="aspect-[4/4.4] overflow-auto rounded-[14px] bg-[#111315] p-5 font-geist-mono text-[12.5px] leading-[1.75] text-[#d9dce1]">
                    <pre className="m-0 whitespace-pre-wrap">
                      <span className="text-[#949eac]">{"// identity & current focus"}</span>
                      {"\n{\n"}
                      {"  "}
                      <span className="text-[#9fcbea]">&quot;name&quot;</span>:{" "}
                      <span className="text-[#d9bd88]">&quot;{site.name}&quot;</span>,{"\n"}
                      {"  "}
                      <span className="text-[#9fcbea]">&quot;handle&quot;</span>:{" "}
                      <span className="text-[#d9bd88]">&quot;0xbagas&quot;</span>,{"\n"}
                      {"  "}
                      <span className="text-[#9fcbea]">&quot;role&quot;</span>:{" "}
                      <span className="text-[#d9bd88]">&quot;Web3 Product, Growth &amp; UI/UX&quot;</span>,{"\n"}
                      {"  "}
                      <span className="text-[#9fcbea]">&quot;location&quot;</span>:{" "}
                      <span className="text-[#d9bd88]">&quot;Indonesia (UTC+7)&quot;</span>,{"\n"}
                      {"  "}
                      <span className="text-[#9fcbea]">&quot;since&quot;</span>:{" "}
                      <span className="text-[#e4a0cb]">2017</span>,{"\n"}
                      {"  "}
                      <span className="text-[#9fcbea]">&quot;building&quot;</span>: [{"\n"}
                      {"    "}
                      <span className="text-[#d9bd88]">&quot;PLUBIT Exchange Ops&quot;</span>,{"\n"}
                      {"    "}
                      <span className="text-[#d9bd88]">&quot;Dungeon of Miners (DOM)&quot;</span>,{"\n"}
                      {"    "}
                      <span className="text-[#d9bd88]">&quot;PAIO Community&quot;</span>,{"\n"}
                      {"    "}
                      <span className="text-[#d9bd88]">&quot;3D AI Animation (@BagasAdy)&quot;</span>
                      {"\n  ],\n"}
                      {"  "}
                      <span className="text-[#9fcbea]">&quot;status&quot;</span>:{" "}
                      <span className="rounded bg-white/10 px-1.5 py-0.5 text-white">
                        &quot;open_for_collaboration&quot;
                      </span>
                      {"\n}"}
                    </pre>
                  </div>
                )}
              </motion.div>
            </Reveal>
          </div>
        </div>

        {/* 0xbagas 4 Expandable Journey & Story Panels (styled in Sakelar crisp bento cards) */}
        <Reveal delay={0.14} className="mt-16">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <span
              className="font-geist-mono text-[11px] uppercase tracking-[0.14em]"
              style={{ color: "var(--sk-fg-dim)" }}
            >
              {t.panelsHint}
            </span>
            <Link
              href="/cv"
              className="sk-press inline-flex items-center gap-1 rounded-full border px-3 py-1 font-geist-mono text-[10.5px] font-medium transition hover:opacity-85"
              style={{
                borderColor: "var(--sk-line-strong)",
                backgroundColor: "var(--sk-surface)",
                color: "var(--sk-fg)",
              }}
            >
              <span>{lang === "en" ? "View CV / PDF" : "Lihat CV / PDF"}</span>
              <ArrowUpRight className="h-3 w-3" />
            </Link>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {t.panels.map((panel, idx) => {
              const isOpen = openPanel === idx;
              return (
                <div
                  key={panel.title}
                  className="sk-card overflow-hidden rounded-[16px] transition-colors"
                  style={{
                    borderColor: isOpen ? "var(--sk-line-strong)" : "var(--sk-line)",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setOpenPanel(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-start justify-between gap-4 p-5 text-left"
                  >
                    <div>
                      <h3
                        className="text-[16px] font-semibold tracking-tight"
                        style={{ color: "var(--sk-fg-strong)" }}
                      >
                        {panel.title}
                      </h3>
                      <p
                        className="mt-1 text-[13px] leading-relaxed"
                        style={{ color: "var(--sk-fg-dim)" }}
                      >
                        {panel.summary}
                      </p>
                    </div>
                    <Plus
                      className={`mt-1 h-4 w-4 shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-45" : "rotate-0"
                      }`}
                      style={{ color: "var(--sk-fg)" }}
                    />
                  </button>

                  <div className="sk-faq-answer" data-open={isOpen ? "true" : "false"}>
                    <div className="sk-faq-answer-inner">
                      <div
                        className="space-y-3 border-t px-5 pb-5 pt-4 text-[13.5px] leading-[1.72]"
                        style={{
                          borderColor: "var(--sk-line)",
                          color: "var(--sk-fg-muted)",
                        }}
                      >
                        {panel.body.map((p, i) => (
                          <p key={i}>{p}</p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
