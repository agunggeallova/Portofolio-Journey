"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal } from "lucide-react";
import { useLanguage } from "../../lib/LanguageContext";

const CODE_STREAMS = {
  id: [
    {
      tag: "RES",
      cmd: 'await research.scan({ scope: "L1-L3 & ZK", mode: "hands-on" });',
      out: "-> ngulik & ngetes protokol baru langsung",
    },
    {
      tag: "OPS",
      cmd: 'exchange.watch("PLUBIT", { flows: "tx-settled", mm: "active" });',
      out: "-> pantau operasional produk & likuiditas harian",
    },
    {
      tag: "DOM",
      cmd: 'miniApp.sync("DungeonOfMiners", { chain: "BSC", era: "halving" });',
      out: "-> optimasi ekosistem Telegram Mini App & GameFi",
    },
    {
      tag: "LAB",
      cmd: 'lab.deploy(["contract-scanner", "market-terminal"], { edge: true });',
      out: "-> rilis eksperimen tool Web3 on-chain",
    },
    {
      tag: "3D",
      cmd: 'studio.stream("@BagasAdy", { format: "3d-animation", sync: "auto" });',
      out: "-> produksi serial cerita & animasi 3D terbaru",
    },
    {
      tag: "BOT",
      cmd: 'workflow.pipe(["telegram", "webhooks", "sheets"]).run();',
      out: "-> jalanin automation biar bebas kerja manual",
    },
    {
      tag: "COM",
      cmd: 'community.connect("PAIO", { region: "ID", partners: "verified" });',
      out: "-> bangun kolaborasi komunitas & ekosistem",
    },
  ],
  en: [
    {
      tag: "RES",
      cmd: 'await research.scan({ scope: "L1-L3 & ZK", mode: "hands-on" });',
      out: "-> testing & researching new protocols hands-on",
    },
    {
      tag: "OPS",
      cmd: 'exchange.watch("PLUBIT", { flows: "tx-settled", mm: "active" });',
      out: "-> monitoring exchange product & daily liquidity ops",
    },
    {
      tag: "DOM",
      cmd: 'miniApp.sync("DungeonOfMiners", { chain: "BSC", era: "halving" });',
      out: "-> scaling Telegram Mini App & BSC GameFi loop",
    },
    {
      tag: "LAB",
      cmd: 'lab.deploy(["contract-scanner", "market-terminal"], { edge: true });',
      out: "-> shipping interactive on-chain Web3 tools",
    },
    {
      tag: "3D",
      cmd: 'studio.stream("@BagasAdy", { format: "3d-animation", sync: "auto" });',
      out: "-> producing new AI-assisted 3D animated stories",
    },
    {
      tag: "BOT",
      cmd: 'workflow.pipe(["telegram", "webhooks", "sheets"]).run();',
      out: "-> automating repetitive daily operations",
    },
    {
      tag: "COM",
      cmd: 'community.connect("PAIO", { region: "ID", partners: "verified" });',
      out: "-> growing Web3 communities & ecosystem partners",
    },
  ],
};

export default function LiveStatusTerminal() {
  const { lang } = useLanguage();
  const lines = CODE_STREAMS[lang] || CODE_STREAMS.id;

  const [cursorIdx, setCursorIdx] = useState(0);
  const [typedChars, setTypedChars] = useState(0);
  const [history, setHistory] = useState(() => [0, 1, 2]);
  const [seq, setSeq] = useState(3);

  const activeEntry = lines[cursorIdx % lines.length];

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      return;
    }

    const fullLen = activeEntry.cmd.length;

    if (typedChars < fullLen) {
      const timer = setTimeout(() => {
        setTypedChars((c) => c + 1);
      }, 28);
      return () => clearTimeout(timer);
    }

    const holdTimer = setTimeout(() => {
      setHistory((prev) => {
        const next = [...prev.slice(-3), cursorIdx % lines.length];
        return next;
      });
      setSeq((s) => s + 1);
      setCursorIdx((i) => (i + 1) % lines.length);
      setTypedChars(0);
    }, 1150);

    return () => clearTimeout(holdTimer);
  }, [typedChars, cursorIdx, activeEntry.cmd.length, lines.length]);

  return (
    <div className="sk-card flex h-full w-full min-w-0 flex-col overflow-hidden rounded-[20px] p-2">
      <div
        className="flex h-full w-full min-w-0 flex-col overflow-hidden rounded-[14px] border"
        style={{
          borderColor: "var(--sk-line)",
          backgroundColor: "#0c0c0f",
        }}
      >
        {/* Terminal Top Bar */}
        <div className="flex min-w-0 items-center justify-between gap-2 border-b border-white/10 bg-[#121216] px-4 py-3">
          <span className="flex min-w-0 items-center gap-2 font-geist-mono text-[11px] tracking-[0.12em] text-zinc-400">
            <Terminal className="h-3.5 w-3.5 shrink-0 text-zinc-200" />
            <span className="truncate">STATUS.LOG</span>
            <span className="hidden text-[10px] text-zinc-600 sm:inline">{"// watch --loop"}</span>
          </span>

          <span className="flex shrink-0 items-center gap-1.5 font-geist-mono text-[10px] tracking-wider text-zinc-200">
            <i className="h-1.5 w-1.5 rounded-full bg-white pulse-dot shadow-[0_0_8px_rgba(255,255,255,0.7)]" />
            LIVE
          </span>
        </div>

        {/* Rolling Code Execution Stream */}
        <div className="relative flex w-full min-w-0 flex-1 flex-col justify-end overflow-hidden p-4 sm:p-5 font-geist-mono text-[11px] sm:text-[11.5px] leading-[1.65]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-10 h-8 bg-gradient-to-b from-[#0c0c0f] to-transparent"
          />

          <div className="w-full min-w-0 space-y-3">
            <AnimatePresence initial={false} mode="popLayout">
              {history.map((lineIndex, pos) => {
                const item = lines[lineIndex % lines.length];
                return (
                  <motion.div
                    key={`hist-${seq - (history.length - pos)}-${lineIndex}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: pos === 0 ? 0.42 : 0.72, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full min-w-0 overflow-hidden border-l border-white/10 pl-3"
                  >
                    <div className="flex w-full min-w-0 items-center gap-2 text-zinc-400">
                      <span className="shrink-0 rounded bg-white/[0.07] px-1.5 py-0.2 text-[9.5px] text-zinc-300">
                        {item.tag}
                      </span>
                      <span className="min-w-0 flex-1 truncate text-zinc-300">{item.cmd}</span>
                    </div>
                    <div className="mt-0.5 w-full min-w-0 truncate text-[10.5px] text-zinc-500">
                      {item.out}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {/* Active Typing Code Line */}
            <div className="w-full min-w-0 overflow-hidden rounded-[10px] border border-white/15 bg-white/[0.03] p-3">
              <div className="flex w-full min-w-0 items-start gap-2 text-white">
                <span className="mt-0.5 shrink-0 rounded bg-white px-1.5 py-0.2 text-[9.5px] font-bold text-[#0a0a0a]">
                  {activeEntry.tag}
                </span>
                <span className="min-w-0 flex-1 break-words text-[11px] sm:text-[11.5px] text-zinc-100">
                  {activeEntry.cmd.slice(0, typedChars)}
                  <span
                    aria-hidden="true"
                    className="ml-0.5 inline-block h-[13px] w-[6px] translate-y-[2px] bg-white animate-pulse"
                  />
                </span>
              </div>

              <div
                className={`mt-1.5 w-full min-w-0 truncate text-[10.5px] transition-opacity duration-200 ${
                  typedChars >= activeEntry.cmd.length
                    ? "opacity-100 text-zinc-300"
                    : "opacity-40 text-zinc-500"
                }`}
              >
                {typedChars >= activeEntry.cmd.length ? activeEntry.out : "// executing..."}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
