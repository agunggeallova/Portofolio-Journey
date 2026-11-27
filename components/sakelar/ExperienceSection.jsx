"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, BookOpen, CheckCircle2, Sparkles } from "lucide-react";
import { Reveal, StaggerContainer, StaggerItem } from "./Reveal";
import { useLanguage } from "../../lib/LanguageContext";

const ROLES_DATA = {
  id: [
    {
      id: "plubit-dom",
      active: true,
      period: "2025 - SEKARANG",
      org: "PLUBIT & Dungeon of Miners",
      role: "Product & Exchange Operations",
      logo: "/logos/projects/plubit.webp",
      desc: "Pegang pengembangan produk dan operasional harian crypto exchange dari nol: setup white-label, konfigurasi platform & aplikasi, UI/UX, testing fitur sebelum rilis, Broker Panel, operasional Market Maker, serta ekosistem GameFi DOM.",
      tags: ["Exchange Ops", "Product", "UI/UX", "White Label", "Market Maker"],
    },
    {
      id: "prasaga",
      active: false,
      period: "FEB 2025 - JUL 2026",
      org: "PraSaga Foundation",
      role: "Community Growth (Indonesia)",
      logo: "/logos/projects/prasaga.webp",
      desc: "Bawa growth komunitas untuk market Indonesia lewat campaign lokal, partnership strategis, AMA, event komunitas, dan kolaborasi lintas ekosistem Web3.",
      tags: ["Community Growth", "Indonesia Market", "Partnerships", "Campaigns"],
    },
    {
      id: "safle",
      active: false,
      period: "AUG 2024 - FEB 2025",
      org: "Safle",
      role: "Community Moderator",
      logo: "/logos/projects/safle.webp",
      desc: "Jaga obrolan komunitas tetap sehat dan informatif, bantu onboarding user baru, sekaligus terusin feedback pengguna langsung ke tim produk.",
      tags: ["Community Ops", "User Support", "Web3 Identity"],
    },
    {
      id: "krystal",
      active: false,
      period: "APR 2023 - FEB 2025",
      org: "Krystal Wallet",
      role: "DeFi Advocate",
      logo: "/logos/projects/krystal-wallet.webp",
      desc: "Ngenalin multi-chain DeFi wallet ke user baru lewat edukasi fitur swap & staking, panduan praktis, dan interaksi aktif di komunitas.",
      tags: ["DeFi Wallet", "Advocacy", "User Onboarding", "Education"],
    },
    {
      id: "research",
      active: false,
      period: "JAN 2023 - FEB 2025",
      org: "Cryptoiz Research & InCrypto School",
      role: "Web3 Research Author",
      logo: null,
      desc: "Nulis riset mendalam dan materi edukasi seputar DeFi, ZK-Rollup, Layer 1 sampai Layer 3, dan bedah protokol blockchain dengan bahasa yang enak dibaca.",
      tags: ["Protocol Research", "DeFi", "ZK-Rollup", "Technical Writing"],
    },
    {
      id: "early-web3",
      active: false,
      period: "2017 - 2023",
      org: "Early Web3, TALAXEUM, Larix & Channels",
      role: "Early Explorer & Community Manager",
      logo: null,
      logoStack: [
        "/logos/projects/talaxeum.webp",
        "/logos/projects/larix.webp",
        "/logos/projects/channels-finance.webp",
      ],
      desc: "Mulai terjun ke dunia Web3 sejak 2017-2018 lewat eksplorasi on-chain dan komunitas, lalu lanjut ngelola serta nge-grow komunitas di berbagai protokol DeFi.",
      tags: ["Early Web3", "DeFi", "Community Management", "Solana & EVM"],
    },
  ],
  en: [
    {
      id: "plubit-dom",
      active: true,
      period: "2025 - PRESENT",
      org: "PLUBIT & Dungeon of Miners",
      role: "Product & Exchange Operations",
      logo: "/logos/projects/plubit.webp",
      desc: "Managing end-to-end crypto exchange product and daily operations: white-label setup, platform & app configuration, UI/UX, pre-release QA testing, Broker Panel, Market Maker ops, alongside the DOM GameFi ecosystem.",
      tags: ["Exchange Ops", "Product", "UI/UX", "White Label", "Market Maker"],
    },
    {
      id: "prasaga",
      active: false,
      period: "FEB 2025 - JUL 2026",
      org: "PraSaga Foundation",
      role: "Community Growth (Indonesia)",
      logo: "/logos/projects/prasaga.webp",
      desc: "Led community growth for the Indonesian market through localized campaigns, strategic partnerships, AMAs, community events, and cross-ecosystem collaborations.",
      tags: ["Community Growth", "Indonesia Market", "Partnerships", "Campaigns"],
    },
    {
      id: "safle",
      active: false,
      period: "AUG 2024 - FEB 2025",
      org: "Safle",
      role: "Community Moderator",
      logo: "/logos/projects/safle.webp",
      desc: "Kept community discussions healthy and helpful, guided user onboarding, and relayed actionable product feedback directly to the core team.",
      tags: ["Community Ops", "User Support", "Web3 Identity"],
    },
    {
      id: "krystal",
      active: false,
      period: "APR 2023 - FEB 2025",
      org: "Krystal Wallet",
      role: "DeFi Advocate",
      logo: "/logos/projects/krystal-wallet.webp",
      desc: "Connected a multi-chain DeFi wallet with new users through hands-on swap & staking education, practical guides, and active community advocacy.",
      tags: ["DeFi Wallet", "Advocacy", "User Onboarding", "Education"],
    },
    {
      id: "research",
      active: false,
      period: "JAN 2023 - FEB 2025",
      org: "Cryptoiz Research & InCrypto School",
      role: "Web3 Research Author",
      logo: null,
      desc: "Published protocol deep-dives and accessible educational guides covering DeFi, ZK-Rollups, Layer 1 to Layer 3, and blockchain infrastructure.",
      tags: ["Protocol Research", "DeFi", "ZK-Rollup", "Technical Writing"],
    },
    {
      id: "early-web3",
      active: false,
      period: "2017 - 2023",
      org: "Early Web3, TALAXEUM, Larix & Channels",
      role: "Early Explorer & Community Manager",
      logo: null,
      logoStack: [
        "/logos/projects/talaxeum.webp",
        "/logos/projects/larix.webp",
        "/logos/projects/channels-finance.webp",
      ],
      desc: "Entered Web3 in 2017-2018 exploring on-chain ecosystems across market cycles, then managed and grew communities across multiple DeFi protocols.",
      tags: ["Early Web3", "DeFi", "Community Management", "Solana & EVM"],
    },
  ],
};

const COLLAB_MODELS = {
  id: [
    {
      title: "Product & Exchange Ops",
      desc: "Setup white-label, QA alur produk, konfigurasi platform, dan operasional harian.",
    },
    {
      title: "Website & UI/UX Modern",
      desc: "Garap landing page, web platform bisnis, atau antarmuka DApp yang cepat dan rapi.",
    },
    {
      title: "Ecosystem Growth & Riset",
      desc: "Ekspansi market Indonesia, partnership komunitas, campaign, dan edukasi protokol.",
    },
  ],
  en: [
    {
      title: "Product & Exchange Ops",
      desc: "White-label setup, pre-release product QA, platform config, and daily operations.",
    },
    {
      title: "Modern Web & UI/UX",
      desc: "Fast, responsive landing pages, business platforms, and clean DApp interfaces.",
    },
    {
      title: "Ecosystem Growth & Research",
      desc: "Indonesian market expansion, community partnerships, campaigns, and protocol guides.",
    },
  ],
};

export default function ExperienceSection() {
  const { lang } = useLanguage();
  const roles = ROLES_DATA[lang] || ROLES_DATA.id;
  const models = COLLAB_MODELS[lang] || COLLAB_MODELS.id;

  return (
    <section
      id="experience"
      className="scroll-mt-20 border-b py-16 sm:py-[130px]"
      style={{ borderColor: "var(--sk-line)" }}
    >
      <div className="sk-container">
        {/* Editorial Split Header + Experience Highlights */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <span
              className="font-geist-mono inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.14em]"
              style={{ color: "var(--sk-fg-dim)" }}
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: "var(--sk-fg)" }}
              />
              {lang === "en" ? "CAREER TRACK · 2017 TO PRESENT" : "PERJALANAN KARIER · 2017 SAMPAI SEKARANG"}
            </span>

            <h2
              className="mt-4 font-medium tracking-[-0.04em]"
              style={{
                fontSize: "clamp(30px, 3.8vw, 48px)",
                lineHeight: 1.1,
                color: "var(--sk-fg-strong)",
              }}
            >
              {lang === "en" ? (
                <>
                  Eight years in Web3,
                  <span className="block" style={{ color: "var(--sk-fg-dim)" }}>
                    tested across real products.
                  </span>
                </>
              ) : (
                <>
                  Delapan tahun di Web3,
                  <span className="block" style={{ color: "var(--sk-fg-dim)" }}>
                    teruji di berbagai produk nyata.
                  </span>
                </>
              )}
            </h2>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <p
              className="text-[14.5px] leading-[1.7] sm:text-[15px]"
              style={{ color: "var(--sk-fg-muted)" }}
            >
              {lang === "en"
                ? "Started exploring blockchain ecosystems in 2017-2018 and grew from community & protocol research into full product and exchange operations."
                : "Terjun ke dunia Web3 sejak 2017-2018 dan terus berkembang dari komunitas & riset protokol sampai pegang langsung produk serta operasional exchange."}
            </p>
          </Reveal>
        </div>

        {/* Modern Vertical Spine + Double-Bezel Specular Timeline Cards */}
        <div className="relative mt-12">
          {/* Vertical Timeline Rail (Desktop & Tablet) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-6 left-[19px] top-6 hidden w-px sm:block"
            style={{
              background:
                "linear-gradient(to bottom, var(--sk-fg-strong) 0%, var(--sk-line-strong) 25%, var(--sk-line) 88%, transparent 100%)",
            }}
          />

          <StaggerContainer className="grid gap-4 sm:gap-5" stagger={0.06}>
            {roles.map((item) => (
              <StaggerItem key={item.id}>
                <div className="relative sm:pl-14">
                  {/* Timeline Node Indicator */}
                  <span
                    aria-hidden="true"
                    className="absolute left-[11px] top-7 hidden h-[17px] w-[17px] items-center justify-center rounded-full border sm:flex"
                    style={{
                      borderColor: item.active ? "var(--sk-fg-strong)" : "var(--sk-line-strong)",
                      backgroundColor: "var(--sk-bg)",
                    }}
                  >
                    <span
                      className={`h-[7px] w-[7px] rounded-full ${item.active ? "pulse-dot" : ""}`}
                      style={{
                        backgroundColor: item.active ? "var(--sk-fg-strong)" : "var(--sk-fg-dim)",
                      }}
                    />
                  </span>

                  {/* Double-Bezel Specular Role Card */}
                  <motion.article
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.22 }}
                    className="sk-card group overflow-hidden rounded-[20px] p-2"
                  >
                    <div
                      className="rounded-[14px] border p-5 sm:p-6"
                      style={{
                        borderColor: item.active ? "var(--sk-line-strong)" : "var(--sk-line)",
                        backgroundColor: "var(--sk-bg)",
                      }}
                    >
                      {/* Card Header: Logo Emblem + Org/Role + Period Pill */}
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                        <div className="flex items-start gap-3.5">
                          {/* Official Project Logo or Stacked Multi-Logo Emblem */}
                          {item.logo ? (
                            <span
                              className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-[12px] border p-1.5"
                              style={{
                                borderColor: "var(--sk-line-strong)",
                                backgroundColor: "var(--sk-surface)",
                              }}
                            >
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={item.logo}
                                alt={item.org}
                                loading="lazy"
                                className="h-full w-full rounded-[8px] object-contain"
                              />
                            </span>
                          ) : item.logoStack ? (
                            <div className="flex shrink-0 -space-x-2 pt-0.5">
                              {item.logoStack.map((src, idx) => (
                                <span
                                  key={src}
                                  style={{
                                    zIndex: 3 - idx,
                                    borderColor: "var(--sk-line-strong)",
                                    backgroundColor: "var(--sk-surface)",
                                  }}
                                  className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border p-1.5 shadow-sm"
                                >
                                  {/* eslint-disable-next-line @next/next/no-img-element */}
                                  <img
                                    src={src}
                                    alt=""
                                    loading="lazy"
                                    className="h-full w-full rounded-full object-contain"
                                  />
                                </span>
                              ))}
                            </div>
                          ) : (
                            <span
                              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] border"
                              style={{
                                borderColor: "var(--sk-line-strong)",
                                backgroundColor: "var(--sk-surface)",
                                color: "var(--sk-fg-strong)",
                              }}
                            >
                              <BookOpen className="h-[18px] w-[18px]" />
                            </span>
                          )}

                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <h3
                                className="text-[17px] font-semibold tracking-[-0.02em] sm:text-[18.5px]"
                                style={{ color: "var(--sk-fg-strong)" }}
                              >
                                {item.org}
                              </h3>
                              {item.active && (
                                <span
                                  className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-geist-mono text-[9.5px] font-semibold uppercase tracking-wider"
                                  style={{
                                    borderColor: "var(--sk-line-strong)",
                                    backgroundColor: "var(--sk-surface)",
                                    color: "var(--sk-fg-strong)",
                                  }}
                                >
                                  <span
                                    className="h-1.5 w-1.5 rounded-full pulse-dot"
                                    style={{ backgroundColor: "var(--sk-fg-strong)" }}
                                  />
                                  {lang === "en" ? "CURRENT" : "AKTIF"}
                                </span>
                              )}
                            </div>

                            <div
                              className="mt-0.5 text-[13.5px] font-medium"
                              style={{ color: "var(--sk-fg-muted)" }}
                            >
                              {item.role}
                            </div>
                          </div>
                        </div>

                        {/* Period Badge */}
                        <span
                          className="font-geist-mono self-start rounded-full border px-3 py-1 text-[10.5px] tracking-wider shrink-0"
                          style={{
                            borderColor: "var(--sk-line)",
                            backgroundColor: "var(--sk-surface)",
                            color: "var(--sk-fg-dim)",
                          }}
                        >
                          {item.period}
                        </span>
                      </div>

                      {/* Description */}
                      <p
                        className="mt-4 text-[14px] leading-[1.72]"
                        style={{ color: "var(--sk-fg-muted)" }}
                      >
                        {item.desc}
                      </p>

                      {/* Domain Skill Tags */}
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="font-geist-mono rounded-full border px-2.5 py-0.5 text-[10.5px]"
                            style={{
                              borderColor: "var(--sk-line)",
                              backgroundColor: "var(--sk-surface)",
                              color: "var(--sk-fg-muted)",
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.article>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>

        {/* Bottom 3-Column Collaboration Services Strip */}
        <Reveal delay={0.14} className="mt-12">
          <div className="sk-card rounded-[22px] p-2.5">
            <div
              className="rounded-[16px] border p-6 sm:p-7"
              style={{
                borderColor: "var(--sk-line)",
                backgroundColor: "var(--sk-bg)",
              }}
            >
              <div className="flex flex-col justify-between gap-4 border-b pb-5 sm:flex-row sm:items-center" style={{ borderColor: "var(--sk-line)" }}>
                <div className="flex items-center gap-2.5">
                  <Sparkles className="h-4 w-4" style={{ color: "var(--sk-fg-strong)" }} />
                  <span
                    className="text-[15px] font-semibold tracking-tight"
                    style={{ color: "var(--sk-fg-strong)" }}
                  >
                    {lang === "en"
                      ? "Available for Freelance, Advisory & Remote Roles"
                      : "Terbuka buat Freelance, Advisory & Remote Role"}
                  </span>
                </div>

                <a
                  href="#contact"
                  className="sk-press group inline-flex items-center gap-1.5 self-start rounded-full px-4 py-2 text-[12.5px] font-semibold transition hover:opacity-90 sm:self-auto"
                  style={{
                    backgroundColor: "var(--sk-btn-primary-bg)",
                    color: "var(--sk-btn-primary-fg)",
                  }}
                >
                  <span>{lang === "en" ? "Start a Conversation" : "Ajak Kolaborasi"}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>

              <div className="mt-5 grid gap-4 md:grid-cols-3">
                {models.map((m) => (
                  <div
                    key={m.title}
                    className="rounded-[14px] border p-4"
                    style={{
                      borderColor: "var(--sk-line)",
                      backgroundColor: "var(--sk-surface)",
                    }}
                  >
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" style={{ color: "var(--sk-fg-strong)" }} />
                      <h4
                        className="text-[14px] font-semibold tracking-tight"
                        style={{ color: "var(--sk-fg-strong)" }}
                      >
                        {m.title}
                      </h4>
                    </div>
                    <p
                      className="mt-2 text-[13px] leading-[1.65]"
                      style={{ color: "var(--sk-fg-muted)" }}
                    >
                      {m.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
