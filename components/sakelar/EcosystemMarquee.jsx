"use client";

import { contributedEcosystems } from "../../data/projects";

export default function EcosystemMarquee() {
  const doubled = [...contributedEcosystems, ...contributedEcosystems];

  return (
    <section
      aria-label="Ekosistem Web3 yang pernah dikerjakan"
      className="relative flex h-[80px] items-center overflow-hidden border-y"
      style={{
        borderColor: "var(--sk-line)",
        backgroundColor: "var(--sk-bg)",
      }}
    >
      <div className="sk-marquee-mask w-full overflow-hidden">
        <div className="sk-marquee-track items-center gap-12 px-6">
          {doubled.map((item, idx) => (
            <div
              key={`${item.name}-${idx}`}
              className="group flex shrink-0 items-center gap-3 opacity-75 transition-opacity duration-200 hover:opacity-100"
            >
              {item.logo ? (
                <span
                  className="flex h-7 w-7 items-center justify-center overflow-hidden rounded-full border p-1"
                  style={{
                    borderColor: "var(--sk-line)",
                    backgroundColor: "var(--sk-surface)",
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.logo}
                    alt={item.name}
                    loading="lazy"
                    className="h-full w-full rounded-full object-contain"
                  />
                </span>
              ) : (
                <span
                  className="flex h-7 w-7 items-center justify-center rounded-full border font-geist-mono text-[10px] font-semibold"
                  style={{
                    borderColor: "var(--sk-line)",
                    backgroundColor: "var(--sk-surface)",
                    color: "var(--sk-fg-muted)",
                  }}
                >
                  0x
                </span>
              )}
              <span
                className="text-[14px] font-medium tracking-[-0.01em]"
                style={{ color: "var(--sk-fg-muted)" }}
              >
                {item.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
