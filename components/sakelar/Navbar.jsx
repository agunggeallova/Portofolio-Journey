"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sun, Command } from "lucide-react";
import { useTheme } from "./ThemeContext";
import { useLanguage } from "../../lib/LanguageContext";
import BagasLogo from "./BagasLogo";
import CommandPalette from "./CommandPalette";

const navItems = {
  id: [
    { id: "about", label: "Tentang", href: "#about" },
    { id: "projects", label: "Project", href: "#projects" },
    { id: "animation", label: "Animasi", href: "#animation" },
    { id: "lab", label: "0xLab", href: "#lab" },
    { id: "skills", label: "Stack", href: "#skills" },
    { id: "experience", label: "Karier", href: "#experience" },
    { id: "faq", label: "FAQ", href: "#faq" },
  ],
  en: [
    { id: "about", label: "About", href: "#about" },
    { id: "projects", label: "Work", href: "#projects" },
    { id: "animation", label: "Animation", href: "#animation" },
    { id: "lab", label: "0xLab", href: "#lab" },
    { id: "skills", label: "Stack", href: "#skills" },
    { id: "experience", label: "Career", href: "#experience" },
    { id: "faq", label: "FAQ", href: "#faq" },
  ],
};

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { lang, setLang } = useLanguage();
  const [activeSection, setActiveSection] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);

  const links = navItems[lang] || navItems.id;

  // Global Cmd+K / Ctrl+K shortcut
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Scroll-Spy IntersectionObserver for smooth sliding active pill
  useEffect(() => {
    const ids = [
      "home",
      "about",
      "projects",
      "animation",
      "lab",
      "skills",
      "experience",
      "faq",
      "contact",
    ];
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          const id = visible[0].target.id;
          setActiveSection(id === "home" ? "" : id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4">
        <div className="sk-floating-dock mx-auto flex h-[58px] max-w-[1080px] items-center justify-between rounded-full px-3.5 sm:px-5">
          {/* Animated Bagas Text Logo */}
          <BagasLogo size="sm" />

          {/* Desktop Navigation with Sliding Scroll-Spy Pill (lg+ so 768px tablet never overflows) */}
          <nav
            className="hidden items-center gap-1 lg:flex"
            aria-label="Main navigation"
          >
            {links.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className="relative rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors"
                  style={{
                    color: isActive ? "var(--sk-fg-strong)" : "var(--sk-nav-fg)",
                  }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navActivePill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full border"
                      style={{
                        backgroundColor: "var(--sk-pill-active)",
                        borderColor: "var(--sk-line-strong)",
                      }}
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right Controls: Cmd+K + Theme + Lang + Pill CTA */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Command Palette Trigger */}
            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              aria-label="Buka Command Palette"
              title="Command Palette (Ctrl+K / ⌘K)"
              className="sk-press hidden h-8 items-center gap-1.5 rounded-full border px-2.5 font-geist-mono text-[11px] transition-opacity hover:opacity-100 opacity-85 lg:inline-flex"
              style={{
                borderColor: "var(--sk-line)",
                backgroundColor: "var(--sk-surface)",
                color: "var(--sk-fg-muted)",
              }}
            >
              <Command className="h-3 w-3" />
              <span>K</span>
            </button>

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Gunakan mode terang" : "Gunakan mode gelap"}
              className="sk-press inline-flex h-8 w-8 items-center justify-center rounded-full border transition-colors"
              style={{
                borderColor: "var(--sk-line)",
                backgroundColor: "var(--sk-surface)",
                color: "var(--sk-fg)",
              }}
            >
              <motion.span
                key={theme}
                initial={{ rotate: -40, opacity: 0, scale: 0.7 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                transition={{ duration: 0.22 }}
                className="inline-flex"
              >
                {theme === "dark" ? (
                  <Sun className="h-3.5 w-3.5" />
                ) : (
                  <Moon className="h-3.5 w-3.5" />
                )}
              </motion.span>
            </button>

            {/* Language Switcher */}
            <button
              type="button"
              onClick={() => setLang(lang === "en" ? "id" : "en")}
              aria-label="Switch language"
              className="sk-press inline-flex h-8 items-center justify-center rounded-full border px-2.5 font-geist-mono text-[11px] font-semibold transition-opacity hover:opacity-100"
              style={{
                borderColor: "var(--sk-line)",
                backgroundColor: "var(--sk-surface)",
                color: "var(--sk-fg)",
              }}
            >
              {lang === "en" ? "EN" : "ID"}
            </button>

            {/* Primary Pill CTA */}
            <a
              href="#contact"
              className="sk-press hidden rounded-full px-4 py-1.5 text-[12.5px] font-semibold transition-all duration-150 sm:inline-flex"
              style={{
                backgroundColor: "var(--sk-btn-primary-bg)",
                color: "var(--sk-btn-primary-fg)",
              }}
            >
              {lang === "en" ? "Let's Talk" : "Kontak"}
            </a>

            {/* Mobile & Tablet Hamburger Morph */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-8 w-8 flex-col items-center justify-center gap-1 rounded-full border lg:hidden"
              style={{
                borderColor: "var(--sk-line)",
                backgroundColor: "var(--sk-surface)",
              }}
            >
              <span
                className={`block h-[1.5px] w-3.5 transition-transform duration-200 ${
                  mobileOpen ? "translate-y-[2.5px] rotate-45" : ""
                }`}
                style={{ backgroundColor: "var(--sk-fg)" }}
              />
              <span
                className={`block h-[1.5px] w-3.5 transition-transform duration-200 ${
                  mobileOpen ? "-translate-y-[2.5px] -rotate-45" : ""
                }`}
                style={{ backgroundColor: "var(--sk-fg)" }}
              />
            </button>
          </div>
        </div>

        {/* Animated Floating Mobile Menu Card */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="sk-floating-dock mx-auto mt-2 max-w-[1080px] overflow-hidden rounded-[22px] p-4 lg:hidden"
            >
              <nav className="flex flex-col gap-1">
                {links.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-[12px] px-3.5 py-2.5 text-[14.5px] font-medium transition-colors hover:bg-white/[0.06]"
                    style={{ color: "var(--sk-fg-strong)" }}
                  >
                    {item.label}
                  </a>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    setCmdOpen(true);
                  }}
                  className="mt-1 flex items-center justify-between rounded-[12px] border px-3.5 py-2.5 text-left text-[13.5px] font-medium"
                  style={{
                    borderColor: "var(--sk-line)",
                    backgroundColor: "var(--sk-surface)",
                    color: "var(--sk-fg)",
                  }}
                >
                  <span>{lang === "en" ? "Quick Actions" : "Menu Cepat"}</span>
                  <Command className="h-3.5 w-3.5 opacity-70" />
                </button>
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="mt-2 rounded-full px-5 py-2.5 text-center text-[13.5px] font-semibold"
                  style={{
                    backgroundColor: "var(--sk-btn-primary-bg)",
                    color: "var(--sk-btn-primary-fg)",
                  }}
                >
                  {lang === "en" ? "Let's Talk" : "Hubungi Saya"}
                </a>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <CommandPalette open={cmdOpen} onClose={() => setCmdOpen(false)} />
    </>
  );
}
