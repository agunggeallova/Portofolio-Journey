"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Mail, Send, BookOpen, Copy, Check, FileText, Sparkles, Clock } from "lucide-react";
import { Reveal } from "./Reveal";
import BagasLogo from "./BagasLogo";
import InquiryModal from "./InquiryModal";
import {
  site,
  linkedinUrl,
  mediumUrl,
  telegramUrl,
  youtubeUrl,
  tiktokUrl,
  instagramUrl,
} from "../../lib/site";
import { useLanguage } from "../../lib/LanguageContext";

function GithubIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55 0-.27-.01-1.16-.02-2.1-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11.02 11.02 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.39-5.25 5.67.41.35.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.66.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function LinkedinIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

function YoutubeIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.56A3.02 3.02 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14c1.88.56 9.38.56 9.38.56s7.5 0 9.38-.56a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8ZM9.55 15.57V8.43L15.82 12l-6.27 3.57Z" />
    </svg>
  );
}

function TiktokIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1Z" />
    </svg>
  );
}

function InstagramIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z" />
    </svg>
  );
}

// Verified external profile URLs only
const VERIFIED_SOCIALS = [
  { label: "Telegram", href: telegramUrl, icon: Send },
  { label: "YouTube", href: youtubeUrl, icon: YoutubeIcon },
  { label: "TikTok", href: tiktokUrl, icon: TiktokIcon },
  { label: "Instagram", href: instagramUrl, icon: InstagramIcon },
  { label: "GitHub", href: "https://github.com/agunggeallova", icon: GithubIcon },
  { label: "LinkedIn", href: linkedinUrl, icon: LinkedinIcon },
  { label: "Medium", href: mediumUrl, icon: BookOpen },
];

export default function ContactFooter() {
  const { lang } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [wibTime, setWibTime] = useState("");
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Jakarta",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setWibTime(formatted);
      } catch {
        setWibTime("");
      }
    };
    const initial = setTimeout(updateClock, 0);
    const interval = setInterval(updateClock, 30_000);
    return () => {
      clearTimeout(initial);
      clearInterval(interval);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <footer id="contact" style={{ backgroundColor: "var(--sk-bg)" }}>
      <div className="sk-container py-20 sm:py-[120px]">
        <Reveal>
          <div className="sk-card relative overflow-hidden rounded-[28px] px-6 py-16 text-center sm:px-12 sm:py-24">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span
                className="font-geist-mono inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-[10.5px] uppercase tracking-[0.14em]"
                style={{
                  borderColor: "var(--sk-line-strong)",
                  backgroundColor: "var(--sk-bg)",
                  color: "var(--sk-fg-muted)",
                }}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full pulse-dot"
                  style={{ backgroundColor: "var(--sk-fg-strong)" }}
                />
                {lang === "en" ? "OPEN FOR WORK · GET IN TOUCH" : "OPEN KOLABORASI · HUBUNGI SAYA"}
              </span>

              {wibTime && (
                <span
                  className="font-geist-mono inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10.5px] tracking-[0.08em]"
                  style={{
                    borderColor: "var(--sk-line)",
                    backgroundColor: "var(--sk-surface)",
                    color: "var(--sk-fg-dim)",
                  }}
                >
                  <Clock className="h-3 w-3" />
                  <span>WIB {wibTime} (UTC+7)</span>
                </span>
              )}
            </div>

            <h2
              className="mx-auto mt-6 max-w-[680px] text-balance font-medium tracking-[-0.04em]"
              style={{
                fontSize: "clamp(34px, 4.6vw, 58px)",
                lineHeight: 1.08,
                color: "var(--sk-fg-strong)",
              }}
            >
              {lang === "en" ? (
                <>
                  Have something worth building?
                  <span className="relative mt-1 inline-block pb-2" style={{ color: "var(--sk-fg-dim)" }}>
                    Let&apos;s make it real.
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 320 14"
                      fill="none"
                      className="pointer-events-none absolute -bottom-1 left-0 h-3 w-full overflow-visible"
                    >
                      <motion.path
                        d="M4 9 Q 160 2, 316 8"
                        stroke="var(--sk-fg-strong)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
                        whileInView={{ pathLength: 1 }}
                        viewport={{ once: true, amount: 0.6 }}
                        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                      />
                      <motion.path
                        d="M36 13 Q 175 8, 286 12"
                        stroke="var(--sk-fg-dim)"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                        initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
                        whileInView={{ pathLength: 1 }}
                        viewport={{ once: true, amount: 0.6 }}
                        transition={{ duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </svg>
                  </span>
                </>
              ) : (
                <>
                  Ada ide atau project seru?
                  <span className="relative mt-1 inline-block pb-2" style={{ color: "var(--sk-fg-dim)" }}>
                    Yuk kita bangun bareng.
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 320 14"
                      fill="none"
                      className="pointer-events-none absolute -bottom-1 left-0 h-3 w-full overflow-visible"
                    >
                      <motion.path
                        d="M4 9 Q 160 2, 316 8"
                        stroke="var(--sk-fg-strong)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
                        whileInView={{ pathLength: 1 }}
                        viewport={{ once: true, amount: 0.6 }}
                        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                      />
                      <motion.path
                        d="M36 13 Q 175 8, 286 12"
                        stroke="var(--sk-fg-dim)"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                        initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
                        whileInView={{ pathLength: 1 }}
                        viewport={{ once: true, amount: 0.6 }}
                        transition={{ duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </svg>
                  </span>
                </>
              )}
            </h2>

            <p
              className="mx-auto mt-5 max-w-[480px] text-[14.5px] leading-[1.7] sm:text-[15px]"
              style={{ color: "var(--sk-fg-muted)" }}
            >
              {lang === "en"
                ? "Open for Web3 product, community growth, partnerships, UI/UX, and modern web projects."
                : "Santai aja buat ngobrol soal produk Web3, community growth, partnership, UI/UX, atau bikin website modern."}
            </p>

            {/* Primary CTAs + Quick Brief + 1-Click Copy Email */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setInquiryOpen(true)}
                className="sk-press inline-flex items-center gap-2 rounded-full px-6 py-3 text-[13.5px] font-semibold transition hover:opacity-90"
                style={{
                  backgroundColor: "var(--sk-btn-primary-bg)",
                  color: "var(--sk-btn-primary-fg)",
                }}
              >
                <Sparkles className="h-4 w-4" />
                <span>{lang === "en" ? "Send Project Brief" : "Kirim Project Brief"}</span>
              </button>

              <a
                href={telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sk-press inline-flex items-center gap-2 rounded-full border px-5 py-3 text-[13.5px] font-semibold transition hover:opacity-85"
                style={{
                  backgroundColor: "var(--sk-bg)",
                  borderColor: "var(--sk-line-strong)",
                  color: "var(--sk-fg)",
                }}
              >
                <Send className="h-4 w-4" />
                <span>Telegram</span>
                <ArrowUpRight className="h-4 w-4 opacity-75" />
              </a>

              <a
                href={`mailto:${site.email}`}
                className="sk-press inline-flex items-center gap-2 rounded-full border px-5 py-3 text-[13.5px] font-medium transition hover:opacity-85"
                style={{
                  backgroundColor: "var(--sk-bg)",
                  borderColor: "var(--sk-line-strong)",
                  color: "var(--sk-fg)",
                }}
              >
                <Mail className="h-4 w-4" />
                <span>{lang === "en" ? "Email" : "Kirim Email"}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="sk-press inline-flex items-center gap-2 rounded-full border px-5 py-3 font-geist-mono text-[12px] transition hover:opacity-85"
                style={{
                  backgroundColor: "var(--sk-bg)",
                  borderColor: "var(--sk-line)",
                  color: "var(--sk-fg-muted)",
                }}
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" style={{ color: "var(--sk-fg-strong)" }} />
                    <span style={{ color: "var(--sk-fg-strong)" }}>
                      {lang === "en" ? "Copied!" : "Email Tersalin!"}
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>{site.email}</span>
                  </>
                )}
              </button>

              <Link
                href="/cv"
                className="sk-press inline-flex items-center gap-2 rounded-full border px-4 py-3 font-geist-mono text-[12px] transition hover:opacity-85"
                style={{
                  backgroundColor: "var(--sk-bg)",
                  borderColor: "var(--sk-line)",
                  color: "var(--sk-fg)",
                }}
              >
                <FileText className="h-3.5 w-3.5" />
                <span>{lang === "en" ? "CV / Resume" : "Lihat CV"}</span>
              </Link>
            </div>

            {/* Verified Social Channel Pills */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
              {VERIFIED_SOCIALS.map((ch) => {
                const Icon = ch.icon;
                return (
                  <a
                    key={ch.label}
                    href={ch.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-[12px] font-medium opacity-80 transition hover:-translate-y-0.5 hover:opacity-100"
                    style={{
                      borderColor: "var(--sk-line)",
                      backgroundColor: "var(--sk-bg)",
                      color: "var(--sk-fg)",
                    }}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{ch.label}</span>
                  </a>
                );
              })}
            </div>

            {/* Subtle Hand-Drawn 0xBagas Architectural Monogram Signature */}
            <div className="mt-8 flex justify-center">
              <svg
                aria-hidden="true"
                viewBox="0 0 180 40"
                fill="none"
                className="h-8 w-36 opacity-65"
              >
                {/* Stylized geometric '0x' + sweeping script flourish */}
                <motion.path
                  d="M22 28 C12 28, 12 10, 24 10 C35 10, 35 28, 22 28 Z M42 13 L56 27 M56 13 L42 27"
                  stroke="var(--sk-fg-strong)"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.7 }}
                  transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.path
                  d="M68 25 C72 10, 82 9, 80 25 C79 30, 92 14, 96 24 C100 16, 112 16, 113 24 C115 28, 127 16, 130 23 C136 28, 150 22, 166 20"
                  stroke="var(--sk-fg-dim)"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.7 }}
                  transition={{ duration: 1.15, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                />
              </svg>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Minimalist Footer Bar */}
      <div className="border-t" style={{ borderColor: "var(--sk-line)" }}>
        <div className="mx-auto flex max-w-[1160px] flex-col items-center justify-between gap-4 px-6 py-8 text-[13px] sm:flex-row">
          <BagasLogo size="sm" />

          <p style={{ color: "var(--sk-fg-dim)" }}>
            © 2026 0xbagas.web.id | {site.name}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-5" style={{ color: "var(--sk-fg-dim)" }}>
            <a href="#about" className="opacity-80 transition hover:opacity-100">
              {lang === "en" ? "About" : "Tentang"}
            </a>
            <a href="#projects" className="opacity-80 transition hover:opacity-100">
              Project
            </a>
            <a href="#animation" className="opacity-80 transition hover:opacity-100">
              {lang === "en" ? "Animation" : "Animasi"}
            </a>
            <a href="#lab" className="opacity-80 transition hover:opacity-100">
              0xLab
            </a>
            <a href="#skills" className="opacity-80 transition hover:opacity-100">
              Stack
            </a>
            <a href="#experience" className="opacity-80 transition hover:opacity-100">
              {lang === "en" ? "Career" : "Karier"}
            </a>
            <Link href="/cv" className="opacity-80 transition hover:opacity-100">
              CV
            </Link>
            <Link href="/privacy" className="opacity-80 transition hover:opacity-100">
              Privacy
            </Link>
          </div>
        </div>
      </div>

      <InquiryModal open={inquiryOpen} onClose={() => setInquiryOpen(false)} />
    </footer>
  );
}
