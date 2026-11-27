"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, ArrowUpRight, RefreshCw, X, Film, Eye } from "lucide-react";
import { Reveal } from "./Reveal";
import { useLanguage } from "../../lib/LanguageContext";
import { youtubeUrl, tiktokUrl, instagramUrl } from "../../lib/site";

function YoutubeIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.56A3.02 3.02 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14c1.88.56 9.38.56 9.38.56s7.5 0 9.38-.56a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8ZM9.55 15.57V8.43L15.82 12l-6.27 3.57Z" />
    </svg>
  );
}

function TiktokIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1Z" />
    </svg>
  );
}

function InstagramIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z" />
    </svg>
  );
}

const CREATOR_SOCIALS = [
  {
    name: "YouTube",
    handle: "@BagasAdy",
    href: youtubeUrl,
    icon: YoutubeIcon,
  },
  {
    name: "TikTok",
    handle: "@bgsadys",
    href: tiktokUrl,
    icon: TiktokIcon,
  },
  {
    name: "Instagram",
    handle: "@bgsadys",
    href: instagramUrl,
    icon: InstagramIcon,
  },
];

function formatDate(iso, lang) {
  if (!iso) return "";
  try {
    const d = new Date(iso);
    return d.toLocaleDateString(lang === "en" ? "en-US" : "id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  } catch {
    return "";
  }
}

export default function AnimationStudioSection() {
  const { lang } = useLanguage();
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [activeVideo, setActiveVideo] = useState(null);

  useEffect(() => {
    let active = true;
    fetch("/api/youtube")
      .then((res) => res.json())
      .then((data) => {
        if (active && Array.isArray(data?.videos)) {
          setVideos(data.videos);
        }
      })
      .catch(() => {
        // fallback silently to social channel cards
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleManualSync = async () => {
    setRefreshing(true);
    try {
      const res = await fetch("/api/youtube");
      const data = await res.json();
      if (Array.isArray(data?.videos)) {
        setVideos(data.videos);
      }
    } catch {
      // ignore network error
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => {
    if (!activeVideo) return;
    const onKey = (e) => {
      if (e.key === "Escape") setActiveVideo(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [activeVideo]);

  return (
    <section
      id="animation"
      className="scroll-mt-20 border-b py-16 sm:py-[130px]"
      style={{ borderColor: "var(--sk-line)" }}
    >
      <div className="sk-container">
        {/* Top Split Header + Creator Social Dock */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className="font-geist-mono inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[10.5px] uppercase tracking-[0.14em]"
                style={{
                  borderColor: "var(--sk-line-strong)",
                  backgroundColor: "var(--sk-surface)",
                  color: "var(--sk-fg)",
                }}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full pulse-dot"
                  style={{ backgroundColor: "var(--sk-fg-strong)" }}
                />
                {lang === "en" ? "AI ANIMATION STUDIO · AUTO-SYNC" : "STUDIO ANIMASI AI · AUTO-UPDATE"}
              </span>

              <button
                type="button"
                onClick={handleManualSync}
                aria-label="Muat ulang video terbaru"
                title="Sinkronisasi ulang dari YouTube"
                className="sk-press inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-geist-mono text-[10px] transition hover:opacity-100 opacity-75"
                style={{
                  borderColor: "var(--sk-line)",
                  backgroundColor: "var(--sk-surface)",
                  color: "var(--sk-fg-muted)",
                }}
              >
                <RefreshCw className={`h-3 w-3 ${refreshing ? "animate-spin" : ""}`} />
                <span>Sync</span>
              </button>
            </div>

            <h2
              className="mt-4 font-medium tracking-[-0.04em]"
              style={{
                fontSize: "clamp(30px, 3.8vw, 48px)",
                lineHeight: 1.1,
                color: "var(--sk-fg-strong)",
              }}
            >
              {lang === "en" ? (
                <>
                  AI-driven 3D animation,
                  <span className="block" style={{ color: "var(--sk-fg-dim)" }}>
                    synced live from my channel.
                  </span>
                </>
              ) : (
                <>
                  Karya cerita &amp; animasi AI,
                  <span className="block" style={{ color: "var(--sk-fg-dim)" }}>
                    otomatis update dari YouTube.
                  </span>
                </>
              )}
            </h2>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <p className="text-[14.5px] leading-[1.7] sm:text-[15px]" style={{ color: "var(--sk-fg-muted)" }}>
              {lang === "en"
                ? "Alongside Web3 and frontend work, I actively produce AI-assisted 3D animated series, folklore mysteries, and visual storytelling across YouTube, TikTok, and Instagram."
                : "Selain ngulik produk Web3 dan web modern, saya juga aktif bikin serial animasi 3D berbasis AI, cerita misteri lokal, dan visual storytelling. Setiap upload video baru di YouTube langsung tampil otomatis di sini."}
            </p>
          </Reveal>
        </div>

        {/* 3 Creator Platform Cards (YouTube @BagasAdy, TikTok @bgsadys, Instagram @bgsadys) */}
        <Reveal delay={0.1}>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {CREATOR_SOCIALS.map((platform) => {
              const Icon = platform.icon;
              return (
                <a
                  key={platform.name}
                  href={platform.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sk-card group flex items-center justify-between gap-3 rounded-[16px] px-4 py-3.5 transition-all duration-200 hover:-translate-y-0.5"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="flex h-10 w-10 items-center justify-center rounded-[11px] border transition-transform duration-200 group-hover:scale-105"
                      style={{
                        borderColor: "var(--sk-line-strong)",
                        backgroundColor: "var(--sk-bg)",
                        color: "var(--sk-fg-strong)",
                      }}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <div
                        className="text-[14px] font-semibold tracking-tight"
                        style={{ color: "var(--sk-fg-strong)" }}
                      >
                        {platform.name}
                      </div>
                      <div
                        className="font-geist-mono text-[11.5px]"
                        style={{ color: "var(--sk-fg-dim)" }}
                      >
                        {platform.handle}
                      </div>
                    </div>
                  </div>

                  <span
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    style={{
                      borderColor: "var(--sk-line)",
                      backgroundColor: "var(--sk-bg)",
                      color: "var(--sk-fg)",
                    }}
                  >
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </a>
              );
            })}
          </div>
        </Reveal>

        {/* Auto-Synced YouTube Video Reel Grid */}
        <div className="mt-8">
          {loading ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {[0, 1, 2].map((skeleton) => (
                <div
                  key={skeleton}
                  className="sk-card h-[310px] animate-pulse rounded-[22px] p-2.5"
                >
                  <div className="h-[190px] w-full rounded-[14px] bg-white/[0.04]" />
                  <div className="mt-4 h-4 w-3/4 rounded bg-white/[0.06]" />
                  <div className="mt-2.5 h-3 w-1/2 rounded bg-white/[0.04]" />
                </div>
              ))}
            </div>
          ) : videos.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {videos.map((video, idx) => (
                <motion.article
                  key={video.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.42,
                    delay: idx * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="sk-card group flex flex-col overflow-hidden rounded-[22px] p-2.5 transition-all duration-300 hover:-translate-y-1"
                >
                  {/* Video Thumbnail Stage */}
                  <button
                    type="button"
                    onClick={() => setActiveVideo(video)}
                    aria-label={`Putar animasi ${video.title}`}
                    className="relative aspect-video w-full overflow-hidden rounded-[15px] border bg-[#0b0b0d] text-left focus:outline-none"
                    style={{ borderColor: "var(--sk-line)" }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-black/25" />

                    {/* Top Meta Badges */}
                    <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/65 px-2.5 py-0.5 font-geist-mono text-[10px] font-medium text-white backdrop-blur-md">
                        <Film className="h-3 w-3" />
                        <span>{video.isShort ? "SHORTS" : "ANIMATION"}</span>
                      </span>
                      {video.published && (
                        <span className="rounded-full border border-white/15 bg-black/65 px-2.5 py-0.5 font-geist-mono text-[10px] text-zinc-300 backdrop-blur-md">
                          {formatDate(video.published, lang)}
                        </span>
                      )}
                    </div>

                    {/* Center Glass Play Button */}
                    <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-black/65 text-white shadow-xl backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
                        <Play className="ml-0.5 h-4 w-4 fill-current" />
                      </span>
                    </div>

                    {/* Views Counter if significant */}
                    {video.views > 5 && (
                      <div className="pointer-events-none absolute bottom-3 left-3">
                        <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/65 px-2.5 py-0.5 font-geist-mono text-[10px] text-zinc-200 backdrop-blur-md">
                          <Eye className="h-3 w-3" />
                          <span>{video.views.toLocaleString("en-US")}</span>
                        </span>
                      </div>
                    )}
                  </button>

                  {/* Video Info & Direct Link */}
                  <div className="flex flex-1 flex-col justify-between px-3 pb-2.5 pt-3.5">
                    <div>
                      <h3
                        className="line-clamp-2 text-[15.5px] font-semibold leading-[1.4] tracking-[-0.02em]"
                        style={{ color: "var(--sk-fg-strong)" }}
                      >
                        {video.title}
                      </h3>
                      {video.snippet && (
                        <p
                          className="mt-1.5 line-clamp-2 text-[12.5px] leading-[1.6]"
                          style={{ color: "var(--sk-fg-muted)" }}
                        >
                          {video.snippet}
                        </p>
                      )}
                    </div>

                    <div
                      className="mt-4 flex items-center justify-between gap-2 border-t pt-3"
                      style={{ borderColor: "var(--sk-line)" }}
                    >
                      <button
                        type="button"
                        onClick={() => setActiveVideo(video)}
                        className="sk-press inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition hover:opacity-90"
                        style={{
                          backgroundColor: "var(--sk-btn-primary-bg)",
                          color: "var(--sk-btn-primary-fg)",
                        }}
                      >
                        <Play className="h-3 w-3 fill-current" />
                        <span>{lang === "en" ? "Play Here" : "Tonton"}</span>
                      </button>

                      <a
                        href={video.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-geist-mono text-[11px] opacity-75 transition hover:opacity-100"
                        style={{ color: "var(--sk-fg)" }}
                      >
                        <span>YouTube</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          ) : null}
        </div>
      </div>

      {/* Inline Cinema Video Player Modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xl"
            onClick={() => setActiveVideo(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activeVideo.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className={`sk-card relative w-full overflow-hidden rounded-[22px] ${
                activeVideo.isShort ? "max-w-[420px]" : "max-w-4xl"
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Top Bar */}
              <div
                className="flex items-center justify-between gap-3 border-b px-4 py-3"
                style={{ borderColor: "var(--sk-line)" }}
              >
                <span
                  className="truncate text-[13.5px] font-semibold"
                  style={{ color: "var(--sk-fg-strong)" }}
                >
                  {activeVideo.title}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  aria-label="Tutup pemutar video"
                  className="shrink-0 rounded-full border p-1.5 transition hover:opacity-80"
                  style={{
                    borderColor: "var(--sk-line)",
                    backgroundColor: "var(--sk-surface)",
                    color: "var(--sk-fg)",
                  }}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Embedded Player */}
              <div
                className={`relative w-full bg-black ${
                  activeVideo.isShort ? "aspect-[9/16] max-h-[72vh]" : "aspect-video"
                }`}
              >
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${activeVideo.id}?autoplay=1&rel=0`}
                  title={activeVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>

              {/* Bottom Direct Link Bar */}
              <div
                className="flex items-center justify-between gap-3 border-t px-4 py-3"
                style={{ borderColor: "var(--sk-line)" }}
              >
                <span
                  className="font-geist-mono text-[11px]"
                  style={{ color: "var(--sk-fg-dim)" }}
                >
                  @BagasAdy · {formatDate(activeVideo.published, lang)}
                </span>
                <a
                  href={activeVideo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border px-3 py-1 text-[11.5px] font-medium transition hover:opacity-85"
                  style={{
                    borderColor: "var(--sk-line-strong)",
                    backgroundColor: "var(--sk-surface)",
                    color: "var(--sk-fg)",
                  }}
                >
                  <span>Buka di YouTube</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
