"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useLanguage } from "../../lib/LanguageContext";

export default function FloatingScrollTop() {
  const { lang } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 560);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          initial={{ opacity: 0, y: 14, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.92 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          aria-label={lang === "en" ? "Back to top" : "Kembali ke atas"}
          className="sk-floating-dock sk-press fixed bottom-4 right-4 z-30 inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 font-geist-mono text-[11px] font-medium transition hover:-translate-y-0.5 sm:bottom-6 sm:right-6"
          style={{ color: "var(--sk-fg-strong)" }}
        >
          <ArrowUp className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">{lang === "en" ? "Top" : "Atas"}</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
