import { Geist, Geist_Mono, Space_Grotesk, Manrope, DM_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { LanguageProvider } from "../lib/LanguageContext";
import { ThemeProvider } from "../components/sakelar/ThemeContext";
import {
  site,
  linkedinUrl,
  mediumUrl,
  telegramUrl,
  githubUrl,
  youtubeUrl,
  tiktokUrl,
  instagramUrl,
} from "../lib/site";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
  display: "swap",
});

const title = `${site.name} (0xbagas) | Web3 Product, Growth & Frontend Builder`;
const description =
  "Portofolio Bagas Ady Santoso (0xbagas), Web3 builder sejak 2017 yang aktif di produk, growth, UI/UX, komunitas, riset, dan web development.";

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: title,
    template: `%s | ${site.name}`,
  },
  description,
  keywords: [
    "Bagas Ady Santoso",
    "0xbagas",
    "Web3",
    "Web3 Growth",
    "Web3 Product",
    "Frontend Developer",
    "UI/UX Designer",
    "Blockchain Research",
    "Indonesia",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: {
    canonical: "/",
    languages: { en: "/", id: "/id", "x-default": "/" },
    types: {
      "application/rss+xml": `${site.url}/feed.xml`,
    },
  },
  other: {
    "last-modified": "2026-12-01T00:00:00Z",
    "article:modified_time": "2026-12-01T00:00:00Z",
  },
  openGraph: {
    type: "profile",
    siteName: site.name,
    url: site.url,
    title,
    description,
    locale: "id_ID",
    localeAlternate: ["en_US"],
    firstName: "Bagas Ady",
    lastName: "Santoso",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark light",
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  alternateName: "0xbagas",
  url: site.url,
  image: `${site.url}/bagas-ady-santoso.webp`,
  jobTitle: site.role,
  email: `mailto:${site.email}`,
  address: {
    "@type": "PostalAddress",
    addressCountry: site.location,
  },
  sameAs: [
    linkedinUrl,
    mediumUrl,
    telegramUrl,
    githubUrl,
    youtubeUrl,
    tiktokUrl,
    instagramUrl,
  ],
  knowsAbout: [
    "Web3",
    "Blockchain",
    "Community Growth",
    "Product Management",
    "Frontend Development",
    "UI/UX Design",
    "Protocol Research",
    "Partnerships",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: `${site.name} (${site.shortName})`,
  url: site.url,
  inLanguage: ["id", "en"],
  datePublished: "2024-01-01T00:00:00Z",
  dateModified: "2026-12-01T00:00:00Z",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Biasanya bisa bantu ngerjain apa aja?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Saya bisa bantu di sisi produk Web3 & operasional exchange, bikin website modern & UI/UX (Next.js, Tailwind CSS, WordPress), growth komunitas & partnership buat market Indonesia, sampai riset protokol dan workflow otomatis.",
      },
    },
    {
      "@type": "Question",
      name: "Gimana gaya kerja kamu kalau kolaborasi?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Simpel dan langsung eksekusi: riset dulu, pahamin masalahnya, bikin prototipe, tes langsung, lalu rapihin sambil jalan.",
      },
    },
    {
      "@type": "Question",
      name: "Open buat freelance atau full-time remote?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Open untuk keduanya: project freelance (website, UI/UX, Web3 campaign), advisory, atau gabung remote bareng tim produk dan ekosistem Web3.",
      },
    },
    {
      "@type": "Question",
      name: "Paling cepat kontak lewat mana?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Langsung chat lewat Telegram (@bagasadys) buat respon paling cepat, atau kirim detail project ke email agunggeallova@gmail.com.",
      },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      data-theme="dark"
      suppressHydrationWarning
      className={`${geist.variable} ${geistMono.variable} ${spaceGrotesk.variable} ${manrope.variable} ${dmMono.variable}`}
    >
      <body className="sakelar-body antialiased overflow-x-hidden">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([personSchema, websiteSchema, faqSchema]),
          }}
        />
        <ThemeProvider>
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
        {Boolean(process.env.VERCEL) && <Analytics />}
      </body>
    </html>
  );
}
