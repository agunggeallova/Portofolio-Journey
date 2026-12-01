"use client";

import Link from "next/link";
import { ArrowLeft, Sun, Moon } from "lucide-react";
import { useTheme } from "../sakelar/ThemeContext";
import { useLanguage } from "../../lib/LanguageContext";
import BagasLogo from "../sakelar/BagasLogo";

export default function LabHeader({ active = "scanner" }) {
  const { theme, toggleTheme } = useTheme();
  const { lang, setLang } = useLanguage();
  const isEn = lang === "en";

  return (
    <header className="sticky top-0 z-40 px-2.5 pt-3 sm:px-6 sm:pt-4">
      <div className="sk-floating-dock mx-auto flex h-[54px] max-w-[1040px] items-center justify-between gap-2 rounded-full px-3 sm:h-[58px] sm:px-5">
        <div className="flex min-w-0 items-center gap-2 sm:gap-4">
          <BagasLogo size="sm" href="/" compactOnMobile />
          <span className="hidden h-4 w-px shrink-0 sm:inline-block" style={{ backgroundColor: "var(--sk-line)" }} />
          <nav className="flex items-center gap-1" aria-label="0xLab Tools">
            <Link
              href="/lab/scanner"
              className="whitespace-nowrap rounded-full px-2.5 py-1 text-[11.5px] font-medium transition sm:px-3 sm:text-[12.5px]"
              style={{
                backgroundColor: active === "scanner" ? "var(--sk-pill-active)" : "transparent",
                border: active === "scanner" ? "1px solid var(--sk-line-strong)" : "1px solid transparent",
                color: active === "scanner" ? "var(--sk-fg-strong)" : "var(--sk-nav-fg)",
              }}
            >
              Scanner
            </Link>
            <Link
              href="/lab/market"
              className="whitespace-nowrap rounded-full px-2.5 py-1 text-[11.5px] font-medium transition sm:px-3 sm:text-[12.5px]"
              style={{
                backgroundColor: active === "market" ? "var(--sk-pill-active)" : "transparent",
                border: active === "market" ? "1px solid var(--sk-line-strong)" : "1px solid transparent",
                color: active === "market" ? "var(--sk-fg-strong)" : "var(--sk-nav-fg)",
              }}
            >
              Market
            </Link>
          </nav>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="sk-press inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border"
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
            onClick={() => setLang(isEn ? "id" : "en")}
            className="sk-press inline-flex h-8 shrink-0 items-center justify-center rounded-full border px-2.5 font-geist-mono text-[11px] font-semibold"
            style={{
              borderColor: "var(--sk-line)",
              backgroundColor: "var(--sk-surface)",
              color: "var(--sk-fg)",
            }}
          >
            {isEn ? "EN" : "ID"}
          </button>

          <Link
            href="/#lab"
            aria-label={isEn ? "Back to Portfolio" : "Kembali ke Portofolio"}
            className="sk-press inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 text-[11.5px] font-semibold transition hover:opacity-90 sm:px-4 sm:text-[12px]"
            style={{
              backgroundColor: "var(--sk-btn-primary-bg)",
              color: "var(--sk-btn-primary-fg)",
            }}
          >
            <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
            <span className="hidden sm:inline">{isEn ? "Portfolio" : "Portofolio"}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
