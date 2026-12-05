"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  ArrowUpRight,
  User,
  FolderKanban,
  Film,
  FlaskConical,
  Layers,
  Briefcase,
  HelpCircle,
  Mail,
  Send,
  Sun,
  Moon,
  Copy,
  Check,
  Languages,
  FileText,
} from "lucide-react";
import { useTheme } from "./ThemeContext";
import { useLanguage } from "../../lib/LanguageContext";
import {
  site,
  telegramUrl,
  linkedinUrl,
  mediumUrl,
  youtubeUrl,
  tiktokUrl,
  instagramUrl,
} from "../../lib/site";

export default function CommandPalette({ open, onClose }) {
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const { lang, setLang } = useLanguage();
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) onClose();
      } else if (e.key === "Escape" && open) {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const actions = useMemo(
    () => [
      {
        id: "projects",
        group: lang === "en" ? "Navigation" : "Navigasi",
        label: lang === "en" ? "Jump to Selected Projects" : "Lihat Project Pilihan",
        icon: FolderKanban,
        onSelect: () => {
          onClose();
          document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        id: "about",
        group: lang === "en" ? "Navigation" : "Navigasi",
        label: lang === "en" ? "About Bagas & Photo" : "Tentang Saya & Foto",
        icon: User,
        onSelect: () => {
          onClose();
          document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        id: "animation",
        group: lang === "en" ? "Navigation" : "Navigasi",
        label: lang === "en" ? "AI Animation Studio (Auto-Sync)" : "Studio Animasi AI (Auto-Update)",
        icon: Film,
        onSelect: () => {
          onClose();
          document.querySelector("#animation")?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        id: "lab",
        group: lang === "en" ? "Navigation" : "Navigasi",
        label: "0xLab & Experiments",
        icon: FlaskConical,
        onSelect: () => {
          onClose();
          document.querySelector("#lab")?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        id: "skills",
        group: lang === "en" ? "Navigation" : "Navigasi",
        label: "Tech Stack & Capabilities",
        icon: Layers,
        onSelect: () => {
          onClose();
          document.querySelector("#skills")?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        id: "experience",
        group: lang === "en" ? "Navigation" : "Navigasi",
        label: lang === "en" ? "Experience (2017 - Now)" : "Pengalaman Kerja (2017 - Sekarang)",
        icon: Briefcase,
        onSelect: () => {
          onClose();
          document.querySelector("#experience")?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        id: "faq",
        group: lang === "en" ? "Navigation" : "Navigasi",
        label: "FAQ",
        icon: HelpCircle,
        onSelect: () => {
          onClose();
          document.querySelector("#faq")?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        id: "dom",
        group: "Web3 & Creator Links",
        label: "Dungeon of Miners (dungeonofminers.xyz)",
        icon: ArrowUpRight,
        onSelect: () => {
          onClose();
          window.open("https://www.dungeonofminers.xyz/", "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "youtube",
        group: "Web3 & Creator Links",
        label: "YouTube Animasi AI (@BagasAdy)",
        icon: Film,
        onSelect: () => {
          onClose();
          window.open(youtubeUrl, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "tiktok",
        group: "Web3 & Creator Links",
        label: "TikTok Animasi (@bgsadys)",
        icon: Film,
        onSelect: () => {
          onClose();
          window.open(tiktokUrl, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "instagram",
        group: "Web3 & Creator Links",
        label: "Instagram Animasi (@bgsadys)",
        icon: Film,
        onSelect: () => {
          onClose();
          window.open(instagramUrl, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "scanner",
        group: "0xLab Live Apps",
        label: lang === "en" ? "Open EVM Contract Scanner" : "Buka EVM Contract Scanner",
        icon: FlaskConical,
        onSelect: () => {
          onClose();
          router.push("/lab/scanner");
        },
      },
      {
        id: "market",
        group: "0xLab Live Apps",
        label: lang === "en" ? "Open Crypto Market Terminal" : "Buka Crypto Market Terminal",
        icon: FlaskConical,
        onSelect: () => {
          onClose();
          router.push("/lab/market");
        },
      },
      {
        id: "tokenomics",
        group: "0xLab Live Apps",
        label: lang === "en" ? "Open Tokenomics & Halving Lab" : "Buka Tokenomics & Halving Lab",
        icon: FlaskConical,
        onSelect: () => {
          onClose();
          router.push("/lab/tokenomics");
        },
      },
      {
        id: "cv",
        group: lang === "en" ? "Quick Actions" : "Aksi Cepat",
        label: lang === "en" ? "Open CV / Media Kit (/cv)" : "Buka CV / Media Kit (/cv)",
        icon: FileText,
        onSelect: () => {
          onClose();
          router.push("/cv");
        },
      },
      {
        id: "copy-email",
        group: lang === "en" ? "Quick Actions" : "Aksi Cepat",
        label: copied ? `Tersalin: ${site.email}` : `Salin Email (${site.email})`,
        icon: copied ? Check : Copy,
        onSelect: async () => {
          try {
            await navigator.clipboard.writeText(site.email);
            setCopied(true);
            setTimeout(() => {
              setCopied(false);
              onClose();
            }, 900);
          } catch {
            window.location.href = `mailto:${site.email}`;
          }
        },
      },
      {
        id: "telegram",
        group: lang === "en" ? "Quick Actions" : "Aksi Cepat",
        label: "Chat via Telegram (@bagasadys)",
        icon: Send,
        onSelect: () => {
          onClose();
          window.open(telegramUrl, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "linkedin",
        group: lang === "en" ? "Quick Actions" : "Aksi Cepat",
        label: "Buka Profil LinkedIn",
        icon: ArrowUpRight,
        onSelect: () => {
          onClose();
          window.open(linkedinUrl, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "medium",
        group: lang === "en" ? "Quick Actions" : "Aksi Cepat",
        label: "Baca Tulisan di Medium (@bagasady)",
        icon: Mail,
        onSelect: () => {
          onClose();
          window.open(mediumUrl, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "theme",
        group: lang === "en" ? "Preferences" : "Preferensi",
        label:
          theme === "dark"
            ? lang === "en"
              ? "Switch to Light Mode"
              : "Ganti ke Mode Terang"
            : lang === "en"
              ? "Switch to Dark Mode"
              : "Ganti ke Mode Gelap",
        icon: theme === "dark" ? Sun : Moon,
        onSelect: () => {
          toggleTheme();
          onClose();
        },
      },
      {
        id: "lang",
        group: lang === "en" ? "Preferences" : "Preferensi",
        label: lang === "en" ? "Ganti Bahasa ke Indonesia" : "Switch Language to English",
        icon: Languages,
        onSelect: () => {
          setLang(lang === "en" ? "id" : "en");
          onClose();
        },
      },
    ],
    [lang, theme, copied, onClose, toggleTheme, setLang, router]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) => a.label.toLowerCase().includes(q) || a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-[12vh] backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="sk-floating-dock w-full max-w-[540px] overflow-hidden rounded-[20px]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Search Input */}
            <div
              className="flex items-center gap-3 border-b px-4 py-3.5"
              style={{ borderColor: "var(--sk-line)" }}
            >
              <Search className="h-4 w-4 shrink-0" style={{ color: "var(--sk-fg-dim)" }} />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  lang === "en"
                    ? "Type a command or jump to section..."
                    : "Ketik tujuan atau aksi cepat..."
                }
                className="w-full bg-transparent text-[14px] outline-none"
                style={{ color: "var(--sk-fg-strong)" }}
              />
              <kbd
                className="font-geist-mono rounded-[6px] border px-1.5 py-0.5 text-[10px]"
                style={{
                  borderColor: "var(--sk-line)",
                  backgroundColor: "var(--sk-surface)",
                  color: "var(--sk-fg-dim)",
                }}
              >
                ESC
              </kbd>
            </div>

            {/* Action List */}
            <div className="max-h-[360px] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div
                  className="py-8 text-center text-[13px]"
                  style={{ color: "var(--sk-fg-dim)" }}
                >
                  {lang === "en" ? "No results found." : "Tidak ada hasil yang cocok."}
                </div>
              ) : (
                filtered.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={item.onSelect}
                      className="group flex w-full items-center justify-between gap-3 rounded-[12px] px-3 py-2.5 text-left text-[13.5px] transition-colors hover:bg-white/[0.06]"
                      style={{ color: "var(--sk-fg)" }}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className="flex h-7 w-7 items-center justify-center rounded-[8px] border"
                          style={{
                            borderColor: "var(--sk-line)",
                            backgroundColor: "var(--sk-surface)",
                            color: "var(--sk-fg-strong)",
                          }}
                        >
                          <Icon className="h-3.5 w-3.5" />
                        </span>
                        <span className="font-medium">{item.label}</span>
                      </span>
                      <span
                        className="font-geist-mono text-[10.5px]"
                        style={{ color: "var(--sk-fg-dim)" }}
                      >
                        {item.group}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
