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
      <div className="sk-floating-dock mx-auto flex max-w-[1040px] flex-col gap-2 rounded-[22px] px-3 py-2.5 sm:h-[58px] sm:flex-row sm:items-center sm:justify-between sm:rounded-full sm:px-5 sm:py-0">
        {/* Top / Left Group: Brand + Nav (Desktop inline) + Mobile Right Controls */}
        <div className="flex w-full items-center justify-between gap-2 sm:w-auto sm:justify-start sm:gap-4">
          <div className="flex min-w-0 items-center gap-2 sm:gap-4">
            <BagasLogo size="sm" href="/" compactOnMobile />
            <span className="hidden h-4 w-px shrink-0 sm:inline-block" style={{ backgroundColor: "var(--sk-line)" }} />
            <nav className="hidden items-center gap-1 sm:flex" aria-label="0xLab Tools">
              <Link
                href="/lab/scanner"
                className="whitespace-nowrap rounded-full px-3 py-1 text-[12.5px] font-medium transition"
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
                className="whitespace-nowrap rounded-full px-3 py-1 text-[12.5px] font-medium transition"
                style={{
                  backgroundColor: active === "market" ? "var(--sk-pill-active)" : "transparent",
                  border: active === "market" ? "1px solid var(--sk-line-strong)" : "1px solid transparent",
                  color: active === "market" ? "var(--sk-fg-strong)" : "var(--sk-nav-fg)",
                }}
              >
                Market
              </Link>
              <Link
                href="/lab/tokenomics"
                className="whitespace-nowrap rounded-full px-3 py-1 text-[12.5px] font-medium transition"
                style={{
                  backgroundColor: active === "tokenomics" ? "var(--sk-pill-active)" : "transparent",
                  border: active === "tokenomics" ? "1px solid var(--sk-line-strong)" : "1px solid transparent",
                  color: active === "tokenomics" ? "var(--sk-fg-strong)" : "var(--sk-nav-fg)",
                }}
              >
                Tokenomics
              </Link>
            </nav>
          </div>

          {/* Mobile Action Controls (visible < sm) */}
          <div className="flex shrink-0 items-center gap-1.5 sm:hidden">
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
              className="sk-press inline-flex h-8 shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-3 text-[11.5px] font-semibold transition hover:opacity-90"
              style={{
                backgroundColor: "var(--sk-btn-primary-bg)",
                color: "var(--sk-btn-primary-fg)",
              }}
            >
              <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
              <span>Home</span>
            </Link>
          </div>
        </div>

        {/* Mobile Tool Switcher Row (clean segmented tabs on < sm, zero overlap at 360px) */}
        <nav
          className="grid grid-cols-3 gap-1 border-t pt-2 sm:hidden"
          style={{ borderColor: "var(--sk-line)" }}
          aria-label="0xLab Mobile Tools"
        >
          <Link
            href="/lab/scanner"
            className="whitespace-nowrap rounded-full py-1 text-center text-[11.5px] font-medium transition"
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
            className="whitespace-nowrap rounded-full py-1 text-center text-[11.5px] font-medium transition"
            style={{
              backgroundColor: active === "market" ? "var(--sk-pill-active)" : "transparent",
              border: active === "market" ? "1px solid var(--sk-line-strong)" : "1px solid transparent",
              color: active === "market" ? "var(--sk-fg-strong)" : "var(--sk-nav-fg)",
            }}
          >
            Market
          </Link>
          <Link
            href="/lab/tokenomics"
            className="whitespace-nowrap rounded-full py-1 text-center text-[11.5px] font-medium transition"
            style={{
              backgroundColor: active === "tokenomics" ? "var(--sk-pill-active)" : "transparent",
              border: active === "tokenomics" ? "1px solid var(--sk-line-strong)" : "1px solid transparent",
              color: active === "tokenomics" ? "var(--sk-fg-strong)" : "var(--sk-nav-fg)",
            }}
          >
            Tokenomics
          </Link>
        </nav>

        {/* Desktop Right Controls */}
        <div className="hidden shrink-0 items-center gap-2 sm:flex">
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
            className="sk-press inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-4 text-[12px] font-semibold transition hover:opacity-90"
            style={{
              backgroundColor: "var(--sk-btn-primary-bg)",
              color: "var(--sk-btn-primary-fg)",
            }}
          >
            <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
            <span>{isEn ? "Portfolio" : "Portofolio"}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
