"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Sun, Moon, Send, Mail } from "lucide-react";
import { useLanguage } from "../lib/LanguageContext";
import { useTheme } from "./sakelar/ThemeContext";
import { translations } from "../lib/translations";
import { caseStudies, caseStudySlugs } from "../lib/caseStudies";
import { site, telegramUrl } from "../lib/site";
import BagasLogo from "./sakelar/BagasLogo";
import { Reveal } from "./sakelar/Reveal";

export default function CaseStudyView({ slug }) {
  const pathname = usePathname();
  const { lang, setLang } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const t = translations[lang]?.caseStudy || translations.id.caseStudy;
  const study = caseStudies[slug]?.[lang] || caseStudies[slug]?.id;

  const isIdRoute = typeof pathname === "string" && pathname.startsWith("/id");
  const idx = caseStudySlugs.indexOf(slug);
  const prevSlug =
    idx >= 0 ? caseStudySlugs[(idx - 1 + caseStudySlugs.length) % caseStudySlugs.length] : null;
  const nextSlug = idx >= 0 ? caseStudySlugs[(idx + 1) % caseStudySlugs.length] : null;
  const prevStudy = prevSlug ? caseStudies[prevSlug]?.[lang] || caseStudies[prevSlug]?.id : null;
  const nextStudy = nextSlug ? caseStudies[nextSlug]?.[lang] || caseStudies[nextSlug]?.id : null;
  const makeWorkHref = (targetSlug) => `${isIdRoute ? "/id" : ""}/work/${targetSlug}`;

  if (!study) return null;

  return (
    <div
      className="min-h-screen pb-20"
      style={{ backgroundColor: "var(--sk-bg)", color: "var(--sk-fg)" }}
    >
      {/* Floating Top Glass Dock */}
      <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4">
        <div className="sk-floating-dock mx-auto flex h-[58px] max-w-[1040px] items-center justify-between gap-2 rounded-full px-3.5 sm:px-5">
          <div className="flex min-w-0 items-center gap-2.5 sm:gap-4">
            <BagasLogo size="sm" href="/" compactOnMobile />
            <span className="h-4 w-px shrink-0" style={{ backgroundColor: "var(--sk-line)" }} />
            <Link
              href="/#projects"
              aria-label={t.back}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-[12px] font-medium opacity-85 transition-opacity hover:opacity-100 sm:border-0 sm:px-0 sm:py-0 sm:text-[12.5px]"
              style={{
                borderColor: "var(--sk-line)",
                color: "var(--sk-fg)",
              }}
            >
              <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden sm:inline">{t.back}</span>
            </Link>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="sk-press inline-flex h-8 w-8 items-center justify-center rounded-full border"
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
              onClick={() => setLang(lang === "en" ? "id" : "en")}
              className="sk-press inline-flex h-8 items-center justify-center rounded-full border px-2.5 font-geist-mono text-[11px] font-semibold"
              style={{
                borderColor: "var(--sk-line)",
                backgroundColor: "var(--sk-surface)",
                color: "var(--sk-fg)",
              }}
            >
              {lang === "en" ? "EN" : "ID"}
            </button>
          </div>
        </div>
      </header>

      <article className="sk-container pt-14 sm:pt-20">
        {/* Case Study Hero Header */}
        <Reveal>
          <span
            className="font-geist-mono inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-[10.5px] uppercase tracking-[0.14em]"
            style={{
              borderColor: "var(--sk-line-strong)",
              backgroundColor: "var(--sk-surface)",
              color: "var(--sk-fg-muted)",
            }}
          >
            {study.category}
          </span>

          <h1
            className="mt-5 font-semibold tracking-[-0.045em]"
            style={{
              fontSize: "clamp(38px, 6vw, 68px)",
              lineHeight: 1.04,
              color: "var(--sk-fg-strong)",
            }}
          >
            {study.name}
          </h1>

          <p
            className="mt-4 max-w-[720px] text-[18px] leading-[1.5] tracking-[-0.01em] sm:text-[22px]"
            style={{ color: "var(--sk-fg-muted)" }}
          >
            {study.tagline}
          </p>

          {/* Stack Pills + Optional Live Website CTA */}
          <div className="mt-6 flex flex-wrap items-center gap-2">
            {study.liveHref && (
              <a
                href={study.liveHref}
                target="_blank"
                rel="noopener noreferrer"
                className="sk-press mr-2 inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[12px] font-semibold transition hover:opacity-90"
                style={{
                  backgroundColor: "var(--sk-btn-primary-bg)",
                  color: "var(--sk-btn-primary-fg)",
                }}
              >
                <span>{lang === "en" ? "Visit Live Website" : "Kunjungi Website"}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            {study.stack.map((s) => (
              <span
                key={s}
                className="font-geist-mono rounded-full border px-3 py-1 text-[11px]"
                style={{
                  borderColor: "var(--sk-line)",
                  backgroundColor: "var(--sk-surface)",
                  color: "var(--sk-fg)",
                }}
              >
                {s}
              </span>
            ))}
          </div>
        </Reveal>

        {/* Optional Real UI & Product Screenshot Showcase */}
        {study.screenshots && (
          <Reveal delay={0.1} className="mt-8 space-y-6">
            {/* Widescreen Showcase */}
            <div className="sk-card rounded-[22px] p-6 sm:p-8">
              <div
                className="font-geist-mono text-[11px] uppercase tracking-[0.14em]"
                style={{ color: "var(--sk-fg-dim)" }}
              >
                {study.screenshots.wideTitle}
              </div>

              <div
                className={`mt-6 grid gap-5 ${
                  study.screenshots.wide.length === 2 || study.screenshots.wide.length === 4
                    ? "md:grid-cols-2"
                    : "lg:grid-cols-3"
                }`}
              >
                {study.screenshots.wide.map((shot) => (
                  <figure
                    key={shot.src}
                    className="overflow-hidden rounded-[16px] border"
                    style={{
                      borderColor: "var(--sk-line)",
                      backgroundColor: "var(--sk-bg)",
                    }}
                  >
                    <div className="aspect-video w-full overflow-hidden bg-[#09090b]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={shot.src}
                        alt={shot.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                      />
                    </div>
                    <figcaption className="p-4">
                      <h3
                        className="text-[14px] font-semibold tracking-tight"
                        style={{ color: "var(--sk-fg-strong)" }}
                      >
                        {shot.title}
                      </h3>
                      <p
                        className="mt-1.5 text-[12.5px] leading-relaxed"
                        style={{ color: "var(--sk-fg-muted)" }}
                      >
                        {shot.desc}
                      </p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>

            {/* Mobile Mini App Screens Showcase */}
            {study.screenshots.mobile && (
              <div className="sk-card rounded-[22px] p-6 sm:p-8">
                <div
                  className="font-geist-mono text-[11px] uppercase tracking-[0.14em]"
                  style={{ color: "var(--sk-fg-dim)" }}
                >
                  {study.screenshots.mobileTitle}
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
                  {study.screenshots.mobile.map((screen) => (
                    <figure
                      key={screen.src}
                      className="overflow-hidden rounded-[18px] border p-2"
                      style={{
                        borderColor: "var(--sk-line)",
                        backgroundColor: "var(--sk-bg)",
                      }}
                    >
                      <div className="overflow-hidden rounded-[12px] bg-black">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={screen.src}
                          alt={screen.label}
                          loading="lazy"
                          className="h-auto w-full object-contain"
                        />
                      </div>
                      <figcaption
                        className="font-geist-mono px-1.5 pb-1 pt-2.5 text-center text-[10.5px]"
                        style={{ color: "var(--sk-fg-muted)" }}
                      >
                        {screen.label}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            )}
          </Reveal>
        )}

        {/* Overview & Context Bento Pair */}
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <Reveal>
            <div className="sk-card h-full rounded-[20px] p-6 sm:p-8">
              <div
                className="font-geist-mono text-[11px] uppercase tracking-[0.14em]"
                style={{ color: "var(--sk-fg-dim)" }}
              >
                {t.sections.overview}
              </div>
              <p
                className="mt-4 text-[15px] leading-[1.75]"
                style={{ color: "var(--sk-fg-muted)" }}
              >
                {study.overview}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="sk-card h-full rounded-[20px] p-6 sm:p-8">
              <div
                className="font-geist-mono text-[11px] uppercase tracking-[0.14em]"
                style={{ color: "var(--sk-fg-dim)" }}
              >
                {t.sections.context}
              </div>
              <p
                className="mt-4 text-[15px] leading-[1.75]"
                style={{ color: "var(--sk-fg-muted)" }}
              >
                {study.context}
              </p>
            </div>
          </Reveal>
        </div>

        {/* What I Worked On Bento Grid */}
        <Reveal delay={0.12} className="mt-8">
          <div className="sk-card rounded-[22px] p-6 sm:p-8">
            <div
              className="font-geist-mono text-[11px] uppercase tracking-[0.14em]"
              style={{ color: "var(--sk-fg-dim)" }}
            >
              {t.sections.worked}
            </div>

            {typeof study.worked[0] === "string" ? (
              <ul className="mt-6 grid gap-3 sm:grid-cols-2 list-none p-0 m-0">
                {study.worked.map((item, i) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-[14px] border p-4 text-[14px]"
                    style={{
                      borderColor: "var(--sk-line)",
                      backgroundColor: "var(--sk-bg)",
                      color: "var(--sk-fg)",
                    }}
                  >
                    <span
                      className="font-geist-mono text-[11px] pt-0.5"
                      style={{ color: "var(--sk-fg-dim)" }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {study.worked.map((item, i) => (
                  <div
                    key={item.title}
                    className="rounded-[16px] border p-5"
                    style={{
                      borderColor: "var(--sk-line)",
                      backgroundColor: "var(--sk-bg)",
                    }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3
                        className="font-geist-mono text-[12px] font-semibold tracking-[0.08em]"
                        style={{ color: "var(--sk-fg-strong)" }}
                      >
                        {item.title}
                      </h3>
                      <span
                        className="font-geist-mono text-[11px]"
                        style={{ color: "var(--sk-fg-dim)" }}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <p
                      className="mt-2.5 text-[13.5px] leading-[1.7]"
                      style={{ color: "var(--sk-fg-muted)" }}
                    >
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </Reveal>

        {/* Approach Section */}
        <Reveal delay={0.16} className="mt-8">
          <div className="sk-card rounded-[22px] p-6 sm:p-8">
            <div
              className="font-geist-mono text-[11px] uppercase tracking-[0.14em]"
              style={{ color: "var(--sk-fg-dim)" }}
            >
              {t.sections.approach}
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {study.approach.map((step, i) => (
                <div
                  key={i}
                  className="rounded-[16px] border p-5"
                  style={{
                    borderColor: "var(--sk-line)",
                    backgroundColor: "var(--sk-bg)",
                  }}
                >
                  <span
                    className="font-geist-mono inline-flex h-7 w-7 items-center justify-center rounded-full border text-[11px]"
                    style={{
                      borderColor: "var(--sk-line-strong)",
                      color: "var(--sk-fg-strong)",
                    }}
                  >
                    {i + 1}
                  </span>
                  <p
                    className="mt-3.5 text-[14px] leading-[1.7]"
                    style={{ color: "var(--sk-fg-muted)" }}
                  >
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Next / Previous Case Study Switcher */}
        {prevStudy && nextStudy && (
          <Reveal delay={0.18} className="mt-10">
            <div className="grid gap-4 sm:grid-cols-2">
              <Link
                href={makeWorkHref(prevSlug)}
                className="sk-card group flex items-center justify-between gap-4 rounded-[18px] p-5 transition hover:-translate-y-0.5"
              >
                <div className="min-w-0">
                  <div
                    className="font-geist-mono inline-flex items-center gap-1.5 text-[10.5px] uppercase tracking-[0.12em]"
                    style={{ color: "var(--sk-fg-dim)" }}
                  >
                    <ArrowLeft className="h-3 w-3 transition-transform group-hover:-translate-x-0.5" />
                    <span>{lang === "en" ? "Previous Case Study" : "Case Study Sebelumnya"}</span>
                  </div>
                  <div
                    className="mt-1.5 truncate text-[16px] font-semibold tracking-tight"
                    style={{ color: "var(--sk-fg-strong)" }}
                  >
                    {prevStudy.name}
                  </div>
                  <div className="font-geist-mono mt-0.5 truncate text-[11px]" style={{ color: "var(--sk-fg-muted)" }}>
                    {prevStudy.category}
                  </div>
                </div>
              </Link>

              <Link
                href={makeWorkHref(nextSlug)}
                className="sk-card group flex items-center justify-between gap-4 rounded-[18px] p-5 text-right transition hover:-translate-y-0.5"
              >
                <div className="min-w-0 flex-1">
                  <div
                    className="font-geist-mono inline-flex items-center justify-end gap-1.5 text-[10.5px] uppercase tracking-[0.12em]"
                    style={{ color: "var(--sk-fg-dim)" }}
                  >
                    <span>{lang === "en" ? "Next Case Study" : "Case Study Berikutnya"}</span>
                    <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                  </div>
                  <div
                    className="mt-1.5 truncate text-[16px] font-semibold tracking-tight"
                    style={{ color: "var(--sk-fg-strong)" }}
                  >
                    {nextStudy.name}
                  </div>
                  <div className="font-geist-mono mt-0.5 truncate text-[11px]" style={{ color: "var(--sk-fg-muted)" }}>
                    {nextStudy.category}
                  </div>
                </div>
              </Link>
            </div>
          </Reveal>
        )}

        {/* Footer Note + Navigation CTAs */}
        <div className="mt-10 flex flex-col items-start justify-between gap-6 border-t pt-8 sm:flex-row sm:items-center" style={{ borderColor: "var(--sk-line)" }}>
          <p className="font-geist-mono max-w-[520px] text-[11.5px] leading-relaxed" style={{ color: "var(--sk-fg-dim)" }}>
            {t.note}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/#projects"
              className="sk-press inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-[13px] font-medium transition hover:opacity-85"
              style={{
                borderColor: "var(--sk-line-strong)",
                backgroundColor: "var(--sk-surface)",
                color: "var(--sk-fg)",
              }}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{t.back}</span>
            </Link>

            <a
              href={telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="sk-press inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-semibold transition hover:opacity-90"
              style={{
                backgroundColor: "var(--sk-btn-primary-bg)",
                color: "var(--sk-btn-primary-fg)",
              }}
            >
              <Send className="h-3.5 w-3.5" />
              <span>Telegram</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <a
              href={`mailto:${site.email}`}
              className="sk-press inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-[13px] font-medium transition hover:opacity-85"
              style={{
                borderColor: "var(--sk-line)",
                backgroundColor: "var(--sk-surface)",
                color: "var(--sk-fg)",
              }}
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Email</span>
            </a>
          </div>
        </div>
      </article>
    </div>
  );
}
