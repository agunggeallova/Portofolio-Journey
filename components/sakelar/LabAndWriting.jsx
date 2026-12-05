"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, FlaskConical, BookOpen, Clock } from "lucide-react";
import { Reveal, StaggerContainer, StaggerItem } from "./Reveal";
import LiveStatusTerminal from "./LiveStatusTerminal";
import { useLanguage } from "../../lib/LanguageContext";
import { translations } from "../../lib/translations";
import { mediumUrl } from "../../lib/site";

function formatShortDate(pub, lang) {
  if (!pub) return "";
  try {
    return new Date(pub).toLocaleDateString(lang === "en" ? "en-US" : "id-ID", {
      month: "short",
      year: "numeric",
    });
  } catch {
    return "";
  }
}

export default function LabAndWriting() {
  const { lang } = useLanguage();
  const lab = translations[lang]?.lab || translations.id.lab;
  const writing = translations[lang]?.writing || translations.id.writing;
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    let active = true;
    fetch("/api/medium")
      .then((r) => r.json())
      .then((data) => {
        if (active && Array.isArray(data?.articles)) {
          setArticles(data.articles);
        }
      })
      .catch(() => {
        // silent fallback to topic tags
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="lab"
      className="scroll-mt-20 border-b py-16 sm:py-[130px]"
      style={{ borderColor: "var(--sk-line)" }}
    >
      <div className="sk-container">
        {/* 0xLAB Interactive Experiments */}
        <Reveal>
          <span
            className="font-geist-mono inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.14em]"
            style={{ color: "var(--sk-fg-dim)" }}
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: "var(--sk-fg)" }}
            />
            0xLAB &amp; EXPERIMENTS
          </span>

          <h2
            className="mt-4 font-medium tracking-[-0.04em]"
            style={{
              fontSize: "clamp(30px, 3.6vw, 47px)",
              lineHeight: 1.13,
              color: "var(--sk-fg-strong)",
            }}
          >
            {lab.headingPre}
            <span style={{ color: "var(--sk-fg-dim)" }}>{lab.headingHighlight}</span>
          </h2>
          <p
            className="mt-3 max-w-[540px] text-[14.5px] sm:text-[15px]"
            style={{ color: "var(--sk-fg-muted)" }}
          >
            {lab.intro}
          </p>
        </Reveal>

        <StaggerContainer className="mt-8 grid gap-4 sm:mt-10 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {lab.experiments.map((exp) => (
            <StaggerItem key={exp.name}>
              <article className="sk-card group flex h-full flex-col overflow-hidden rounded-[20px] p-2 transition-all duration-300 hover:-translate-y-1">
                <div
                  className="flex flex-1 flex-col overflow-hidden rounded-[14px] border"
                  style={{
                    borderColor: "var(--sk-line)",
                    backgroundColor: "var(--sk-bg)",
                  }}
                >
                  {/* Monochrome Terminal Chrome */}
                  <div
                    className="flex items-center justify-between border-b px-4 py-3"
                    style={{
                      borderColor: "var(--sk-line)",
                      backgroundColor: "var(--sk-surface)",
                    }}
                  >
                    <span className="flex gap-1.5" aria-hidden="true">
                      <i className="inline-block h-2.5 w-2.5 rounded-full bg-current opacity-20" />
                      <i className="inline-block h-2.5 w-2.5 rounded-full bg-current opacity-20" />
                      <i className="inline-block h-2.5 w-2.5 rounded-full bg-current opacity-20" />
                    </span>
                    <span
                      className="font-geist-mono text-[10px] tracking-[0.12em]"
                      style={{ color: "var(--sk-fg-dim)" }}
                    >
                      {exp.index}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div
                      className="flex items-center gap-2 font-geist-mono text-[10.5px] tracking-[0.12em]"
                      style={{ color: "var(--sk-fg-dim)" }}
                    >
                      <FlaskConical className="h-3.5 w-3.5" style={{ color: "var(--sk-fg)" }} />
                      <span>{exp.category}</span>
                    </div>

                    <h3
                      className="mt-3 text-[20px] font-semibold tracking-tight sm:text-[22px]"
                      style={{ color: "var(--sk-fg-strong)" }}
                    >
                      {exp.name}
                    </h3>

                    <p
                      className="mt-3 flex-1 text-[13.5px] leading-[1.7] sm:text-[14px]"
                      style={{ color: "var(--sk-fg-muted)" }}
                    >
                      {exp.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {exp.stack.map((s) => (
                        <span
                          key={s}
                          className="font-geist-mono rounded-full border px-2.5 py-0.5 text-[10.5px]"
                          style={{
                            borderColor: "var(--sk-line)",
                            backgroundColor: "var(--sk-surface)",
                            color: "var(--sk-fg-muted)",
                          }}
                        >
                          {s}
                        </span>
                      ))}
                    </div>

                    <Link
                      href={exp.href}
                      className="sk-press mt-6 inline-flex items-center gap-2 self-start rounded-full px-4 py-2 font-geist-mono text-[11px] font-semibold tracking-[0.08em] transition hover:opacity-90"
                      style={{
                        backgroundColor: "var(--sk-btn-primary-bg)",
                        color: "var(--sk-btn-primary-fg)",
                      }}
                    >
                      <span>{lab.launch}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Bottom Row: Auto-Synced Medium Research + Running-Code Looping STATUS.LOG */}
        <div className="mt-6 grid gap-5 sm:mt-8 lg:grid-cols-12">
          {/* Auto-Synced Medium Research Card */}
          <Reveal className="min-w-0 lg:col-span-7">
            <div className="sk-card flex h-full w-full min-w-0 flex-col justify-between overflow-hidden rounded-[20px] p-2">
              <div
                className="flex h-full w-full min-w-0 flex-col justify-between overflow-hidden rounded-[14px] border p-5 sm:p-7"
                style={{
                  borderColor: "var(--sk-line)",
                  backgroundColor: "var(--sk-bg)",
                }}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span
                      className="font-geist-mono inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.14em]"
                      style={{ color: "var(--sk-fg-dim)" }}
                    >
                      <BookOpen className="h-3.5 w-3.5" style={{ color: "var(--sk-fg)" }} />
                      <span>
                        {lang === "en"
                          ? "RESEARCH & WRITING · AUTO-SYNC"
                          : "RISET & TULISAN · AUTO-UPDATE"}
                      </span>
                    </span>
                    <a
                      href={mediumUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-geist-mono text-[11px] font-medium hover:underline"
                      style={{ color: "var(--sk-fg-strong)" }}
                    >
                      <span>{writing.cta}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>

                  <p
                    className="mt-3 text-[14px] leading-[1.7] sm:text-[14.5px]"
                    style={{ color: "var(--sk-fg-muted)" }}
                  >
                    {writing.intro}
                  </p>

                  {/* Live Auto-Synced Medium Articles */}
                  {articles.length > 0 && (
                    <div className="mt-5 grid gap-2">
                      {articles.slice(0, 3).map((art) => (
                        <a
                          key={art.url}
                          href={art.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center justify-between gap-3 rounded-[12px] border px-3.5 py-2.5 transition-colors"
                          style={{
                            borderColor: "var(--sk-line)",
                            backgroundColor: "var(--sk-surface)",
                          }}
                        >
                          <div className="min-w-0 flex-1">
                            <div
                              className="truncate text-[13.5px] font-medium"
                              style={{ color: "var(--sk-fg-strong)" }}
                            >
                              {art.title}
                            </div>
                            <div
                              className="mt-0.5 flex items-center gap-2 font-geist-mono text-[10.5px]"
                              style={{ color: "var(--sk-fg-dim)" }}
                            >
                              <span>{formatShortDate(art.published, lang)}</span>
                              <span>·</span>
                              <span className="inline-flex items-center gap-1">
                                <Clock className="h-2.5 w-2.5" />
                                {art.readMin} min read
                              </span>
                            </div>
                          </div>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 shrink-0 opacity-60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                            style={{ color: "var(--sk-fg)" }}
                          />
                        </a>
                      ))}
                    </div>
                  )}

                  {/* Topic Pills */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {writing.topics.slice(0, 12).map((topic) => (
                      <span
                        key={topic}
                        className="font-geist-mono rounded-full border px-2.5 py-0.5 text-[10.5px]"
                        style={{
                          borderColor: "var(--sk-line)",
                          backgroundColor: "var(--sk-surface)",
                          color: "var(--sk-fg)",
                        }}
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>

                <div
                  className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t pt-4 font-geist-mono text-[11px] sm:text-[11.5px]"
                  style={{
                    borderColor: "var(--sk-line)",
                    color: "var(--sk-fg-dim)",
                  }}
                >
                  <span className="uppercase tracking-wider">{writing.publishedTitle}:</span>
                  {writing.published.map((pub) => (
                    <span key={pub} style={{ color: "var(--sk-fg)" }}>
                      ▸ {pub}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Running-Code Looping STATUS.LOG Live Terminal */}
          <Reveal delay={0.1} className="min-w-0 lg:col-span-5">
            <LiveStatusTerminal />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
