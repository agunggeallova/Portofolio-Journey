"use client";

import { useState } from "react";
import { Reveal } from "./Reveal";
import { useLanguage } from "../../lib/LanguageContext";

const FAQS = {
  id: [
    {
      q: "Biasanya bisa bantu ngerjain apa aja?",
      a: "Saya bisa bantu di sisi produk Web3 & operasional exchange, bikin website modern & UI/UX (Next.js, Tailwind CSS, WordPress), growth komunitas & partnership buat market Indonesia, sampai riset protokol dan bikin workflow otomatis.",
    },
    {
      q: "Gimana gaya kerja kamu kalau kolaborasi?",
      a: "Simpel dan langsung eksekusi: riset dulu, pahamin masalahnya, bikin prototipe, tes langsung, lalu rapihin sambil jalan. Lebih baik rilis versi kerja yang cepat dites user daripada kebanyakan wacana.",
    },
    {
      q: "Open buat freelance atau full-time remote?",
      a: "Open banget buat keduanya. Bisa masuk di project freelance (website, UI/UX, Web3 campaign), advisory, atau gabung remote bareng tim produk dan ekosistem Web3.",
    },
    {
      q: "Paling cepat kontak lewat mana?",
      a: "Langsung chat lewat Telegram (@bagasadys) buat respon paling cepat, atau kirim detail project ke email agunggeallova@gmail.com.",
    },
  ],
  en: [
    {
      q: "What areas can I help your team with?",
      a: "Web3 product & exchange operations, modern website builds & UI/UX (Next.js, Tailwind CSS, WordPress), Indonesian community growth & partnerships, plus protocol research and practical workflow automation.",
    },
    {
      q: "How do I usually work on a project?",
      a: "Practical and hands-on: research the product, map the user flow, prototype fast, test real edge cases, and refine continuously. Shipping something real beats endless slide decks.",
    },
    {
      q: "Are you open to freelance or remote full-time roles?",
      a: "Open to both: freelance builds (websites, UI/UX, growth campaigns), ecosystem advisory, or remote roles with Web3 product and growth teams.",
    },
    {
      q: "What's the fastest way to reach out?",
      a: "Direct message on Telegram (@bagasadys) gets the quickest reply, or send project details via email to agunggeallova@gmail.com.",
    },
  ],
};

export default function FaqAndStatements() {
  const { lang } = useLanguage();
  const [openIdx, setOpenIdx] = useState(0);
  const faqList = FAQS[lang] || FAQS.id;

  return (
    <section
      id="faq"
      className="scroll-mt-20 border-b py-16 sm:py-[130px]"
      style={{ borderColor: "var(--sk-line)" }}
    >
      <div className="sk-container">
        {/* Sakelar Exact FAQ 2-Column Layout (.9fr 1.1fr) */}
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <span
              className="font-geist-mono inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.14em]"
              style={{ color: "var(--sk-fg-dim)" }}
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: "var(--sk-fg)" }}
              />
              FAQ
            </span>
            <h2
              className="mt-4 font-medium tracking-[-0.04em]"
              style={{
                fontSize: "clamp(30px, 3.6vw, 47px)",
                lineHeight: 1.13,
                color: "var(--sk-fg-strong)",
              }}
            >
              {lang === "en" ? (
                <>
                  Questions answered.
                  <span className="block" style={{ color: "var(--sk-fg-dim)" }}>
                    Before we start building.
                  </span>
                </>
              ) : (
                <>
                  Yang sering ditanyain.
                  <span className="block" style={{ color: "var(--sk-fg-dim)" }}>
                    Sebelum kita mulai bareng.
                  </span>
                </>
              )}
            </h2>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="divide-y border-y" style={{ borderColor: "var(--sk-line)" }}>
              {faqList.map((item, i) => {
                const isOpen = openIdx === i;
                return (
                  <article key={item.q} style={{ borderColor: "var(--sk-line)" }}>
                    <button
                      type="button"
                      onClick={() => setOpenIdx(isOpen ? -1 : i)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left transition-opacity hover:opacity-85"
                    >
                      <span
                        className="text-[15.5px] font-medium tracking-[-0.01em]"
                        style={{ color: "var(--sk-fg-strong)" }}
                      >
                        {item.q}
                      </span>

                      {/* Sakelar Morphing + / − Toggle Icon */}
                      <span className="relative flex h-5 w-5 shrink-0 items-center justify-center">
                        <span
                          className="absolute h-[1.5px] w-3.5 transition-colors"
                          style={{ backgroundColor: "var(--sk-fg)" }}
                        />
                        <span
                          className={`absolute h-3.5 w-[1.5px] transition-all duration-300 ${
                            isOpen ? "rotate-90 opacity-0" : "rotate-0 opacity-100"
                          }`}
                          style={{ backgroundColor: "var(--sk-fg)" }}
                        />
                      </span>
                    </button>

                    <div className="sk-faq-answer" data-open={isOpen ? "true" : "false"}>
                      <div className="sk-faq-answer-inner">
                        <p
                          className={`pb-5 pr-8 text-[14.5px] leading-[1.72] transition-transform duration-300 ${
                            isOpen ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0"
                          }`}
                          style={{ color: "var(--sk-fg-muted)" }}
                        >
                          {item.a}
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Sakelar Signature Asymmetric Statement Cards (Monochrome Ice + Silver) */}
        <div className="mt-16 grid gap-3 sm:mt-20 lg:grid-cols-[1.75fr_1fr]">
          <Reveal>
            <article className="sk-statement-lavender flex min-h-[260px] flex-col justify-between rounded-[18px] p-7 sm:min-h-[340px] sm:p-10">
              <p className="max-w-[560px] text-[22px] font-medium leading-[1.24] tracking-[-0.03em] sm:text-[32px]">
                {lang === "en"
                  ? "“Research gives me the map. Building gives me the truth. Growth happens when the two line up.”"
                  : "“Riset kasih saya peta. Bikin langsung kasih saya kenyataan. Growth muncul waktu keduanya jalan bareng.”"}
              </p>
              <div className="mt-8 flex items-center gap-3">
                <span className="h-9 w-9 overflow-hidden rounded-full ring-2 ring-black/10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/bagas-ady-santoso.webp"
                    alt="Bagas Ady Santoso"
                    className="h-full w-full scale-125 object-cover object-[50%_26%]"
                  />
                </span>
                <div>
                  <div className="text-[14px] font-semibold text-[#18181b]">Bagas Ady Santoso</div>
                  <div className="text-[12.5px] text-[#52525b]">
                    Web3 Product, Growth &amp; Builder | 0xbagas
                  </div>
                </div>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.1}>
            <article className="sk-statement-lime flex min-h-[220px] flex-col justify-between rounded-[18px] p-7 sm:min-h-[340px] sm:p-10">
              <p className="text-[22px] font-medium leading-[1.22] tracking-[-0.03em] sm:text-[30px]">
                Research. Build. Connect. Grow.
              </p>
              <div className="mt-8">
                <div className="font-geist-mono text-[11.5px] uppercase tracking-wider text-[#52525b]">
                  {lang === "en" ? "WORK APPROACH" : "CARA KERJA"}
                </div>
                <div className="mt-1 text-[13.5px] text-[#27272a]">
                  {lang === "en"
                    ? "Try the product first. Ship fast, refine as you go."
                    : "Cobain produknya dulu. Rilis cepat, rapihin sambil jalan."}
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
