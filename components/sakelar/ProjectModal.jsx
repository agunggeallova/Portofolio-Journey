"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowUpRight, Code2, ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "../../lib/LanguageContext";

export default function ProjectModal({
  project,
  currentIndex = 0,
  totalCount = 1,
  onClose,
  onPrev,
  onNext,
  hasMultiple,
}) {
  const { lang } = useLanguage();
  const [gallerySelection, setGallerySelection] = useState({ id: null, idx: 0 });
  const slides = project?.gallery?.length ? project.gallery : null;
  const activeSlideIdx =
    slides && gallerySelection.id === project?.id && gallerySelection.idx < slides.length
      ? gallerySelection.idx
      : 0;
  const activeSlide = slides ? slides[activeSlideIdx] : null;
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && onPrev) onPrev();
      if (e.key === "ArrowRight" && onNext) onNext();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose, onPrev, onNext]);

  const ctaText =
    project?.liveLabel ||
    (project?.isInternalLive
      ? lang === "en"
        ? "Read Case Study"
        : "Baca Case Study"
      : lang === "en"
        ? "Open Project"
        : "Buka Project");

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 backdrop-blur-xl sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`Preview ${project.title}`}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="sk-card relative w-full max-w-5xl overflow-hidden rounded-[22px]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Cinema Top HUD Bar */}
            <div
              className="flex items-center justify-between gap-3 border-b px-4 py-3.5 sm:px-6"
              style={{ borderColor: "var(--sk-line)" }}
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <span
                  className="shrink-0 rounded-full border px-2.5 py-0.5 font-geist-mono text-[10.5px] font-medium"
                  style={{
                    borderColor: "var(--sk-line-strong)",
                    backgroundColor: "var(--sk-surface)",
                    color: "var(--sk-fg)",
                  }}
                >
                  {project.category}
                </span>
                <h3
                  className="truncate text-[15px] font-semibold tracking-tight sm:text-[17px]"
                  style={{ color: "var(--sk-fg-strong)" }}
                >
                  {project.title}
                </h3>
                {hasMultiple && (
                  <span
                    className="hidden font-geist-mono text-[11px] sm:inline"
                    style={{ color: "var(--sk-fg-dim)" }}
                  >
                    {String(currentIndex + 1).padStart(2, "0")} /{" "}
                    {String(totalCount).padStart(2, "0")}
                  </span>
                )}
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                {hasMultiple && (
                  <>
                    <button
                      type="button"
                      onClick={onPrev}
                      aria-label="Project sebelumnya"
                      className="rounded-full border p-2 transition hover:opacity-80"
                      style={{
                        borderColor: "var(--sk-line)",
                        backgroundColor: "var(--sk-surface)",
                        color: "var(--sk-fg)",
                      }}
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={onNext}
                      aria-label="Project berikutnya"
                      className="rounded-full border p-2 transition hover:opacity-80"
                      style={{
                        borderColor: "var(--sk-line)",
                        backgroundColor: "var(--sk-surface)",
                        color: "var(--sk-fg)",
                      }}
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Tutup modal"
                  className="rounded-full border p-2 transition hover:opacity-80"
                  style={{
                    borderColor: "var(--sk-line)",
                    backgroundColor: "var(--sk-surface)",
                    color: "var(--sk-fg)",
                  }}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Full 16:9 Visual Stage */}
            <div className="relative aspect-video w-full overflow-hidden bg-[#0c0c0e]">
              {activeSlide ? (
                activeSlide.aspect === "mobile" ? (
                  <div className="relative flex h-full w-full items-center justify-center bg-[#09090b] p-4 sm:p-6">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-25"
                      style={{
                        backgroundImage:
                          "radial-gradient(rgba(255,255,255,0.16) 1px, transparent 1px)",
                        backgroundSize: "20px 20px",
                      }}
                    />
                    <div className="relative z-[1] h-full overflow-hidden rounded-[22px] border border-white/15 bg-black shadow-2xl">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={activeSlide.src}
                        alt={`${project.title} - ${activeSlide.label}`}
                        className="h-full w-auto object-contain"
                      />
                    </div>
                  </div>
                ) : (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={activeSlide.src}
                    alt={`${project.title} - ${activeSlide.label}`}
                    className="h-full w-full object-cover"
                  />
                )
              ) : project.imageStyle === "logo-showcase" ? (
                <div className="relative flex h-full w-full flex-col items-center justify-center bg-[#0e0e11] p-10">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-30"
                    style={{
                      backgroundImage:
                        "radial-gradient(rgba(255,255,255,0.18) 1px, transparent 1px)",
                      backgroundSize: "24px 24px",
                    }}
                  />
                  <div className="pointer-events-none absolute h-64 w-64 rounded-full bg-white/[0.06] blur-3xl" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={project.image}
                    alt={project.alt}
                    className="relative z-[1] max-h-36 max-w-[280px] object-contain drop-shadow-[0_16px_36px_rgba(0,0,0,0.7)]"
                  />
                  <span className="font-geist-mono relative z-[1] mt-5 text-[11px] uppercase tracking-[0.16em] text-zinc-400">
                    {project.role} · {project.year}
                  </span>
                </div>
              ) : (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={project.image}
                  alt={project.alt}
                  className="h-full w-full object-cover"
                />
              )}
            </div>

            {/* Optional Multi-Screen Gallery Switcher Bar */}
            {slides && (
              <div
                className="flex flex-wrap items-center gap-1.5 border-t px-4 py-2.5 sm:px-6"
                style={{ borderColor: "var(--sk-line)", backgroundColor: "var(--sk-bg)" }}
              >
                {slides.map((slide, sIdx) => {
                  const isActive = sIdx === activeSlideIdx;
                  return (
                    <button
                      key={slide.src}
                      type="button"
                      onClick={() => setGallerySelection({ id: project.id, idx: sIdx })}
                      className="sk-press rounded-full border px-3 py-1 font-geist-mono text-[10.5px] font-medium transition"
                      style={{
                        borderColor: isActive ? "var(--sk-fg-strong)" : "var(--sk-line)",
                        backgroundColor: isActive ? "var(--sk-btn-primary-bg)" : "var(--sk-surface)",
                        color: isActive ? "var(--sk-btn-primary-fg)" : "var(--sk-fg-muted)",
                      }}
                    >
                      {lang === "en" ? slide.enLabel || slide.label : slide.label}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Bottom Editorial Info Dock (Strict Verified Links Only) */}
            <div
              className="flex flex-col gap-4 border-t p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6"
              style={{ borderColor: "var(--sk-line)" }}
            >
              <div className="space-y-2.5">
                <p
                  className="text-[13.5px] leading-relaxed sm:text-[14px]"
                  style={{ color: "var(--sk-fg-muted)" }}
                >
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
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

              {(project.liveUrl || project.caseStudyUrl || project.repoUrl) && (
                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  {project.liveUrl &&
                    (project.isInternalLive ? (
                      <Link
                        href={project.liveUrl}
                        onClick={onClose}
                        className="sk-press inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[12.5px] font-semibold transition hover:opacity-90"
                        style={{
                          backgroundColor: "var(--sk-btn-primary-bg)",
                          color: "var(--sk-btn-primary-fg)",
                        }}
                      >
                        <span>{ctaText}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    ) : (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="sk-press inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[12.5px] font-semibold transition hover:opacity-90"
                        style={{
                          backgroundColor: "var(--sk-btn-primary-bg)",
                          color: "var(--sk-btn-primary-fg)",
                        }}
                      >
                        <span>{ctaText}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ))}

                  {project.caseStudyUrl && (
                    <Link
                      href={project.caseStudyUrl}
                      onClick={onClose}
                      className="sk-press inline-flex items-center gap-1.5 rounded-full border px-4 py-2.5 text-[12.5px] font-medium transition hover:opacity-85"
                      style={{
                        borderColor: "var(--sk-line-strong)",
                        backgroundColor: "var(--sk-surface)",
                        color: "var(--sk-fg)",
                      }}
                    >
                      <span>Case Study</span>
                    </Link>
                  )}

                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sk-press inline-flex items-center gap-1.5 rounded-full border px-4 py-2.5 text-[12.5px] font-medium transition hover:opacity-85"
                      style={{
                        borderColor: "var(--sk-line-strong)",
                        backgroundColor: "var(--sk-surface)",
                        color: "var(--sk-fg)",
                      }}
                    >
                      <Code2 className="h-3.5 w-3.5" />
                      <span>Source</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
