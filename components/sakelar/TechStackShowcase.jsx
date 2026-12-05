"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Layers,
  TrendingUp,
  Layout,
  Sparkles,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { Reveal, StaggerContainer, StaggerItem } from "./Reveal";
import { useLanguage } from "../../lib/LanguageContext";

/* ============================================================================
   CRISP CUSTOM VECTOR SVG ICONS FOR EVERY TOOL IN THE STACK (ZERO EMOJIS/ASCII)
   ============================================================================ */

function NextjsSvg({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M8.5 16V8L16.8 18.2M15.5 8V13.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ReactSvg({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="1.8" fill="currentColor" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="currentColor" strokeWidth="1.5" />
      <ellipse
        cx="12"
        cy="12"
        rx="9.5"
        ry="3.8"
        transform="rotate(60 12 12)"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <ellipse
        cx="12"
        cy="12"
        rx="9.5"
        ry="3.8"
        transform="rotate(120 12 12)"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function TailwindSvg({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.47 6 12 6ZM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.39 16.85 9.53 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.47 12 7 12Z" />
    </svg>
  );
}

function FigmaSvg({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M9 3.5h3v5H9a2.5 2.5 0 1 1 0-5Z" />
      <path d="M12 3.5h3a2.5 2.5 0 1 1 0 5h-3v-5Z" />
      <circle cx="14.5" cy="11" r="2.5" />
      <path d="M9 8.5h3v5H9a2.5 2.5 0 1 1 0-5Z" />
      <path d="M9 13.5h3V16a2.5 2.5 0 1 1-2.5-2.5H9Z" />
    </svg>
  );
}

function EthereumSvg({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2.5L5.8 12.2 12 15.8l6.2-3.6L12 2.5Z" />
      <path d="M5.8 14.6L12 21.5l6.2-6.9L12 18.1 5.8 14.6Z" />
    </svg>
  );
}

function Cube3dSvg({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2.8L20 7.4v9.2L12 21.2 4 16.6V7.4L12 2.8Z" />
      <path d="M12 12L20 7.4M12 12v9.2M12 12L4 7.4" />
    </svg>
  );
}

function WordpressWebSvg({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <path d="M3 9h18M7 6.5h.01M10 6.5h.01" />
      <path d="M7.5 13l2 4 2.5-4 2.5 4 2-4" />
    </svg>
  );
}

function TelegramBotSvg({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21.2 4.4L2.9 11.5c-.8.3-.8 1.4.1 1.7l4.6 1.5 1.8 5.3c.3.8 1.3 1 1.8.3l2.6-3.2 4.8 3.5c.7.5 1.7.1 1.9-.8L22.6 5.6c.2-.9-.6-1.5-1.4-1.2Z" />
      <path d="M8.6 14.7L18.5 7.5" />
    </svg>
  );
}

function WorkflowApiSvg({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="6" height="6" rx="1.5" />
      <rect x="15" y="4" width="6" height="6" rx="1.5" />
      <rect x="9" y="14" width="6" height="6" rx="1.5" />
      <path d="M9 7h6M6 10v3a2 2 0 0 0 2 2h1M18 10v3a2 2 0 0 1-2 2h-1" />
    </svg>
  );
}

function NotionDocsSvg({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="4" y="3.5" width="16" height="17" rx="2.5" />
      <path d="M8.5 16V8.5L15.5 16V8.5" />
    </svg>
  );
}

function CommunityHubSvg({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="9" cy="8.5" r="3" />
      <circle cx="16.5" cy="9.5" r="2.3" />
      <path d="M3.5 19c0-2.8 2.5-5 5.5-5s5.5 2.2 5.5 5" />
      <path d="M15.2 14.5c2.5.3 4.5 2.1 4.8 4.5" />
    </svg>
  );
}

function AnimationReelSvg({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4.5" width="18" height="15" rx="2.5" />
      <path d="M3 9h18M8 4.5L10.5 9M14 4.5L16.5 9" />
      <path d="M10.5 12.2l4.2 2.3-4.2 2.3v-4.6Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

/* ============================================================================
   CAPABILITY PILLARS DATA (BILINGUAL ID & EN, CASUAL & AUTHENTIC)
   ============================================================================ */

const PILLARS = {
  id: [
    {
      id: "product",
      label: "Produk & Exchange",
      icon: Layers,
      badge: "WEB3 PRODUCT · EXCHANGE OPS",
      title: "Setup platform dari awal sampai operasional harian jalan mulus.",
      desc: "Berpengalaman langsung nanganin produk crypto exchange, GameFi Telegram Mini App, sampai validasi fitur sebelum rilis ke user.",
      deliverables: [
        "Setup & konfigurasi White-Label Crypto Exchange",
        "Testing alur user (QA) pra-rilis & audit UX",
        "Monitoring deposit, withdrawal & sistem Broker",
        "Operasional likuiditas & konfigurasi Market Maker",
      ],
      metrics: [
        { k: "Ekosistem Aktif", v: "PLUBIT & DOM" },
        { k: "Cakupan Kerja", v: "End-to-End Ops" },
      ],
    },
    {
      id: "growth",
      label: "Growth & Komunitas",
      icon: TrendingUp,
      badge: "ECOSYSTEM GROWTH · PARTNERSHIPS",
      title: "Bantu project Web3 masuk ke market dan punya komunitas yang hidup.",
      desc: "Bukan sekadar naikin angka sesaat, tapi bikin campaign, edukasi lokal, dan kolaborasi strategis yang bikin user beneran nyobain produknya.",
      deliverables: [
        "Ekspansi market & lokalisasi untuk audiens Indonesia",
        "Partnership outreach antar project & komunitas Web3",
        "Strategi campaign, AMA, event & aktivasi user",
        "Manajemen komunitas harian & moderasi sehat",
      ],
      metrics: [
        { k: "Rekam Jejak", v: "Sejak 2017-2018" },
        { k: "Jaringan", v: "PAIO & 30+ Project" },
      ],
    },
    {
      id: "web",
      label: "Web & UI/UX",
      icon: Layout,
      badge: "MODERN WEB · INTERFACE DESIGN",
      title: "Bikin website yang bersih, cepat, responsif, dan enak dipakai.",
      desc: "Garap antarmuka web modern mulai dari struktur halaman, hierarki visual, animasi interaktif, sampai alur booking atau dashboard Web3.",
      deliverables: [
        "Landing page & web app dengan Next.js + Tailwind CSS",
        "Perancangan UI/UX, wireframe & prototipe di Figma",
        "Website bisnis, travel & katalog custom di WordPress",
        "Integrasi REST API & eksperimen interaktif 3D/WebGL",
      ],
      metrics: [
        { k: "Fokus Desain", v: "Clean & Mobile-First" },
        { k: "Stack Utama", v: "Next.js · Figma · WP" },
      ],
    },
    {
      id: "creative",
      label: "Riset & Kreasi AI",
      icon: Sparkles,
      badge: "RESEARCH · AUTOMATION · 3D ANIMATION",
      title: "Riset protokol, bikin bot otomatis, sampai produksi serial animasi AI.",
      desc: "Suka ngulik hal baru dengan cara dipakai langsung: dari bedah protokol blockchain, bikin script penghemat waktu, sampai serial cerita animasi 3D.",
      deliverables: [
        "Riset mendalam DeFi, ZK-Rollup & ekosistem L1-L3",
        "Telegram Bot, Webhook & Google Apps Script automation",
        "Produksi serial cerita & visual storytelling animasi 3D AI",
        "Eksperimen asisten pintar & workflow otomatis harian",
      ],
      metrics: [
        { k: "Publikasi", v: "Medium & Cryptoiz" },
        { k: "Channel Kreator", v: "@BagasAdy · @bgsadys" },
      ],
    },
  ],
  en: [
    {
      id: "product",
      label: "Product & Exchange",
      icon: Layers,
      badge: "WEB3 PRODUCT · EXCHANGE OPS",
      title: "Standing up platforms cleanly and keeping daily operations smooth.",
      desc: "Hands-on experience across crypto exchange product management, Telegram Mini App ecosystems, and pre-release user flow validation.",
      deliverables: [
        "End-to-end White-Label Crypto Exchange configuration",
        "Pre-release feature QA, edge-case testing & UX review",
        "Daily deposit/withdrawal monitoring & Broker Panel ops",
        "Market Maker setup & market liquidity operations",
      ],
      metrics: [
        { k: "Active Products", v: "PLUBIT & DOM" },
        { k: "Scope", v: "End-to-End Ops" },
      ],
    },
    {
      id: "growth",
      label: "Growth & Community",
      icon: TrendingUp,
      badge: "ECOSYSTEM GROWTH · PARTNERSHIPS",
      title: "Helping Web3 projects enter new markets and build active communities.",
      desc: "Focused on durable adoption through localized education, strategic partnerships, and campaigns that get real users trying the protocol.",
      deliverables: [
        "Indonesian market expansion & cultural localization",
        "Cross-ecosystem partnership outreach & co-marketing",
        "Campaign design, AMAs, events & user onboarding",
        "Day-to-day community operations & user feedback loops",
      ],
      metrics: [
        { k: "Track Record", v: "Active Since 2017" },
        { k: "Network", v: "PAIO & 30+ Projects" },
      ],
    },
    {
      id: "web",
      label: "Web & UI/UX",
      icon: Layout,
      badge: "MODERN WEB · INTERFACE DESIGN",
      title: "Crafting fast, responsive, and intuitive web interfaces.",
      desc: "Designing and building clean digital experiences from information architecture and UI polish to interactive Web3 tools and business platforms.",
      deliverables: [
        "Modern web interfaces built with Next.js & Tailwind CSS",
        "UI/UX layout systems, user flows & Figma prototyping",
        "Business & booking websites powered by WordPress",
        "Serverless API integrations & interactive 3D/WebGL motion",
      ],
      metrics: [
        { k: "Design Craft", v: "Clean & Mobile-First" },
        { k: "Core Stack", v: "Next.js · Figma · WP" },
      ],
    },
    {
      id: "creative",
      label: "Research & AI Studio",
      icon: Sparkles,
      badge: "RESEARCH · AUTOMATION · 3D ANIMATION",
      title: "Protocol deep-dives, workflow bots, and 3D AI animated storytelling.",
      desc: "Exploring emerging tech hands-on: testing protocols before writing about them, automating repetitive tasks, and producing animated series.",
      deliverables: [
        "Hands-on DeFi, ZK-Rollup & L1-L3 protocol research",
        "Telegram Bots, Webhooks & Google Apps Script workflows",
        "AI-assisted 3D animated series & visual storytelling",
        "Smart message parsing & daily operational automation",
      ],
      metrics: [
        { k: "Published At", v: "Medium & Cryptoiz" },
        { k: "Creator Channels", v: "@BagasAdy · @bgsadys" },
      ],
    },
  ],
};

const TECH_STACK = [
  { name: "Next.js", group: "Web Framework", Icon: NextjsSvg },
  { name: "React", group: "UI Library", Icon: ReactSvg },
  { name: "Tailwind CSS", group: "Design System", Icon: TailwindSvg },
  { name: "Figma", group: "UI/UX Design", Icon: FigmaSvg },
  { name: "Web3 & EVM", group: "On-Chain & DeFi", Icon: EthereumSvg },
  { name: "3D & Motion", group: "WebGL & Spring", Icon: Cube3dSvg },
  { name: "WordPress", group: "CMS & Web", Icon: WordpressWebSvg },
  { name: "Telegram Apps", group: "Bots & Mini Apps", Icon: TelegramBotSvg },
  { name: "Automation", group: "API & Apps Script", Icon: WorkflowApiSvg },
  { name: "Notion", group: "Product & Docs", Icon: NotionDocsSvg },
  { name: "Community Ops", group: "Discord & Growth", Icon: CommunityHubSvg },
  { name: "3D AI Studio", group: "Animation & Story", Icon: AnimationReelSvg },
];

export default function TechStackShowcase() {
  const { lang } = useLanguage();
  const [activeId, setActiveId] = useState("product");

  const list = PILLARS[lang] || PILLARS.id;
  const activePillar = list.find((p) => p.id === activeId) || list[0];
  const ActiveIcon = activePillar.icon;

  return (
    <section
      id="skills"
      className="scroll-mt-20 border-b py-16 sm:py-[130px]"
      style={{ borderColor: "var(--sk-line)" }}
    >
      <div className="sk-container">
        {/* Clean, Natural Split Header */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <span
              className="font-geist-mono inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.14em]"
              style={{ color: "var(--sk-fg-dim)" }}
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: "var(--sk-fg)" }}
              />
              {lang === "en" ? "CAPABILITIES & STACK" : "KEAHLIAN & TOOLS"}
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
                  What I bring to the table,
                  <span className="block" style={{ color: "var(--sk-fg-dim)" }}>
                    from strategy to execution.
                  </span>
                </>
              ) : (
                <>
                  Yang biasa saya pegang,
                  <span className="block" style={{ color: "var(--sk-fg-dim)" }}>
                    dari produk sampai eksekusi.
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
                ? "Working hands-on across Web3 product operations, community growth, modern web UI/UX, protocol research, and practical workflow automation."
                : "Fokus utama saya ada di produk Web3, growth komunitas, UI/UX web modern, riset protokol, sampai bikin workflow otomatis yang beneran kepake harian."}
            </p>
          </Reveal>
        </div>

        {/* Interactive 4-Pillar Capability Bento Explorer */}
        <Reveal delay={0.1} className="mt-10">
          {/* Segmented Pillar Tabs */}
          <div
            className="inline-flex w-full flex-wrap items-center gap-1 rounded-[16px] border p-1.5 sm:w-auto"
            style={{
              borderColor: "var(--sk-line)",
              backgroundColor: "var(--sk-surface)",
            }}
          >
            {list.map((pillar) => {
              const Icon = pillar.icon;
              const isActive = pillar.id === activePillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActiveId(pillar.id)}
                  className="relative inline-flex flex-1 items-center justify-center gap-2 rounded-[11px] px-4 py-2 text-[12.5px] font-medium transition-colors sm:flex-initial"
                  style={{
                    color: isActive ? "var(--sk-fg-strong)" : "var(--sk-fg-muted)",
                  }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="capabilityActivePill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-[11px] border shadow-sm"
                      style={{
                        backgroundColor: "var(--sk-bg)",
                        borderColor: "var(--sk-line-strong)",
                      }}
                    />
                  )}
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span className="whitespace-nowrap">{pillar.label}</span>
                </button>
              );
            })}
          </div>

          {/* Double-Bezel Capability Detail Stage */}
          <div className="sk-card mt-4 overflow-hidden rounded-[22px] p-2.5">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${lang}-${activePillar.id}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="grid gap-4 lg:grid-cols-12"
              >
                {/* Left Overview Box */}
                <div
                  className="flex flex-col justify-between rounded-[16px] border p-6 sm:p-8 lg:col-span-6"
                  style={{
                    borderColor: "var(--sk-line)",
                    backgroundColor: "var(--sk-bg)",
                  }}
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <span
                        className="flex h-10 w-10 items-center justify-center rounded-[12px] border"
                        style={{
                          borderColor: "var(--sk-line-strong)",
                          backgroundColor: "var(--sk-surface)",
                          color: "var(--sk-fg-strong)",
                        }}
                      >
                        <ActiveIcon className="h-4 w-4" />
                      </span>
                      <span
                        className="font-geist-mono text-[10.5px] uppercase tracking-[0.14em]"
                        style={{ color: "var(--sk-fg-dim)" }}
                      >
                        {activePillar.badge}
                      </span>
                    </div>

                    <h3
                      className="mt-5 text-[21px] font-semibold leading-[1.25] tracking-[-0.03em] sm:text-[25px]"
                      style={{ color: "var(--sk-fg-strong)" }}
                    >
                      {activePillar.title}
                    </h3>

                    <p
                      className="mt-3 text-[14px] leading-[1.7] sm:text-[14.5px]"
                      style={{ color: "var(--sk-fg-muted)" }}
                    >
                      {activePillar.desc}
                    </p>
                  </div>

                  {/* Key Metrics Pair */}
                  <div
                    className="mt-7 grid grid-cols-2 gap-3 border-t pt-5"
                    style={{ borderColor: "var(--sk-line)" }}
                  >
                    {activePillar.metrics.map((m) => (
                      <div key={m.k}>
                        <div
                          className="font-geist-mono text-[10.5px] uppercase tracking-wider"
                          style={{ color: "var(--sk-fg-dim)" }}
                        >
                          {m.k}
                        </div>
                        <div
                          className="mt-1 text-[14.5px] font-semibold tracking-tight"
                          style={{ color: "var(--sk-fg-strong)" }}
                        >
                          {m.v}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Deliverables Checklist Box */}
                <div
                  className="flex flex-col justify-between rounded-[16px] border p-6 sm:p-8 lg:col-span-6"
                  style={{
                    borderColor: "var(--sk-line)",
                    backgroundColor: "var(--sk-surface)",
                  }}
                >
                  <div>
                    <div
                      className="font-geist-mono text-[10.5px] uppercase tracking-[0.14em]"
                      style={{ color: "var(--sk-fg-dim)" }}
                    >
                      {lang === "en" ? "WHAT I DELIVER" : "CAKUPAN EKSEKUSI"}
                    </div>

                    <ul className="m-0 mt-5 grid list-none gap-3 p-0">
                      {activePillar.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 rounded-[12px] border px-4 py-3 text-[13.5px] leading-snug"
                          style={{
                            borderColor: "var(--sk-line)",
                            backgroundColor: "var(--sk-bg)",
                            color: "var(--sk-fg)",
                          }}
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0"
                            style={{ color: "var(--sk-fg-strong)" }}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-2 pt-2">
                    <span
                      className="font-geist-mono text-[11px]"
                      style={{ color: "var(--sk-fg-dim)" }}
                    >
                      {lang === "en" ? "Hands-on execution" : "Siap kolaborasi langsung"}
                    </span>
                    <a
                      href="#contact"
                      className="group inline-flex items-center gap-1.5 text-[12.5px] font-semibold transition hover:opacity-80"
                      style={{ color: "var(--sk-fg-strong)" }}
                    >
                      <span>{lang === "en" ? "Discuss scope" : "Ngobrol yuk"}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </a>
                  </div>

                  {/* Animated Architectural SVG Process Flow */}
                  <div
                    className="mt-4 rounded-[12px] border px-3.5 py-3"
                    style={{
                      borderColor: "var(--sk-line)",
                      backgroundColor: "var(--sk-bg)",
                    }}
                  >
                    <svg
                      viewBox="0 0 360 36"
                      className="h-8 w-full overflow-visible"
                      aria-hidden="true"
                    >
                      <line
                        x1="28"
                        y1="11"
                        x2="332"
                        y2="11"
                        stroke="var(--sk-line)"
                        strokeWidth="1.2"
                        strokeDasharray="3 4"
                      />
                      <motion.line
                        x1="28"
                        y1="11"
                        x2="332"
                        y2="11"
                        stroke="var(--sk-fg-strong)"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                      />
                      {[
                        { x: 28, label: "RESEARCH" },
                        { x: 129, label: "DESIGN" },
                        { x: 231, label: "BUILD" },
                        { x: 332, label: "SHIP" },
                      ].map((node, nIdx) => (
                        <g key={node.label}>
                          <circle cx={node.x} cy="11" r="6" fill="var(--sk-bg)" />
                          <motion.circle
                            cx={node.x}
                            cy="11"
                            r="4.5"
                            fill="none"
                            stroke="var(--sk-fg-strong)"
                            strokeWidth="1.4"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{
                              duration: 0.45,
                              delay: 0.15 + nIdx * 0.16,
                              ease: "easeOut",
                            }}
                          />
                          <circle cx={node.x} cy="11" r="1.6" fill="var(--sk-fg-strong)" />
                          <text
                            x={node.x}
                            y="30"
                            textAnchor="middle"
                            fill="var(--sk-fg-dim)"
                            fontSize="8"
                            letterSpacing="0.9"
                            className="font-geist-mono"
                          >
                            {node.label}
                          </text>
                        </g>
                      ))}
                    </svg>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>

        {/* 12 Crisp Vector SVG Tool & Stack Cards */}
        <div className="mt-10">
          <div className="mb-4 flex items-center justify-between">
            <span
              className="font-geist-mono text-[11px] uppercase tracking-[0.14em]"
              style={{ color: "var(--sk-fg-dim)" }}
            >
              {lang === "en" ? "DAILY TOOLS & TECHNOLOGIES" : "TOOLS & TEKNOLOGI HARIAN"}
            </span>
          </div>

          <StaggerContainer className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {TECH_STACK.map((tech) => {
              const IconComponent = tech.Icon;
              return (
                <StaggerItem key={tech.name}>
                  <div className="sk-card group flex h-full flex-col justify-between rounded-[16px] p-4 transition-all duration-200 hover:-translate-y-1">
                    <div
                      className="sk-icon-draw flex h-10 w-10 items-center justify-center rounded-[11px] border transition-transform duration-300 group-hover:scale-105"
                      style={{
                        borderColor: "var(--sk-line-strong)",
                        backgroundColor: "var(--sk-bg)",
                        color: "var(--sk-fg-strong)",
                      }}
                    >
                      <IconComponent className="h-[19px] w-[19px]" />
                    </div>

                    <div className="mt-4">
                      <div
                        className="text-[13.5px] font-semibold tracking-tight"
                        style={{ color: "var(--sk-fg-strong)" }}
                      >
                        {tech.name}
                      </div>
                      <div
                        className="mt-0.5 text-[11.5px]"
                        style={{ color: "var(--sk-fg-dim)" }}
                      >
                        {tech.group}
                      </div>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
