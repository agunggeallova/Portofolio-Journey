"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Printer, Sun, Moon, MapPin, Mail, Send } from "lucide-react";
import { useLanguage } from "../lib/LanguageContext";
import { useTheme } from "./sakelar/ThemeContext";
import BagasLogo from "./sakelar/BagasLogo";
import { translations } from "../lib/translations";
import { site, linkedinUrl, mediumUrl, telegramUrl, githubUrl, youtubeUrl } from "../lib/site";

const FEATURED_BUILDS = {
  id: [
    {
      name: "PLUBIT Crypto Exchange (plubit.io)",
      role: "Product & Exchange Operations (2025 - Sekarang)",
      detail:
        "Setup white-label exchange, UI/UX & konfigurasi Spot/Futures 150x/Grid/Copy Trading & aplikasi, pre-release QA, Broker Center, dan operasional Market Maker.",
      href: "/work/plubit",
    },
    {
      name: "Dungeon of Miners (DOM)",
      role: "Builder · Web, Staking, Mini App & Game (2025 - Sekarang)",
      detail:
        "Bangun Landing Page Website, Staking Website BEP-20, Frontend Telegram Mini App (Mine Vault, Quests, Referral, BSC Withdraw), dan Game Mini App arcade 'Primal Dragon Arena'.",
      href: "/work/dom",
    },
    {
      name: "Gayain Nusantara Platform (gayainnusantara.id)",
      role: "Solo Fullstack Next.js & UI/UX (2024 - 2025)",
      detail:
        "Bangun website travel lengkap dari nol memakai Next.js App Router: bilingual ID/EN, filter destinasi, katalog 4 lini layanan, detail itinerary, dan reservasi WhatsApp.",
      href: "/work/gayain",
    },
    {
      name: "PAIO Community & Partnerships",
      role: "Founder & Community Lead (2024 - Sekarang)",
      detail:
        "Komunitas Web3 yang fokus di eksplorasi ekosistem, kolaborasi campaign, dan partnership strategis antar project.",
      href: "/work/paio",
    },
    {
      name: "0xLab (Scanner & Market Terminal)",
      role: "Creator & Frontend Builder (2025)",
      detail:
        "Tool interaktif berbasis Next.js + Serverless API untuk risk check kontrak EVM (GoPlus + DexScreener) dan market terminal live.",
      href: "/lab/scanner",
    },
  ],
  en: [
    {
      name: "PLUBIT Crypto Exchange (plubit.io)",
      role: "Product & Exchange Operations (2025 - Present)",
      detail:
        "White-label exchange setup, UI/UX & Spot/150x Futures/Grid/Copy Trading app configuration, pre-release QA, Broker Center, and Market Maker operations.",
      href: "/work/plubit",
    },
    {
      name: "Dungeon of Miners (DOM)",
      role: "Builder · Web, Staking, Mini App & Game (2025 - Present)",
      detail:
        "Built the official Landing Page Website, BEP-20 Staking Website, Telegram Mini App frontend (Mine Vault, Quests, Referral, BSC Withdraw), and 'Primal Dragon Arena' 32-bit arcade game.",
      href: "/work/dom",
    },
    {
      name: "Gayain Nusantara Platform (gayainnusantara.id)",
      role: "Solo Fullstack Next.js & UI/UX (2024 - 2025)",
      detail:
        "Solo-built Next.js App Router travel platform featuring bilingual ID/EN switching, destination filters, 4 service catalogs, itinerary pages, and WhatsApp booking.",
      href: "/work/gayain",
    },
    {
      name: "PAIO Community & Partnerships",
      role: "Founder & Community Lead (2024 - Present)",
      detail:
        "Web3 community focused on ecosystem exploration, structured partner campaigns, and real user exposure.",
      href: "/work/paio",
    },
    {
      name: "0xLab (Scanner & Market Terminal)",
      role: "Creator & Frontend Builder (2025)",
      detail:
        "Next.js + Serverless API mini-apps combining EVM contract security checks (GoPlus + DexScreener) and live market terminal views.",
      href: "/lab/scanner",
    },
  ],
};

export default function CvView() {
  const { lang, setLang } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const isEn = lang === "en";
  const exp = translations[lang]?.experience || translations.id.experience;
  const caps = translations[lang]?.capabilities || translations.id.capabilities;
  const builds = FEATURED_BUILDS[lang] || FEATURED_BUILDS.id;

  return (
    <div
      className="min-h-screen pb-20"
      style={{ backgroundColor: "var(--sk-bg)", color: "var(--sk-fg)" }}
    >
      {/* Floating Dock (hidden automatically when printing PDF) */}
      <header className="print-hide sticky top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4">
        <div className="sk-floating-dock mx-auto flex h-[58px] max-w-[1000px] items-center justify-between gap-2 rounded-full px-3.5 sm:px-5">
          <div className="flex min-w-0 items-center gap-2 sm:gap-4">
            <BagasLogo size="sm" href="/" compactOnMobile />
            <span className="hidden h-4 w-px shrink-0 sm:inline-block" style={{ backgroundColor: "var(--sk-line)" }} />
            <Link
              href="/"
              aria-label={isEn ? "Back to Portfolio" : "Kembali ke Portofolio"}
              className="inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 text-[12px] font-medium opacity-85 transition-opacity hover:opacity-100 sm:h-auto sm:border-0 sm:px-0 sm:py-0 sm:text-[12.5px]"
              style={{ borderColor: "var(--sk-line)", color: "var(--sk-fg)" }}
            >
              <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden sm:inline">{isEn ? "Back to Portfolio" : "Kembali ke Portofolio"}</span>
            </Link>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="sk-press inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border"
              style={{
                borderColor: "var(--sk-line)",
                backgroundColor: "var(--sk-surface)",
                color: "var(--sk-fg)",
              }}
            >
              {theme === "dark" ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>
            <button
              type="button"
              onClick={() => setLang(isEn ? "id" : "en")}
              className="sk-press inline-flex h-8 shrink-0 items-center justify-center rounded-full border px-2.5 font-geist-mono text-[11px] font-semibold"
              style={{
                borderColor: "var(--sk-line)",
                backgroundColor: "var(--sk-surface)",
                color: "var(--sk-fg)",
              }}
            >
              {isEn ? "EN" : "ID"}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="sk-press inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3 text-[11.5px] font-semibold transition hover:opacity-90 sm:px-3.5"
              style={{
                backgroundColor: "var(--sk-btn-primary-bg)",
                color: "var(--sk-btn-primary-fg)",
              }}
            >
              <Printer className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden sm:inline">{isEn ? "Save PDF" : "Cetak / PDF"}</span>
              <span className="sm:hidden">PDF</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Resume Sheet */}
      <main className="mx-auto mt-8 max-w-[920px] px-4 sm:mt-12 sm:px-6">
        <div className="cv-sheet sk-card rounded-[24px] p-6 sm:p-10 md:p-12">
          {/* Header Block */}
          <div className="flex flex-col justify-between gap-6 border-b pb-8 sm:flex-row sm:items-end" style={{ borderColor: "var(--sk-line)" }}>
            <div>
              <div className="font-geist-mono inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.14em]" style={{ color: "var(--sk-fg-dim)" }}>
                <span>0xBAGAS · RESUME &amp; MEDIA KIT</span>
              </div>
              <h1 className="mt-2.5 text-[32px] font-semibold tracking-[-0.04em] sm:text-[42px]" style={{ color: "var(--sk-fg-strong)" }}>
                {site.name}
              </h1>
              <p className="mt-1.5 text-[15px] font-medium sm:text-[16.5px]" style={{ color: "var(--sk-fg-muted)" }}>
                {isEn
                  ? "Web3 Product, Exchange Operations, Growth & Frontend Builder"
                  : "Web3 Product, Operasional Exchange, Growth & Frontend Builder"}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 font-geist-mono text-[11.5px]" style={{ color: "var(--sk-fg-dim)" }}>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" /> Indonesia (Remote-Ready)
                </span>
                <a href={`mailto:${site.email}`} className="inline-flex items-center gap-1 hover:underline">
                  <Mail className="h-3.5 w-3.5" /> {site.email}
                </a>
                <a href={telegramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:underline">
                  <Send className="h-3.5 w-3.5" /> @bagasadys
                </a>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 rounded-[16px] border p-3.5 text-center sm:shrink-0" style={{ borderColor: "var(--sk-line)", backgroundColor: "var(--sk-bg)" }}>
              <div className="px-2">
                <div className="text-[20px] font-semibold tabular-nums" style={{ color: "var(--sk-fg-strong)" }}>8+</div>
                <div className="font-geist-mono text-[9.5px] uppercase tracking-wider" style={{ color: "var(--sk-fg-dim)" }}>
                  {isEn ? "Yrs Web3" : "Thn Web3"}
                </div>
              </div>
              <div className="border-x px-2" style={{ borderColor: "var(--sk-line)" }}>
                <div className="text-[20px] font-semibold tabular-nums" style={{ color: "var(--sk-fg-strong)" }}>2017</div>
                <div className="font-geist-mono text-[9.5px] uppercase tracking-wider" style={{ color: "var(--sk-fg-dim)" }}>
                  {isEn ? "Started" : "Mulai"}
                </div>
              </div>
              <div className="px-2">
                <div className="text-[20px] font-semibold tabular-nums" style={{ color: "var(--sk-fg-strong)" }}>30+</div>
                <div className="font-geist-mono text-[9.5px] uppercase tracking-wider" style={{ color: "var(--sk-fg-dim)" }}>
                  Projects
                </div>
              </div>
            </div>
          </div>

          {/* Summary */}
          <section className="border-b py-7" style={{ borderColor: "var(--sk-line)" }}>
            <h2 className="font-geist-mono text-[11px] uppercase tracking-[0.14em]" style={{ color: "var(--sk-fg-dim)" }}>
              {isEn ? "EXECUTIVE SUMMARY" : "RINGKASAN PROFIL"}
            </h2>
            <p className="mt-3 text-[14.5px] leading-[1.75]" style={{ color: "var(--sk-fg-muted)" }}>
              {isEn
                ? "Active in Web3 since 2017-2018 with hands-on experience bridging product operations, crypto exchange configuration, Indonesian community growth, protocol research, modern web development (Next.js, Tailwind CSS, WordPress), and AI animation storytelling."
                : "Terjun di ekosistem Web3 sejak 2017-2018 dengan pengalaman langsung menjembatani produk, operasional crypto exchange, community growth Indonesia, riset protokol, pembuatan website modern (Next.js, Tailwind CSS, WordPress), hingga produksi animasi storytelling berbasis AI."}
            </p>
          </section>

          {/* Experience Timeline */}
          <section className="border-b py-7" style={{ borderColor: "var(--sk-line)" }}>
            <h2 className="font-geist-mono text-[11px] uppercase tracking-[0.14em]" style={{ color: "var(--sk-fg-dim)" }}>
              {isEn ? "EXPERIENCE TRACK RECORD" : "REKAM JEJAK KARIER"}
            </h2>
            <div className="mt-5 space-y-5">
              {exp.roles.map((r) => (
                <div key={r.title} className="grid gap-1 sm:grid-cols-12 sm:gap-4">
                  <div className="font-geist-mono text-[11.5px] sm:col-span-3" style={{ color: "var(--sk-fg-dim)" }}>
                    {r.date.replace(/\n+/g, " - ")}
                  </div>
                  <div className="sm:col-span-9">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-[15.5px] font-semibold" style={{ color: "var(--sk-fg-strong)" }}>
                        {r.title}
                      </h3>
                      <span className="font-geist-mono text-[11px]" style={{ color: "var(--sk-fg-muted)" }}>
                        {r.role}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[13.5px] leading-[1.65]" style={{ color: "var(--sk-fg-muted)" }}>
                      {r.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Selected Products & Initiatives */}
          <section className="border-b py-7" style={{ borderColor: "var(--sk-line)" }}>
            <h2 className="font-geist-mono text-[11px] uppercase tracking-[0.14em]" style={{ color: "var(--sk-fg-dim)" }}>
              {isEn ? "SELECTED PRODUCTS & CASE STUDIES" : "PRODUK & INISIATIF PILIHAN"}
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {builds.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="group rounded-[14px] border p-4 transition hover:opacity-90"
                  style={{ borderColor: "var(--sk-line)", backgroundColor: "var(--sk-bg)" }}
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-[14.5px] font-semibold" style={{ color: "var(--sk-fg-strong)" }}>
                      {item.name}
                    </h3>
                    <ArrowUpRight className="print-hide h-3.5 w-3.5 shrink-0 opacity-60 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <div className="font-geist-mono mt-0.5 text-[10.5px]" style={{ color: "var(--sk-fg-dim)" }}>
                    {item.role}
                  </div>
                  <p className="mt-2 text-[12.5px] leading-[1.6]" style={{ color: "var(--sk-fg-muted)" }}>
                    {item.detail}
                  </p>
                </Link>
              ))}
            </div>
          </section>

          {/* Core Capabilities */}
          <section className="border-b py-7" style={{ borderColor: "var(--sk-line)" }}>
            <h2 className="font-geist-mono text-[11px] uppercase tracking-[0.14em]" style={{ color: "var(--sk-fg-dim)" }}>
              {isEn ? "CORE CAPABILITIES" : "KAPABILITAS UTAMA"}
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {caps.groups.map((grp) => (
                <div
                  key={grp.title}
                  className="rounded-[14px] border p-4"
                  style={{ borderColor: "var(--sk-line)", backgroundColor: "var(--sk-bg)" }}
                >
                  <h3 className="text-[14px] font-semibold" style={{ color: "var(--sk-fg-strong)" }}>
                    {grp.title}
                  </h3>
                  <p className="mt-1 text-[12.5px]" style={{ color: "var(--sk-fg-muted)" }}>
                    {grp.desc}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {grp.items.map((it) => (
                      <span
                        key={it}
                        className="font-geist-mono rounded-full border px-2 py-0.5 text-[10px]"
                        style={{ borderColor: "var(--sk-line)", color: "var(--sk-fg-dim)" }}
                      >
                        {it}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Verified Links Footer */}
          <section className="pt-7">
            <h2 className="font-geist-mono text-[11px] uppercase tracking-[0.14em]" style={{ color: "var(--sk-fg-dim)" }}>
              {isEn ? "VERIFIED CHANNELS" : "TAUTAN RESMI"}
            </h2>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 font-geist-mono text-[11.5px]" style={{ color: "var(--sk-fg-muted)" }}>
              <a href={site.url} className="hover:underline">Web: {site.url}</a>
              <a href={linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">LinkedIn</a>
              <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">GitHub</a>
              <a href={mediumUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">Medium (@bagasady)</a>
              <a href={youtubeUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">YouTube (@BagasAdy)</a>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
