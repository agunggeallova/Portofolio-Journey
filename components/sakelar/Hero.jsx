"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, FolderKanban, Send } from "lucide-react";
import HeroCubesBackground from "./HeroCubesBackground";
import SplitText from "../SplitText";
import ProfileScan from "../ProfileScan";
import { useLanguage } from "../../lib/LanguageContext";
import { translations } from "../../lib/translations";
import { site } from "../../lib/site";

const HUD_READOUTS = [
  { text: "[ BUILD_MODE: ON ]", chars: 18, dur: "7s", delay: "0s", pos: "-top-9 -left-16" },
  { text: "NETWORK // ONCHAIN", chars: 18, dur: "8s", delay: "1.4s", pos: "-top-11 -right-8" },
  { text: "> RESEARCHING...", chars: 16, dur: "6.5s", delay: "2.6s", pos: "-bottom-10 -left-16" },
  { text: "SHIP → ITERATE → GROW", chars: 23, dur: "9s", delay: "3.8s", pos: "-bottom-12 -right-10" },
];

export default function Hero() {
  const { lang } = useLanguage();
  const t = translations[lang]?.hero || translations.en.hero;

  return (
    <section
      id="home"
      className="relative isolate flex min-h-[calc(100svh-68px)] w-full flex-col justify-center overflow-hidden"
    >
      {/* Interactive Three.js WebGL 3D Isometric Cubes Background (from sakelar.web.id) */}
      <HeroCubesBackground />

      {/* Center Readability Vignette */}
      <div
        aria-hidden="true"
        className="sk-hero-vignette pointer-events-none absolute inset-0 z-[1]"
      />

      {/* Main 2-Column Hero Composition (Mobile: single clean column, ProfileScan hidden on mobile) */}
      <div className="sk-container relative z-[2] my-auto py-10 sm:py-12 lg:py-16">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,53fr)_minmax(0,47fr)] lg:gap-10">
          {/* Left Column: Avatar Pill + SplitText Headline + Bio + CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-start"
          >
            {/* Real Photo Pill Badge */}
            <a
              href="#about"
              className="group mb-5 inline-flex items-center gap-2.5 rounded-full border py-1.5 pl-1.5 pr-3.5 text-[12px] font-medium backdrop-blur-md transition-all hover:-translate-y-0.5 sm:mb-6 sm:pr-4"
              style={{
                backgroundColor: "var(--sk-capsule)",
                borderColor: "var(--sk-line-strong)",
                color: "var(--sk-fg)",
              }}
            >
              <span className="relative h-7 w-7 overflow-hidden rounded-full ring-1 ring-white/25">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/bagas-ady-santoso.webp"
                  alt={site.name}
                  className="h-full w-full scale-125 object-cover object-[50%_26%] transition-transform duration-300 group-hover:scale-135"
                />
              </span>
              <span>{site.name}</span>
              <span
                className="h-1.5 w-1.5 rounded-full pulse-dot"
                style={{ backgroundColor: "var(--sk-fg-strong)" }}
              />
              <span className="font-geist-mono text-[10.5px]" style={{ color: "var(--sk-fg-dim)" }}>
                0xbagas
              </span>
            </a>

            {/* Eyebrow */}
            <div className="eyebrow mb-4 text-[10px] sm:text-[11px]">{t.eyebrow}</div>

            {/* SplitText Word-by-Word Reveal Headline (Sakelar Monochrome Contrast) */}
            <h1
              className="font-medium tracking-[-0.04em]"
              style={{
                fontSize: "clamp(34px, 8.2vw, 60px)",
                lineHeight: 1.07,
                color: "var(--sk-fg-strong)",
              }}
            >
              <SplitText
                key={`${lang}-l1`}
                as="span"
                text={lang === "en" ? "Building for" : "Membangun di"}
                className="block"
              />
              <SplitText
                key={`${lang}-l2`}
                as="span"
                text={lang === "en" ? "the Open Web." : "Ekosistem Web3."}
                className="block"
              />
              <SplitText
                key={`${lang}-l3`}
                as="span"
                text={lang === "en" ? "Product, Growth & UI." : "Produk, Growth & UI."}
                className="block text-[var(--sk-fg-hero-sub)]"
              />
            </h1>

            {/* Intro Paragraph */}
            <p
              className="mt-5 max-w-[500px] text-[14.5px] leading-[1.7] sm:mt-6 sm:text-[16px]"
              style={{ color: "var(--sk-fg-muted)" }}
            >
              {t.introPre}
              <strong style={{ color: "var(--sk-fg-strong)" }}>{t.introName}</strong>
              {t.introPost}
            </p>

            {/* Dual Capsule CTAs */}
            <div className="mt-7 flex w-full flex-col gap-3 sm:mt-8 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              <a
                href="#projects"
                className="sk-press group inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-[13.5px] font-semibold transition-all hover:opacity-90 sm:py-2.5"
                style={{
                  backgroundColor: "var(--sk-btn-primary-bg)",
                  color: "var(--sk-btn-primary-fg)",
                }}
              >
                <FolderKanban className="h-4 w-4" />
                <span>{lang === "en" ? "View Projects" : "Lihat Project"}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>

              <a
                href="#contact"
                className="sk-press group inline-flex items-center justify-center gap-2 rounded-full border px-5 py-3 text-[13.5px] font-medium backdrop-blur-md transition-all sm:py-2.5"
                style={{
                  backgroundColor: "var(--sk-capsule)",
                  borderColor: "var(--sk-line-strong)",
                  color: "var(--sk-fg)",
                }}
              >
                <Send className="h-3.5 w-3.5 opacity-80" />
                <span>{lang === "en" ? "Contact Me" : "Hubungi Saya"}</span>
                <ArrowUpRight className="h-4 w-4 opacity-60 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: ProfileScan + 4 Typewriter HUDs — HIDDEN ON MOBILE (`hidden lg:flex`) */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.72, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="hidden justify-end lg:flex"
          >
            <div className="hero-terminal-slot relative w-full max-w-[510px]">
              <ProfileScan />

              {/* 4 Orbiting Typewriter HUD Labels */}
              {HUD_READOUTS.map((item) => (
                <span
                  key={item.text}
                  aria-hidden="true"
                  className={`hero-hud hidden xl:flex ${item.pos}`}
                >
                  <span
                    className="hero-hud-type"
                    style={{
                      "--hud-chars": item.chars,
                      "--hud-dur": item.dur,
                      animationDelay: `${item.delay}, 0s`,
                    }}
                  >
                    {item.text}
                  </span>
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
