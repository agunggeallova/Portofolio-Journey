/**
 * Konfigurasi Data Project Portofolio 0xbagas.web.id
 *
 * Catatan Link:
 * - `liveUrl`: Isi URL jika ada halaman live / case study yang valid. Kosongkan (`null`) jika tidak ada.
 * - `repoUrl`: Isi URL GitHub hanya jika kode sumber project tersebut memang publik. Kosongkan (`null`) jika private / tidak ada.
 */

export const projectsData = [
  {
    id: "plubit-exchange",
    title: "PLUBIT Crypto Exchange",
    category: "Exchange",
    featured: true,
    role: "Product & Exchange Operations",
    year: "2025 - Sekarang",
    description:
      "Nanganin produk dan operasional crypto exchange plubit.io dari nol: setup white-label, konfigurasi Spot, Futures 150x, Grid & Copy Trading, Fiat/OTC, UI/UX, pre-release QA, Broker Center, sampai operasional Market Maker.",
    liveLabel: "Kunjungi Exchange",
    en: {
      role: "Product & Exchange Operations",
      year: "2025 - Present",
      description:
        "End-to-end crypto exchange product & operations on plubit.io: white-label setup, Spot, 150x Futures, Grid & Copy Trading, Fiat/OTC configuration, UI/UX, pre-release QA, Broker Center, and Market Maker operations.",
      liveLabel: "Visit Exchange",
    },
    image: "/images/plubit/hero.webp",
    imageStyle: "cover",
    alt: "PLUBIT Crypto Exchange | Product & Operations by Bagas",
    gallery: [
      {
        src: "/images/plubit/hero.webp",
        label: "Exchange Home",
        enLabel: "Exchange Home",
        aspect: "wide",
      },
      {
        src: "/images/plubit/spot-trade.webp",
        label: "Spot Trading & Orderbook",
        enLabel: "Spot Trading & Orderbook",
        aspect: "wide",
      },
      {
        src: "/images/plubit/products.webp",
        label: "Grid & Copy Trading",
        enLabel: "Grid & Copy Trading",
        aspect: "wide",
      },
      {
        src: "/images/plubit/mobile-app.webp",
        label: "Mobile App & Trading",
        enLabel: "Mobile App & Trading",
        aspect: "wide",
      },
    ],
    tags: ["Product", "Exchange Ops", "UI/UX", "White Label", "Market Maker"],
    liveUrl: "https://www.plubit.io/en_US",
    caseStudyUrl: "/work/plubit",
    repoUrl: null,
    isInternalLive: false,
  },
  {
    id: "dungeon-of-miners",
    title: "Dungeon of Miners (DOM)",
    category: "GameFi",
    featured: false,
    role: "Builder · Web, Staking, Mini App & Game",
    year: "2025 - Sekarang",
    description:
      "Bangun ekosistem Dungeon of Miners ($DOM) di BNB Smart Chain dari beberapa sisi: Landing Page Website utama, Staking Website, Frontend Telegram Mini App (Mine Vault, Daily Quests, Referral, Wallet & Withdraw BSC), sampai Game Mini App 32-bit arcade 'Primal Dragon Arena'.",
    liveLabel: "Kunjungi Website",
    en: {
      role: "Builder · Web, Staking, Mini App & Game",
      year: "2025 - Present",
      description:
        "Built key surfaces of the Dungeon of Miners ($DOM) ecosystem on BNB Smart Chain: Official Landing Page Website, Staking Website, Telegram Mini App frontend (Mine Vault, Quests, Referral, BEP-20 Withdraw), and the 32-bit arcade fighting Game Mini App 'Primal Dragon Arena'.",
      liveLabel: "Visit Website",
    },
    image: "/images/dom/website.webp",
    imageStyle: "cover",
    alt: "Dungeon of Miners | Landing Page, Staking, Mini App & Primal Dragon Arena",
    gallery: [
      {
        src: "/images/dom/website.webp",
        label: "Landing Page",
        enLabel: "Landing Page",
        aspect: "wide",
      },
      {
        src: "/images/dom/game-menu.webp",
        label: "Game: Primal Dragon Arena",
        enLabel: "Game: Primal Dragon Arena",
        aspect: "wide",
      },
      {
        src: "/images/dom/game-roster.webp",
        label: "Game: 12-Dragon Roster",
        enLabel: "Game: 12-Dragon Roster",
        aspect: "wide",
      },
      {
        src: "/images/dom/miniapp-mine.webp",
        label: "Mini App: Mine Vault",
        enLabel: "Mini App: Mine Vault",
        aspect: "mobile",
      },
      {
        src: "/images/dom/miniapp-earn.webp",
        label: "Mini App: Daily Quests",
        enLabel: "Mini App: Daily Quests",
        aspect: "mobile",
      },
      {
        src: "/images/dom/miniapp-referral.webp",
        label: "Mini App: Referral",
        enLabel: "Mini App: Referral",
        aspect: "mobile",
      },
      {
        src: "/images/dom/miniapp-wallet.webp",
        label: "Mini App: BSC Withdraw",
        enLabel: "Mini App: BSC Withdraw",
        aspect: "mobile",
      },
    ],
    tags: ["Landing Page", "Staking Web", "Telegram Mini App", "Game Mini App", "BNB Chain"],
    liveUrl: "https://www.dungeonofminers.xyz/",
    caseStudyUrl: "/work/dom",
    repoUrl: null,
    isInternalLive: false,
  },
  {
    id: "0xlab-scanner",
    title: "0xLab Market & EVM Scanner",
    category: "DApp",
    featured: false,
    role: "Creator & Frontend Builder",
    year: "2025",
    description:
      "Eksperimen tool Web3 real-time buatan sendiri: Contract Scanner EVM yang gabungin cek risiko GoPlus & data likuiditas DexScreener, plus Market Terminal berbasis API serverless.",
    liveLabel: "Coba Scanner",
    en: {
      role: "Creator & Frontend Builder",
      year: "2025",
      description:
        "Real-time Web3 mini-tools: an EVM Contract Scanner combining GoPlus risk checks & DexScreener liquidity data, plus a live serverless Market Terminal.",
      liveLabel: "Launch Scanner",
    },
    image: "/images/0xlab-preview.svg",
    imageStyle: "cover",
    alt: "0xLab EVM Contract Scanner & Market Terminal Preview",
    tags: ["Next.js", "Serverless API", "GoPlus", "DexScreener"],
    liveUrl: "/lab/scanner",
    repoUrl: "https://github.com/agunggeallova/Portofolio-Journey",
    isInternalLive: true,
  },
  {
    id: "gayain-nusantara",
    title: "Gayain Nusantara Platform",
    category: "Web App",
    featured: false,
    role: "Solo Fullstack & UI/UX Builder",
    year: "2024 - 2025",
    description:
      "Bangun website Gayain Nusantara secara penuh pakai Next.js App Router: desain UI/UX, bilingual ID/EN, search & filter destinasi, katalog Open Trip, Private Trip, Island Resort & Corporate Gathering, halaman itinerary + tanggal tersedia, sampai alur reservasi langsung via WhatsApp.",
    liveLabel: "Kunjungi Website",
    en: {
      role: "Solo Fullstack & UI/UX Builder",
      year: "2024 - 2025",
      description:
        "Built the complete Gayain Nusantara platform end-to-end with Next.js App Router: UI/UX design, bilingual ID/EN switcher, destination search filter, Open/Private Trip, Island Resort & Corporate catalogs, itinerary detail pages, and WhatsApp-first reservation flow.",
      liveLabel: "Visit Website",
    },
    image: "/images/gayain/hero.webp",
    imageStyle: "cover",
    alt: "Gayain Nusantara Travel Platform UI/UX Preview",
    gallery: [
      {
        src: "/images/gayain/hero.webp",
        label: "Homepage & Counters",
        enLabel: "Homepage & Counters",
        aspect: "wide",
      },
      {
        src: "/images/gayain/catalog.webp",
        label: "4 Verticals Trip Catalog",
        enLabel: "4 Verticals Trip Catalog",
        aspect: "wide",
      },
      {
        src: "/images/gayain/booking.webp",
        label: "Trip Detail & Booking Sidebar",
        enLabel: "Trip Detail & Booking Sidebar",
        aspect: "wide",
      },
    ],
    tags: ["Next.js", "Solo Build", "Bilingual ID/EN", "UI/UX", "WhatsApp Booking"],
    liveUrl: "https://www.gayainnusantara.id/",
    caseStudyUrl: "/work/gayain",
    repoUrl: null,
    isInternalLive: false,
  },
  {
    id: "krystal-wallet",
    title: "Krystal Multi-Chain Wallet",
    category: "Web3",
    featured: false,
    role: "Advocate & DeFi Growth",
    year: "2023 - 2025",
    description:
      "Bantu ngenalin multi-chain DeFi wallet ke user baru lewat edukasi fitur swap dan staking, ngaktifin komunitas, sekaligus ngasih feedback UX dari perspektif user Indonesia.",
    liveLabel: "Kunjungi Website",
    en: {
      role: "Advocate & DeFi Growth",
      year: "2023 - 2025",
      description:
        "Introduced a multi-chain DeFi wallet to new users through swap & staking education, active community support, and practical UX feedback from Indonesian users.",
      liveLabel: "Visit Website",
    },
    image: "/images/project-4.png",
    imageStyle: "cover",
    alt: "Krystal Multi-Chain DeFi Wallet Preview",
    tags: ["DeFi", "Advocacy", "User Onboarding", "UI/UX"],
    liveUrl: "https://krystal.app",
    repoUrl: null,
    isInternalLive: false,
  },
  {
    id: "prasaga-foundation",
    title: "PraSaga Foundation Indonesia",
    category: "Community",
    featured: false,
    role: "Community Growth Lead",
    year: "2025 - 2026",
    description:
      "Bawa growth komunitas untuk ekosistem Layer-1 PraSaga di Indonesia lewat campaign lokal, partnership strategis, AMA, event komunitas, dan kolaborasi antar ekosistem.",
    liveLabel: "Website PraSaga",
    en: {
      role: "Community Growth Lead",
      year: "2025 - 2026",
      description:
        "Led community expansion for the PraSaga Layer-1 ecosystem in Indonesia through localized campaigns, strategic partnerships, AMAs, and community events.",
      liveLabel: "Visit PraSaga",
    },
    image: "/images/prasaga-preview.svg",
    imageStyle: "cover",
    alt: "PraSaga Foundation Indonesia | Community Growth by Bagas",
    tags: ["Layer-1", "Community Growth", "Partnerships", "Indonesia"],
    liveUrl: "https://www.prasaga.com",
    repoUrl: null,
    isInternalLive: false,
  },
  {
    id: "paio-community",
    title: "PAIO Community & Partnerships",
    category: "Community",
    featured: false,
    role: "Founder & Community Lead",
    year: "2024 - Sekarang",
    description:
      "Komunitas Web3 yang fokus di eksplorasi ekosistem, kolaborasi strategis, partnership outreach, dan campaign bareng project biar dapet exposure nyata ke user aktif.",
    liveLabel: "Baca Case Study",
    en: {
      role: "Founder & Community Lead",
      year: "2024 - Present",
      description:
        "A Web3 community built around ecosystem discovery, strategic partnership outreach, and joint campaigns that give projects authentic exposure to active users.",
      liveLabel: "Read Case Study",
    },
    image: "/images/paio-preview.svg",
    imageStyle: "cover",
    alt: "PAIO Web3 Community & Partnerships Preview",
    tags: ["Community", "Partnerships", "Campaigns", "Growth"],
    liveUrl: "/work/paio",
    repoUrl: null,
    isInternalLive: true,
  },
];

export const projectCategories = [
  "All",
  "Exchange",
  "GameFi",
  "DApp",
  "Web App",
  "Web3",
  "Community",
];

export const contributedEcosystems = [
  { name: "PLUBIT", logo: "/logos/projects/plubit.webp" },
  { name: "Dungeon of Miners", logo: null },
  { name: "PraSaga", logo: "/logos/projects/prasaga.webp" },
  { name: "Safle", logo: "/logos/projects/safle.webp" },
  { name: "Krystal Wallet", logo: "/logos/projects/krystal-wallet.webp" },
  { name: "TALAXEUM", logo: "/logos/projects/talaxeum.webp" },
  { name: "Project Larix", logo: "/logos/projects/larix.webp" },
  { name: "Channels.finance", logo: "/logos/projects/channels-finance.webp" },
  { name: "Taiko", logo: "/logos/projects/taiko.webp" },
  { name: "Cryptoiz Research", logo: null },
  { name: "InCrypto School", logo: null },
];
