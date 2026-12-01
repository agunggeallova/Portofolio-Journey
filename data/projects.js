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
      "Nanganin produk dan operasional crypto exchange dari nol: setup white-label, konfigurasi platform & aplikasi, UI/UX, testing fitur sebelum rilis, Broker Panel, sampai operasional Market Maker.",
    liveLabel: "Baca Case Study",
    en: {
      role: "Product & Exchange Operations",
      year: "2025 - Present",
      description:
        "End-to-end crypto exchange product & daily operations: white-label setup, platform & app configuration, UI/UX, pre-release feature testing, Broker Panel, and Market Maker coordination.",
      liveLabel: "Read Case Study",
    },
    image: "/images/plubit-preview.svg",
    imageStyle: "cover",
    alt: "PLUBIT Crypto Exchange | Product & Operations by Bagas",
    tags: ["Product", "Exchange Ops", "UI/UX", "White Label", "Market Maker"],
    liveUrl: "/work/plubit",
    repoUrl: null,
    isInternalLive: true,
  },
  {
    id: "dungeon-of-miners",
    title: "Dungeon of Miners (DOM)",
    category: "GameFi",
    featured: false,
    role: "Web3 Product & Ecosystem",
    year: "2025 - Sekarang",
    description:
      "Telegram Mini App & ekosistem game idle-mining Web3 di jaringan BNB Smart Chain dengan total suplai tetap 1 miliar DOM, mekanisme 6 era Halving, progresi level Pickaxe, dan penarikan on-chain otomatis.",
    liveLabel: "Kunjungi Website",
    en: {
      role: "Web3 Product & Ecosystem",
      year: "2025 - Present",
      description:
        "Telegram Mini App & Web3 idle-mining game ecosystem on BNB Smart Chain featuring a 1B fixed supply, 6 Halving eras, Pickaxe level progression, and automated on-chain withdrawals.",
      liveLabel: "Visit Website",
    },
    image: "/images/dungeon-of-miners.png",
    imageStyle: "cover",
    alt: "Dungeon of Miners | Telegram Mini App & Idle Mining on BNB Smart Chain",
    tags: ["Telegram Mini App", "BNB Chain", "GameFi", "On-Chain"],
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
    role: "Web Developer & UI/UX",
    year: "2024 - 2025",
    description:
      "Garap website dan pengalaman UI/UX buat platform travel Gayain Nusantara, mulai dari arsitektur halaman, penyajian katalog trip, sampai alur reservasi yang simpel di mobile.",
    liveLabel: "Kunjungi Website",
    en: {
      role: "Web Developer & UI/UX",
      year: "2024 - 2025",
      description:
        "Designed and built the web experience for Gayain Nusantara travel platform, covering page architecture, curated trip catalog, and a friction-free mobile booking flow.",
      liveLabel: "Visit Website",
    },
    image: "/images/gayain-preview.svg",
    imageStyle: "cover",
    alt: "Gayain Nusantara Travel Platform UI/UX Preview",
    tags: ["Web Development", "UI/UX", "Booking Flow", "Responsive"],
    liveUrl: "https://gayainnusantara.id",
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
