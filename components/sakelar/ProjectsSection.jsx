"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X } from "lucide-react";
import { projectsData, projectCategories } from "../../data/projects";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import { Reveal } from "./Reveal";
import { useLanguage } from "../../lib/LanguageContext";

export default function ProjectsSection() {
  const { lang } = useLanguage();
  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [selectedIdx, setSelectedIdx] = useState(null);

  const localizedProjects = useMemo(() => {
    if (lang !== "en") return projectsData;
    return projectsData.map((p) => (p.en ? { ...p, ...p.en } : p));
  }, [lang]);

  const categoryCounts = useMemo(() => {
    const map = { All: localizedProjects.length };
    for (const p of localizedProjects) {
      map[p.category] = (map[p.category] || 0) + 1;
    }
    return map;
  }, [localizedProjects]);

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return localizedProjects.filter((p) => {
      const catMatch = activeCategory === "All" || p.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.role.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [localizedProjects, activeCategory, query]);

  const selectedProject =
    selectedIdx !== null && filteredProjects[selectedIdx] ? filteredProjects[selectedIdx] : null;

  const handlePrev = () => {
    if (selectedIdx === null || filteredProjects.length < 2) return;
    setSelectedIdx((selectedIdx - 1 + filteredProjects.length) % filteredProjects.length);
  };

  const handleNext = () => {
    if (selectedIdx === null || filteredProjects.length < 2) return;
    setSelectedIdx((selectedIdx + 1) % filteredProjects.length);
  };

  const showHeroSpan = activeCategory === "All" && query.trim() === "";

  return (
    <section
      id="projects"
      className="scroll-mt-20 border-b py-16 sm:py-[130px]"
      style={{ borderColor: "var(--sk-line)" }}
    >
      <div className="sk-container">
        {/* Editorial Split Header */}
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
              {lang === "en" ? "SELECTED WORK" : "PROJECT PILIHAN"}
            </span>

            <h2
              className="mt-4 font-medium tracking-[-0.04em]"
              style={{
                fontSize: "clamp(32px, 3.8vw, 50px)",
                lineHeight: 1.09,
                color: "var(--sk-fg-strong)",
              }}
            >
              {lang === "en" ? (
                <>
                  Built across Web3,
                  <span className="block" style={{ color: "var(--sk-fg-dim)" }}>
                    products &amp; ecosystems.
                  </span>
                </>
              ) : (
                <>
                  Kumpulan project nyata,
                  <span className="block" style={{ color: "var(--sk-fg-dim)" }}>
                    dari produk sampai ekosistem.
                  </span>
                </>
              )}
            </h2>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <p className="text-[14.5px] leading-[1.7] sm:text-[15px]" style={{ color: "var(--sk-fg-muted)" }}>
              {lang === "en"
                ? "A curated bento showcase of exchanges, DApp tools, DeFi growth, and research I've hands-on contributed to."
                : "Pilihan project dari crypto exchange, tool Web3, growth DeFi, sampai riset yang saya garap langsung."}
            </p>
          </Reveal>
        </div>

        {/* Modern Segmented Glass Filter Dock + Pill Search */}
        <Reveal delay={0.1}>
          <div className="mt-9 flex flex-col gap-3 sm:mt-11 lg:flex-row lg:items-center lg:justify-between">
            <div
              className="flex flex-wrap items-center gap-1 rounded-[14px] border p-1"
              style={{
                borderColor: "var(--sk-line)",
                backgroundColor: "var(--sk-surface)",
              }}
            >
              {projectCategories.map((category) => {
                const isActive = activeCategory === category;
                const count = categoryCounts[category] || 0;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => {
                      setActiveCategory(category);
                      setSelectedIdx(null);
                    }}
                    className="relative inline-flex items-center gap-1.5 rounded-[10px] px-3.5 py-1.5 text-[12.5px] font-medium transition-colors"
                    style={{
                      color: isActive ? "var(--sk-fg-strong)" : "var(--sk-fg-muted)",
                    }}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeProjectDock"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-[10px] border shadow-sm"
                        style={{
                          backgroundColor: "var(--sk-bg)",
                          borderColor: "var(--sk-line-strong)",
                        }}
                      />
                    )}
                    <span>{category}</span>
                    <span
                      className="font-geist-mono text-[10px] opacity-60"
                      style={{ color: isActive ? "var(--sk-fg)" : "var(--sk-fg-dim)" }}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Sleek Pill Search */}
            <div
              className="flex h-[42px] w-full items-center gap-2 rounded-[12px] border px-3.5 transition-colors lg:w-[270px]"
              style={{
                borderColor: "var(--sk-line)",
                backgroundColor: "var(--sk-surface)",
              }}
            >
              <Search className="h-3.5 w-3.5 shrink-0" style={{ color: "var(--sk-fg-dim)" }} />
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIdx(null);
                }}
                placeholder={lang === "en" ? "Filter by name or stack..." : "Cari nama atau stack..."}
                className="w-full bg-transparent text-[13px] outline-none"
                style={{ color: "var(--sk-fg)" }}
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Hapus pencarian"
                  className="rounded-full p-0.5 opacity-60 hover:opacity-100"
                  style={{ color: "var(--sk-fg)" }}
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </Reveal>

        {/* Super-Modern Asymmetric Bento Grid (zero orphan slots) */}
        <motion.div layout className="mt-8 grid gap-5 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const isFirstHero = showHeroSpan && idx === 0;
              const isLastOrphan =
                showHeroSpan &&
                filteredProjects.length > 2 &&
                idx === filteredProjects.length - 1 &&
                (filteredProjects.length - 1) % 2 === 1;
              return (
                <ProjectCard
                  key={project.id}
                  project={project}
                  isHeroCard={isFirstHero || isLastOrphan}
                  onPreview={() => setSelectedIdx(idx)}
                />
              );
            })}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <div
            className="mt-8 rounded-[16px] border py-14 text-center text-[14px]"
            style={{
              borderColor: "var(--sk-line)",
              backgroundColor: "var(--sk-surface)",
              color: "var(--sk-fg-muted)",
            }}
          >
            {lang === "en"
              ? "No projects match that filter."
              : "Belum ada project yang cocok sama pencarian itu."}
          </div>
        )}
      </div>

      {/* Cinema Lightbox Modal */}
      <ProjectModal
        project={selectedProject}
        currentIndex={selectedIdx ?? 0}
        totalCount={filteredProjects.length}
        onClose={() => setSelectedIdx(null)}
        onPrev={handlePrev}
        onNext={handleNext}
        hasMultiple={filteredProjects.length > 1}
      />
    </section>
  );
}
