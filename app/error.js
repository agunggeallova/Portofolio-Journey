"use client";

export default function Error({ reset }) {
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
          RUNTIME ERROR
        </span>

        <h1
          className="mt-5 text-[36px] font-semibold leading-tight tracking-[-0.04em] sm:text-[46px]"
          style={{ color: "var(--sk-fg-strong)" }}
        >
          Ada sedikit gangguan.
        </h1>

        <p
          className="mt-4 text-[14.5px] leading-[1.7]"
          style={{ color: "var(--sk-fg-muted)" }}
        >
          Halaman sempat gagal dimuat. Coba muat ulang sebentar.
        </p>

        <button
          type="button"
          onClick={() => reset()}
          className="sk-press mt-8 inline-flex cursor-pointer items-center gap-2 rounded-full border-0 px-6 py-3 text-[13px] font-semibold transition hover:opacity-90"
          style={{
            backgroundColor: "var(--sk-btn-primary-bg)",
            color: "var(--sk-btn-primary-fg)",
          }}
        >
          <span>Muat Ulang</span>
          <span aria-hidden="true">↻</span>
        </button>
      </div>
    </main>
  );
}
