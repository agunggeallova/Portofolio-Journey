"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Maximize2, Code2 } from "lucide-react";
import { useLanguage } from "../../lib/LanguageContext";

export default function ProjectCard({ project, onPreview, isHeroCard = false }) {
  const { lang } = useLanguage();
  const [imgError, setImgError] = useState(false);
  const [spot, setSpot] = useState({ x: 0, y: 0, active: false });
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setSpot({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const ctaText =
    project.liveLabel ||
    (project.isInternalLive
      ? lang === "en"
        ? "Read Case Study"
        : "Baca Case Study"
      : lang === "en"
        ? "Open Project"
        : "Buka Project");

  return (
    <motion.article
      ref={cardRef}
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
      className={`sk-card group relative flex flex-col overflow-hidden rounded-[22px] p-2.5 transition-all duration-300 hover:-translate-y-1 ${
        isHeroCard ? "lg:col-span-2 lg:grid lg:grid-cols-12 lg:gap-2" : ""
      }`}
    >
      {/* Interactive Cursor-Tracking Monochrome Spotlight Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 rounded-[22px] transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(500px circle at ${spot.x}px ${spot.y}px, rgba(255,255,255,0.065), transparent 60%)`,
        }}
      />

      {/* Double-Bezel Inset Media Stage */}
      <button
        type="button"
        onClick={() => onPreview(project)}
        aria-label={`Lihat tampilan penuh ${project.title}`}
        className={`relative w-full overflow-hidden rounded-[15px] border bg-[#0b0b0d] text-left focus:outline-none ${
          isHeroCard
            ? "aspect-[16/10] lg:col-span-7 lg:aspect-auto lg:min-h-[340px]"
            : "aspect-[16/10]"
        }`}
        style={{ borderColor: "var(--sk-line)" }}
      >
        {!imgError ? (
          project.imageStyle === "logo-showcase" ? (
            <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0d0d10] p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-30"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(255,255,255,0.18) 1px, transparent 1px)",
                  backgroundSize: "20px 20px",
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-52 w-52 rounded-full bg-white/[0.06] blur-3xl transition-transform duration-700 group-hover:scale-125"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.image}
                alt={project.alt}
                loading="lazy"
                onError={() => setImgError(true)}
                className={`relative z-[1] object-contain drop-shadow-[0_14px_30px_rgba(0,0,0,0.65)] transition-transform duration-500 ease-out group-hover:scale-110 ${
                  isHeroCard ? "max-h-28 max-w-[240px]" : "max-h-20 max-w-[180px]"
                }`}
              />
            </div>
          ) : (
            <div className="relative h-full w-full overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.image}
                alt={project.alt}
                loading="lazy"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/15" />
            </div>
          )
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-[#101012] p-6 text-center">
            <span className="font-geist-mono text-[11px] uppercase tracking-widest text-zinc-400">
              {project.category}
            </span>
            <span className="mt-1 text-sm font-semibold text-zinc-200">{project.title}</span>
          </div>
        )}

        {/* Top Floating Glass Meta Pills */}
        <div className="pointer-events-none absolute inset-x-3 top-3 z-[2] flex items-center justify-between gap-2">
          <span className="rounded-full border border-white/15 bg-black/60 px-3 py-1 font-geist-mono text-[10px] font-medium text-white backdrop-blur-md">
            {project.category}
          </span>
          <span className="rounded-full border border-white/15 bg-black/60 px-2.5 py-1 font-geist-mono text-[10px] text-zinc-300 backdrop-blur-md">
            {project.year}
          </span>
        </div>

        {/* Bottom-Right Glass Expand Trigger */}
        <div className="pointer-events-none absolute bottom-3 right-3 z-[2] translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/75 px-3 py-1.5 text-[11px] font-medium text-white shadow-lg backdrop-blur-md">
            <Maximize2 className="h-3 w-3" />
            <span>{lang === "en" ? "Enlarge" : "Perbesar"}</span>
          </span>
        </div>
      </button>

      {/* Editorial Content Panel */}
      <div
        className={`relative z-[2] flex flex-1 flex-col justify-between px-3.5 pb-3 pt-4 sm:px-4 sm:pb-4 ${
          isHeroCard ? "lg:col-span-5 lg:p-6" : ""
        }`}
      >
        <div>
          <div
            className="font-geist-mono text-[10.5px] uppercase tracking-[0.12em]"
            style={{ color: "var(--sk-fg-dim)" }}
          >
            {project.role}
          </div>

          <h3
            className={`mt-1.5 font-semibold tracking-[-0.03em] ${
              isHeroCard ? "text-[22px] sm:text-[25px]" : "text-[18px] sm:text-[19.5px]"
            }`}
            style={{ color: "var(--sk-fg-strong)" }}
          >
            {project.title}
          </h3>

          <p
            className="mt-2.5 text-[13.5px] leading-[1.68] sm:text-[14px]"
            style={{ color: "var(--sk-fg-muted)" }}
          >
            {project.description}
          </p>

          {/* Minimal Tech Tags */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="font-geist-mono rounded-full border px-2.5 py-0.5 text-[10.5px]"
                style={{
                  borderColor: "var(--sk-line)",
                  backgroundColor: "var(--sk-bg)",
                  color: "var(--sk-fg-muted)",
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Strict Conditional Action Row: wraps cleanly on narrow tablet cards without breaking button text */}
        <div
          className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t pt-3.5"
          style={{ borderColor: "var(--sk-line)" }}
        >
          {project.liveUrl ? (
            project.isInternalLive ? (
              <Link
                href={project.liveUrl}
                className="sk-press group/link inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 text-[12px] font-semibold transition hover:opacity-90"
                style={{
                  backgroundColor: "var(--sk-btn-primary-bg)",
                  color: "var(--sk-btn-primary-fg)",
                }}
              >
                <span>{ctaText}</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
              </Link>
            ) : (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sk-press group/link inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 text-[12px] font-semibold transition hover:opacity-90"
                style={{
                  backgroundColor: "var(--sk-btn-primary-bg)",
                  color: "var(--sk-btn-primary-fg)",
                }}
              >
                <span>{ctaText}</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
              </a>
            )
          ) : (
            <span
              className="font-geist-mono text-[11px]"
              style={{ color: "var(--sk-fg-dim)" }}
            >
              Internal / Private
            </span>
          )}

          <div className="flex shrink-0 items-center gap-1.5">
            {project.caseStudyUrl && (
              <Link
                href={project.caseStudyUrl}
                className="sk-press inline-flex h-8 shrink-0 items-center whitespace-nowrap rounded-full border px-3 font-geist-mono text-[10.5px] font-medium transition hover:opacity-85"
                style={{
                  borderColor: "var(--sk-line-strong)",
                  backgroundColor: "var(--sk-bg)",
                  color: "var(--sk-fg)",
                }}
              >
                Case Study
              </Link>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Source Code (GitHub)"
                aria-label={`Source code ${project.title}`}
                className="sk-press inline-flex h-8 w-8 items-center justify-center rounded-full border transition hover:opacity-80"
                style={{
                  borderColor: "var(--sk-line-strong)",
                  backgroundColor: "var(--sk-bg)",
                  color: "var(--sk-fg)",
                }}
              >
                <Code2 className="h-3.5 w-3.5" />
              </a>
            )}
            <button
              type="button"
              onClick={() => onPreview(project)}
              title="Preview penuh"
              aria-label={`Preview ${project.title}`}
              className="sk-press inline-flex h-8 w-8 items-center justify-center rounded-full border transition hover:opacity-80"
              style={{
                borderColor: "var(--sk-line-strong)",
                backgroundColor: "var(--sk-bg)",
                color: "var(--sk-fg)",
              }}
            >
              <Maximize2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
