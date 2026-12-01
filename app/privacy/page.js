import Link from "next/link";
import { site } from "../../lib/site";

export const metadata = {
  title: `Privacy & Transparency | ${site.name}`,
  description:
    "Kebijakan privasi dan transparansi data untuk portofolio Bagas Ady Santoso (0xbagas.web.id).",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <main
      className="min-h-screen px-4 py-16 sm:px-6 sm:py-24"
      style={{ backgroundColor: "var(--sk-bg)", color: "var(--sk-fg)" }}
    >
      <div className="mx-auto max-w-[760px]">
        <Link
          href="/"
          className="font-geist-mono inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[11.5px] transition hover:opacity-80"
          style={{
            borderColor: "var(--sk-line-strong)",
            backgroundColor: "var(--sk-surface)",
            color: "var(--sk-fg)",
          }}
        >
          &larr; Kembali ke Beranda
        </Link>

        <article className="sk-card mt-8 rounded-[24px] p-6 sm:p-10">
          <span
            className="font-geist-mono text-[11px] uppercase tracking-[0.14em]"
            style={{ color: "var(--sk-fg-dim)" }}
          >
            PRIVACY &amp; TRANSPARENCY · UPDATED DEC 2026
          </span>

          <h1
            className="mt-3 text-[30px] font-semibold tracking-[-0.03em] sm:text-[38px]"
            style={{ color: "var(--sk-fg-strong)" }}
          >
            Privacy &amp; Data Transparency
          </h1>

          <div
            className="mt-6 space-y-5 text-[14.5px] leading-[1.75]"
            style={{ color: "var(--sk-fg-muted)" }}
          >
            <p>
              Website <strong style={{ color: "var(--sk-fg-strong)" }}>0xbagas.web.id</strong> adalah
              portofolio personal milik Bagas Ady Santoso. Tidak ada iklan pihak ketiga, tracker
              periklanan lintas situs, maupun penjualan data pengunjung.
            </p>

            <section>
              <h2
                className="text-[16px] font-semibold"
                style={{ color: "var(--sk-fg-strong)" }}
              >
                1. Analytics &amp; Performa
              </h2>
              <p className="mt-1.5">
                Saat di-hosting di Vercel, statistik kunjungan anonim bersifat agregat (tanpa cookie
                pelacakan personal) dipakai hanya untuk memantau performa dan stabilitas halaman.
              </p>
            </section>

            <section>
              <h2
                className="text-[16px] font-semibold"
                style={{ color: "var(--sk-fg-strong)" }}
              >
                2. Form Project Brief (/api/contact)
              </h2>
              <p className="mt-1.5">
                Informasi yang kamu isi pada form brief (nama, kontak Telegram/Email, dan detail
                project) tidak disimpan di database publik atau dibagikan ke pihak ketiga. Data
                tersebut hanya dipakai untuk membalas pertanyaan kolaborasi kamu secara langsung.
              </p>
            </section>

            <section>
              <h2
                className="text-[16px] font-semibold"
                style={{ color: "var(--sk-fg-strong)" }}
              >
                3. Tools 0xLab &amp; Feed Eksternal
              </h2>
              <p className="mt-1.5">
                Fitur 0xLab Scanner &amp; Market Terminal hanya meneruskan query kontrak/token secara
                real-time ke API publik GoPlus, DexScreener, CoinMarketCap/CoinGecko, serta embed
                chart TradingView. Jangan pernah memasukkan private key atau seed phrase di form mana
                pun.
              </p>
            </section>

            <section>
              <h2
                className="text-[16px] font-semibold"
                style={{ color: "var(--sk-fg-strong)" }}
              >
                4. Kontak Terkait Privasi
              </h2>
              <p className="mt-1.5">
                Pertanyaan seputar data atau transparansi dapat dikirim ke{" "}
                <a
                  href={`mailto:${site.email}`}
                  className="underline underline-offset-4"
                  style={{ color: "var(--sk-fg-strong)" }}
                >
                  {site.email}
                </a>
                .
              </p>
            </section>
          </div>
        </article>
      </div>
    </main>
  );
}
