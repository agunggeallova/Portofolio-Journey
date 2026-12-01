"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, Mail, Check, Copy, ArrowUpRight, Sparkles } from "lucide-react";
import { useLanguage } from "../../lib/LanguageContext";
import { site, telegramUrl } from "../../lib/site";

const SCOPES = {
  id: [
    "Web3 Product & Ops",
    "Website & UI/UX",
    "Community Growth",
    "Animasi AI",
    "Kolaborasi Lainnya",
  ],
  en: [
    "Web3 Product & Ops",
    "Website & UI/UX",
    "Community Growth",
    "AI Animation",
    "Other Collaboration",
  ],
};

const TIMELINES = {
  id: ["Secepatnya", "1 - 2 Minggu", "1 Bulan+", "Fleksibel"],
  en: ["ASAP", "1 - 2 Weeks", "1 Month+", "Flexible"],
};

export default function InquiryModal({ open, onClose }) {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const scopes = SCOPES[lang] || SCOPES.id;
  const timelines = TIMELINES[lang] || TIMELINES.id;

  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [scope, setScope] = useState(scopes[0]);
  const [timeline, setTimeline] = useState(timelines[3]);
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  const resetAndClose = () => {
    setError("");
    onClose();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          contact,
          scope,
          timeline,
          message,
          _hp_token: honeypot,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Gagal memproses brief.");
      }
      const fallbackSummary = [
        `[0xbagas.web.id] Project Brief`,
        `Nama: ${name}`,
        `Kontak: ${contact}`,
        `Fokus: ${scope}`,
        `Timeline: ${timeline}`,
        `Detail:\n${message}`,
      ].join("\n");
      setResult({ ...data, summary: data.summary || fallbackSummary });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopySummary = async () => {
    if (!result?.summary) return;
    try {
      await navigator.clipboard.writeText(result.summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard restriction
    }
  };

  const mailtoHref = result?.summary
    ? `mailto:${site.email}?subject=${encodeURIComponent(
        `Project Brief: ${scope} - ${name}`
      )}&body=${encodeURIComponent(result.summary)}`
    : `mailto:${site.email}`;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-xl sm:p-6"
          onClick={resetAndClose}
          role="dialog"
          aria-modal="true"
          aria-label={isEn ? "Send Project Brief" : "Kirim Project Brief"}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="sk-card relative max-h-[90svh] w-full max-w-xl overflow-y-auto rounded-[24px] p-5 sm:p-7"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b pb-4" style={{ borderColor: "var(--sk-line)" }}>
              <div>
                <div className="font-geist-mono inline-flex items-center gap-1.5 text-[10.5px] uppercase tracking-[0.14em]" style={{ color: "var(--sk-fg-dim)" }}>
                  <Sparkles className="h-3 w-3" />
                  <span>{isEn ? "START A PROJECT" : "MULAI KOLABORASI"}</span>
                </div>
                <h3 className="mt-1.5 text-[20px] font-semibold tracking-tight sm:text-[22px]" style={{ color: "var(--sk-fg-strong)" }}>
                  {isEn ? "Send a Quick Project Brief" : "Kirim Brief Project Singkat"}
                </h3>
              </div>

              <button
                type="button"
                onClick={resetAndClose}
                aria-label={isEn ? "Close modal" : "Tutup modal"}
                className="sk-press inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition hover:opacity-80"
                style={{
                  borderColor: "var(--sk-line)",
                  backgroundColor: "var(--sk-surface)",
                  color: "var(--sk-fg)",
                }}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {result ? (
              <div className="mt-6 space-y-5">
                <div
                  className="rounded-[18px] border p-5"
                  style={{
                    borderColor: "var(--sk-line-strong)",
                    backgroundColor: "var(--sk-bg)",
                  }}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full"
                      style={{
                        backgroundColor: "var(--sk-btn-primary-bg)",
                        color: "var(--sk-btn-primary-fg)",
                      }}
                    >
                      <Check className="h-4 w-4" />
                    </span>
                    <h4 className="text-[15px] font-semibold" style={{ color: "var(--sk-fg-strong)" }}>
                      {result.delivered === "telegram"
                        ? isEn
                          ? "Brief delivered to Telegram!"
                          : "Brief terkirim ke Telegram!"
                        : isEn
                          ? "Brief formatted & ready to send!"
                          : "Brief siap dikirim langsung!"}
                    </h4>
                  </div>

                  <p className="mt-2.5 text-[13px] leading-relaxed" style={{ color: "var(--sk-fg-muted)" }}>
                    {result.delivered === "telegram"
                      ? isEn
                        ? "Thanks! Your message landed directly in my inbox. I'll reply shortly via your contact."
                        : "Makasih! Pesan kamu udah masuk langsung ke Telegram saya. Saya balas secepatnya lewat kontak yang kamu tulis."
                      : isEn
                        ? "Your structured brief is ready below. Copy it or jump straight into Telegram or Email with one click."
                        : "Ringkasan brief udah dirapihin. Tinggal salin atau klik Telegram / Email di bawah biar langsung terisi otomatis."}
                  </p>

                  <div
                    className="font-geist-mono mt-4 space-y-1.5 rounded-[12px] border p-3.5 text-[12px] leading-relaxed"
                    style={{
                      borderColor: "var(--sk-line-strong)",
                      backgroundColor: "var(--sk-surface)",
                      color: "var(--sk-fg-strong)",
                    }}
                  >
                    {(result.summary || "").split("\n").map((line, i) => (
                      <div key={i} className="break-words">
                        {line}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="sk-press inline-flex items-center gap-1.5 rounded-full border px-4 py-2.5 font-geist-mono text-[11.5px] font-medium transition hover:opacity-85"
                    style={{
                      borderColor: "var(--sk-line-strong)",
                      backgroundColor: "var(--sk-surface)",
                      color: "var(--sk-fg-strong)",
                    }}
                  >
                    {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copied ? (isEn ? "Copied!" : "Tersalin!") : isEn ? "Copy Brief" : "Salin Brief"}</span>
                  </button>

                  <a
                    href={telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleCopySummary}
                    className="sk-press inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[12.5px] font-semibold transition hover:opacity-90"
                    style={{
                      backgroundColor: "var(--sk-btn-primary-bg)",
                      color: "var(--sk-btn-primary-fg)",
                    }}
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>Telegram (@bagasadys)</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>

                  <a
                    href={mailtoHref}
                    className="sk-press inline-flex items-center gap-1.5 rounded-full border px-4 py-2.5 text-[12.5px] font-medium transition hover:opacity-85"
                    style={{
                      borderColor: "var(--sk-line-strong)",
                      backgroundColor: "var(--sk-bg)",
                      color: "var(--sk-fg)",
                    }}
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>{isEn ? "Open Email" : "Buka Email"}</span>
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setResult(null);
                    setMessage("");
                  }}
                  className="font-geist-mono text-[11px] underline underline-offset-4 opacity-70 hover:opacity-100"
                  style={{ color: "var(--sk-fg-dim)" }}
                >
                  {isEn ? "Write another brief" : "Tulis brief lain"}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                {/* Bot Honeypot */}
                <input
                  type="text"
                  name="_hp_token"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  tabIndex={-1}
                  autoComplete="new-password"
                  className="hidden"
                  aria-hidden="true"
                />

                {/* Scope selector */}
                <div>
                  <label className="font-geist-mono mb-2 block text-[10.5px] uppercase tracking-[0.12em]" style={{ color: "var(--sk-fg-dim)" }}>
                    {isEn ? "Focus Area" : "Fokus Project"}
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {scopes.map((item) => {
                      const active = scope === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setScope(item)}
                          className="sk-press rounded-full border px-3 py-1.5 text-[11.5px] font-medium transition"
                          style={{
                            borderColor: active ? "var(--sk-fg-strong)" : "var(--sk-line)",
                            backgroundColor: active ? "var(--sk-btn-primary-bg)" : "var(--sk-bg)",
                            color: active ? "var(--sk-btn-primary-fg)" : "var(--sk-fg-muted)",
                          }}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Name & Contact */}
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="inq-name" className="font-geist-mono mb-1.5 block text-[10.5px] uppercase tracking-[0.12em]" style={{ color: "var(--sk-fg-dim)" }}>
                      {isEn ? "Your Name" : "Nama"}
                    </label>
                    <input
                      id="inq-name"
                      type="text"
                      required
                      minLength={2}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={isEn ? "e.g. Alex / Studio" : "Misal: Andi / Tim Web3"}
                      className="w-full rounded-[12px] border px-3.5 py-2.5 text-[13.5px] outline-none transition"
                      style={{
                        borderColor: "var(--sk-line-strong)",
                        backgroundColor: "var(--sk-bg)",
                        color: "var(--sk-fg-strong)",
                      }}
                    />
                  </div>
                  <div>
                    <label htmlFor="inq-contact" className="font-geist-mono mb-1.5 block text-[10.5px] uppercase tracking-[0.12em]" style={{ color: "var(--sk-fg-dim)" }}>
                      {isEn ? "Telegram / Email" : "Kontak (Telegram / Email)"}
                    </label>
                    <input
                      id="inq-contact"
                      type="text"
                      required
                      minLength={3}
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="@username / email@domain.com"
                      className="w-full rounded-[12px] border px-3.5 py-2.5 text-[13.5px] outline-none transition"
                      style={{
                        borderColor: "var(--sk-line-strong)",
                        backgroundColor: "var(--sk-bg)",
                        color: "var(--sk-fg-strong)",
                      }}
                    />
                  </div>
                </div>

                {/* Timeline */}
                <div>
                  <label className="font-geist-mono mb-2 block text-[10.5px] uppercase tracking-[0.12em]" style={{ color: "var(--sk-fg-dim)" }}>
                    Timeline
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {timelines.map((tItem) => {
                      const active = timeline === tItem;
                      return (
                        <button
                          key={tItem}
                          type="button"
                          onClick={() => setTimeline(tItem)}
                          className="sk-press rounded-full border px-3 py-1 font-geist-mono text-[11px] transition"
                          style={{
                            borderColor: active ? "var(--sk-fg-strong)" : "var(--sk-line)",
                            backgroundColor: active ? "var(--sk-pill-active)" : "var(--sk-bg)",
                            color: active ? "var(--sk-fg-strong)" : "var(--sk-fg-muted)",
                          }}
                        >
                          {tItem}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="inq-msg" className="font-geist-mono mb-1.5 block text-[10.5px] uppercase tracking-[0.12em]" style={{ color: "var(--sk-fg-dim)" }}>
                    {isEn ? "Project Details" : "Ceritain Singkat Kebutuhannya"}
                  </label>
                  <textarea
                    id="inq-msg"
                    required
                    minLength={10}
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={
                      isEn
                        ? "What are we building, current stage, or collaboration format you have in mind..."
                        : "Lagi bangun apa, posisi tim saat ini, atau bentuk kolaborasi yang dibutuhin..."
                    }
                    className="w-full resize-none rounded-[12px] border px-3.5 py-2.5 text-[13.5px] leading-relaxed outline-none transition"
                    style={{
                      borderColor: "var(--sk-line-strong)",
                      backgroundColor: "var(--sk-bg)",
                      color: "var(--sk-fg-strong)",
                    }}
                  />
                </div>

                {error && (
                  <p className="rounded-[10px] border border-red-500/30 bg-red-500/10 px-3 py-2 text-[12px] text-red-400">
                    {error}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <span className="font-geist-mono text-[10.5px]" style={{ color: "var(--sk-fg-dim)" }}>
                    {isEn ? "Direct reply in <24h" : "Respon cepat via Telegram / Email"}
                  </span>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="sk-press inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-[13px] font-semibold transition hover:opacity-90 disabled:opacity-50"
                    style={{
                      backgroundColor: "var(--sk-btn-primary-bg)",
                      color: "var(--sk-btn-primary-fg)",
                    }}
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>
                      {submitting
                        ? isEn
                          ? "Preparing..."
                          : "Memproses..."
                        : isEn
                          ? "Submit Brief"
                          : "Kirim Brief"}
                    </span>
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
