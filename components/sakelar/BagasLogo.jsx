"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const LETTERS = ["B", "a", "g", "a", "s"];

export default function BagasLogo({
  size = "md",
  href = "#home",
  compactOnMobile = false,
}) {
  const [hovered, setHovered] = useState(false);
  const isSmall = size === "sm";

  return (
    <a
      href={href}
      aria-label="Bagas | Kembali ke beranda"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative inline-flex shrink-0 items-center gap-2.5 select-none focus:outline-none"
    >
      {/* Mini Isometric 3D Cube Mark matching the Hero 3D Cubes */}
      <motion.span
        animate={{
          rotate: hovered ? 16 : 0,
          scale: hovered ? 1.08 : 1,
        }}
        transition={{ type: "spring", stiffness: 320, damping: 20 }}
        className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-[8px] border ${
          isSmall ? "h-7 w-7" : "h-8 w-8"
        }`}
        style={{
          borderColor: "var(--sk-line-strong)",
          backgroundColor: "var(--sk-surface)",
        }}
      >
        <svg
          viewBox="0 0 24 24"
          className={isSmall ? "h-4 w-4" : "h-[18px] w-[18px]"}
          fill="none"
          aria-hidden="true"
        >
          {/* Top isometric face gently breathes & lifts on hover */}
          <motion.path
            d="M12 3.2L19.5 7.5L12 11.8L4.5 7.5L12 3.2Z"
            fill="var(--sk-fg-strong)"
            animate={{ y: hovered ? -1.8 : [0, -0.8, 0] }}
            transition={
              hovered
                ? { type: "spring", stiffness: 360, damping: 22 }
                : { duration: 3.2, repeat: Infinity, ease: "easeInOut" }
            }
          />
          {/* Left face */}
          <path
            d="M4.5 7.5L12 11.8V20.5L4.5 16.2V7.5Z"
            fill="var(--sk-fg-dim)"
            opacity="0.55"
          />
          {/* Right face */}
          <path
            d="M19.5 7.5L12 11.8V20.5L19.5 16.2V7.5Z"
            fill="var(--sk-fg-muted)"
            opacity="0.85"
          />
        </svg>
      </motion.span>

      {/* Kinetic Letter-by-Letter "Bagas" Wordmark with Wave Ripple & Hover Sweep */}
      <span
        className={`relative items-baseline ${compactOnMobile ? "hidden sm:inline-flex" : "inline-flex"}`}
      >
        <span
          className={`inline-flex font-semibold tracking-[-0.045em] ${
            isSmall ? "text-[16px]" : "text-[19px]"
          }`}
          style={{ color: "var(--sk-fg-strong)" }}
        >
          {LETTERS.map((char, idx) => (
            <motion.span
              key={`${char}-${idx}`}
              initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
              animate={
                hovered
                  ? {
                      opacity: 1,
                      y: [0, -3.5, 0],
                      filter: "blur(0px)",
                    }
                  : {
                      opacity: 1,
                      y: 0,
                      filter: "blur(0px)",
                    }
              }
              transition={
                hovered
                  ? {
                      duration: 0.42,
                      delay: idx * 0.04,
                      ease: [0.22, 1, 0.36, 1],
                    }
                  : {
                      duration: 0.48,
                      delay: idx * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }
              }
              className="inline-block"
            >
              {char}
            </motion.span>
          ))}
        </span>

        {/* Subtle kinetic dot */}
        <motion.span
          animate={{
            scale: hovered ? [1, 1.5, 1] : [1, 1.2, 1],
            opacity: hovered ? 1 : [0.5, 0.95, 0.5],
          }}
          transition={
            hovered
              ? { duration: 0.35 }
              : { duration: 2.8, repeat: Infinity, ease: "easeInOut" }
          }
          className={`ml-[2px] inline-block rounded-full ${
            isSmall ? "h-[4px] w-[4px]" : "h-[5px] w-[5px]"
          }`}
          style={{ backgroundColor: "var(--sk-fg-strong)" }}
        />

        {/* Hairline underline sweep on hover */}
        <motion.span
          aria-hidden="true"
          initial={false}
          animate={{
            scaleX: hovered ? 1 : 0,
            opacity: hovered ? 1 : 0,
          }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          style={{
            transformOrigin: "0% 50%",
            backgroundColor: "var(--sk-fg-strong)",
          }}
          className="absolute -bottom-0.5 left-0 right-0 h-[1.5px] rounded-full"
        />
      </span>
    </a>
  );
}
