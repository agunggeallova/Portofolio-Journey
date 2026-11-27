import Link from "next/link";

export default function NotFound() {
  return (
    <main
      id="main"
      className="flex min-h-screen flex-col items-center justify-center px-6 py-24 text-center"
      style={{ backgroundColor: "var(--sk-bg)", color: "var(--sk-fg)" }}
    >
      <div className="sk-card max-w-[480px] rounded-[24px] p-8 sm:p-12">
        <span
          className="font-geist-mono inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[10.5px] uppercase tracking-[0.14em]"
          style={{
            borderColor: "var(--sk-line-strong)",
            backgroundColor: "var(--sk-surface)",
            color: "var(--sk-fg-dim)",
          }}
        >
          404 · NOT FOUND
        </span>

        <h1
          className="mt-5 text-[42px] font-semibold leading-none tracking-[-0.045em] sm:text-[56px]"
          style={{ color: "var(--sk-fg-strong)" }}
        >
          Halaman gak ketemu.
        </h1>

        <p
          className="mt-4 text-[14.5px] leading-[1.7]"
          style={{ color: "var(--sk-fg-muted)" }}
        >
          Link yang kamu tuju mungkin udah pindah atau emang belum ada.
        </p>

        <Link
          href="/"
          className="sk-press mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 text-[13px] font-semibold transition hover:opacity-90"
          style={{
            backgroundColor: "var(--sk-btn-primary-bg)",
            color: "var(--sk-btn-primary-fg)",
          }}
        >
          <span aria-hidden="true">←</span>
          <span>Kembali ke Beranda</span>
        </Link>
      </div>
    </main>
  );
}
