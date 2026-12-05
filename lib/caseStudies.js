/*
  Case study content, keyed by slug and language.
  Includes PLUBIT, Dungeon of Miners (dom), and PAIO Community.
  No em-dashes; casual natural Indonesian in `id`.
*/

import { mediumUrl } from "./site";

export const caseStudies = {
  plubit: {
    en: {
      name: "PLUBIT",
      category: "CRYPTO EXCHANGE · PRODUCT · OPERATIONS",
      tagline: "Building and running crypto exchange product and daily operations.",
      overview:
        "PLUBIT (plubit.io) is a multi-market crypto exchange offering Spot Trading, Perpetual Futures up to 150x leverage, Grid Trading, Copy Trading, Fiat Card/OTC rails, Collateral Loans, and Launchpad. My work spans product setup and daily exchange operations: white-label configuration, UI/UX, pre-release feature QA, Broker Center rollout, and Market Maker operations.",
      context:
        "An exchange has to be configured cleanly before it launches, and monitored carefully once live. That splits the role in two: preparing the platform on one side, and watching live market and wallet activity day to day on the other.",
      worked: [
        {
          title: "WHITE-LABEL EXCHANGE",
          desc: "End-to-end white-label exchange setup, platform configuration, branding, UI refinements, app configuration, and production readiness.",
        },
        {
          title: "PRODUCT & UI/UX",
          desc: "Improving exchange interfaces and user journeys while crafting visual assets like platform icons, feature graphics, banners, and UI components.",
        },
        {
          title: "FEATURE TESTING",
          desc: "Testing exchange features before release, validating user flows, catching edge cases, and coordinating fixes with engineering.",
        },
        {
          title: "EXCHANGE OPERATIONS",
          desc: "Monitoring daily crypto deposit and withdrawal activity and ensuring wallet and settlement flows run smoothly.",
        },
        {
          title: "BROKER SYSTEM",
          desc: "Supporting the setup and rollout of the Broker Panel and related broker infrastructure.",
        },
        {
          title: "MARKET MAKER",
          desc: "Supporting Market Maker (MM) configuration and market liquidity operations.",
        },
      ],
      approach: [
        "Configure the platform cleanly upfront (branding, UI, and app settings) so launches are production-ready instead of patched later.",
        "Test every user flow before release: walk through real scenarios, log what breaks, and coordinate fixes fast.",
        "Watch daily deposit and withdrawal flows closely, since operational issues show up there first.",
      ],
      stack: [
        "Product",
        "Exchange Operations",
        "Spot & 150x Futures",
        "Grid & Copy Trading",
        "UI/UX",
        "White Label",
        "Broker Systems",
        "Market Maker",
      ],
      screenshots: {
        wideTitle: "PLUBIT PLATFORM SHOWCASE",
        wide: [
          {
            src: "/images/plubit/hero.webp",
            title: "PLUBIT Exchange Home (plubit.io)",
            desc: "Exchange entry portal supporting email/phone registration, Google SSO, and Android mobile app QR download.",
          },
          {
            src: "/images/plubit/spot-trade.webp",
            title: "Live Spot Trading & Orderbook UI",
            desc: "Multi-pair markets (PLB, BTC, ETH, SOL, BNB) with TradingView candlestick charts and real-time orderbook depth.",
          },
          {
            src: "/images/plubit/products.webp",
            title: "Card Buying, Grid Bots & Copy Trading",
            desc: "Unified suite covering fiat Visa/Mastercard rails, OTC/P2P, automated Grid Trading, and Futures Copy Trading.",
          },
          {
            src: "/images/plubit/mobile-app.webp",
            title: "Mobile App & Ecosystem Operations",
            desc: "On-the-go trading flows, Broker Center infrastructure, Risk Reserve & cold-hot wallet separation.",
          },
        ],
      },
      liveHref: "https://www.plubit.io/en_US",
    },
    id: {
      name: "PLUBIT",
      category: "CRYPTO EXCHANGE · PRODUK · OPERASIONAL",
      tagline: "Nanganin produk dan operasional harian crypto exchange.",
      overview:
        "PLUBIT (plubit.io) adalah platform crypto exchange multi-market yang menghadirkan Spot Trading, Futures Perpetual hingga 150x, Grid Trading, Copy Trading, pembelian kripto via kartu/OTC, Collateral Loan, serta Launchpad. Di sini saya pegang pengembangan produk sekaligus operasional harian: setup white-label, konfigurasi platform & aplikasi mobile, UI/UX, testing fitur sebelum rilis, Broker Center, sampai operasional Market Maker.",
      context:
        "Sebuah exchange harus disiapin matang sebelum rilis, lalu dijaga ketat pas udah jalan. Jadi kerjaannya kebagi dua sisi yang saling nyambung: nyiapin platform dari awal, sekaligus mantau aktivitas harian yang kejadian di dalamnya.",
      worked: [
        {
          title: "WHITE-LABEL EXCHANGE",
          desc: "Setup white-label exchange dari awal sampai siap rilis, mulai dari konfigurasi platform, pasang branding, rapihin UI, sampai setting aplikasi.",
        },
        {
          title: "PRODUK & UI/UX",
          desc: "Bikin tampilan dan alur pakai exchange jadi lebih enak dipakai user, sekalian garap aset visual kayak ikon platform, banner fitur, dan komponen pendukung.",
        },
        {
          title: "TESTING FITUR",
          desc: "Ngetes fitur baru sebelum naik ke publik, ngecek alur user dari ujung ke ujung, nyari bug, dan koordinasi perbaikannya.",
        },
        {
          title: "OPERASIONAL EXCHANGE",
          desc: "Mantau aktivitas deposit dan withdrawal kripto tiap hari buat pastiin alur transaksi jalan lancar.",
        },
        {
          title: "SISTEM BROKER",
          desc: "Ikut bantu setup dan pengembangan Broker Panel beserta sistem pendukungnya.",
        },
        {
          title: "MARKET MAKER",
          desc: "Bantu setup dan konfigurasi operasional Market Maker (MM) buat market di dalam exchange.",
        },
      ],
      approach: [
        "Rapihin konfigurasi platform dari awal (branding, UI, dan setting aplikasi) biar pas rilis udah beneran siap pakai, bukan tambal sulam belakangan.",
        "Tes semua fitur langsung layaknya user biasa sebelum rilis, catat yang janggal, lalu beresin bareng tim.",
        "Pantau alur deposit dan withdrawal tiap hari karena kendala operasional paling cepat kelihatan dari sana.",
      ],
      stack: [
        "Produk",
        "Operasional Exchange",
        "Spot & Futures 150x",
        "Grid & Copy Trading",
        "UI/UX",
        "White Label",
        "Sistem Broker",
        "Market Maker",
      ],
      screenshots: {
        wideTitle: "TAMPILAN PLATFORM PLUBIT",
        wide: [
          {
            src: "/images/plubit/hero.webp",
            title: "PLUBIT Exchange Home (plubit.io)",
            desc: "Halaman utama exchange dengan onboarding cepat, opsi login Google, serta akses download aplikasi mobile.",
          },
          {
            src: "/images/plubit/spot-trade.webp",
            title: "Spot Trading & Orderbook Real-Time",
            desc: "Market multi-pair (PLB, BTC, ETH, SOL, BNB) lengkap dengan chart TradingView dan orderbook real-time.",
          },
          {
            src: "/images/plubit/products.webp",
            title: "Card Buying, Grid Trading & Copy Trading",
            desc: "Produk terintegrasi mulai dari pembelian kripto via kartu/OTC, Grid Bots otomatis, sampai Copy Trading Futures.",
          },
          {
            src: "/images/plubit/mobile-app.webp",
            title: "Aplikasi Mobile & Ekosistem Exchange",
            desc: "Alur trading di mobile, portal Broker Center, Market Maker, dan pengamanan wallet cold-hot + multi-sig.",
          },
        ],
      },
      liveHref: "https://www.plubit.io/en_US",
    },
  },

  dom: {
    en: {
      name: "DUNGEON OF MINERS",
      category: "LANDING PAGE · STAKING · MINI APP · ARCADE GAME",
      tagline:
        "Full-spectrum Web3 build on BNB Smart Chain: Landing Page, Staking Portal, Telegram Mini App & Primal Dragon Arena game.",
      overview:
        "Dungeon of Miners (DOM) is a Web3 mining and arcade ecosystem built on BNB Smart Chain around a fixed 1 billion $DOM supply and six global Halving eras. My work covered building the public Landing Page website, Staking website, Telegram Mini App frontend, and the integrated 32-bit fighting & wave-survival Game Mini App (Primal Dragon Arena).",
      context:
        "Most Web3 mini-apps ship a single basic tap screen with no lasting ecosystem utility. Dungeon of Miners brings together four connected surfaces: an informative marketing landing page, BEP-20 staking utility, a daily-loop Telegram Mini App, and a deep 4-limb arcade combat game directly inside the app's Arena tab.",
      worked: [
        {
          title: "01 · LANDING PAGE WEBSITE",
          desc: "Built dungeonofminers.xyz featuring the Mine DOM hero, live Halving 1/6 & max supply telemetry bar, economy explainer, roadmap, docs navigation, and staking portal entry.",
        },
        {
          title: "02 · STAKING WEBSITE",
          desc: "Built the Web3 staking frontend enabling BEP-20 $DOM holders to connect wallets, track staking pools, and manage token lockups cleanly.",
        },
        {
          title: "03 · FRONTEND TELEGRAM MINI APP",
          desc: "Built the 5-tab mobile app interface (Mine, Earn, Arena, Referral, Me): Live Mining Vault with 8h cap, Pickaxe level progression, 7-day Daily Check-in streaks, tiered Referral tracking up to 50 friends, and BEP-20 BSC Withdraw flow.",
        },
        {
          title: "04 · PRIMAL DRAGON ARENA (GAME MINI APP)",
          desc: "Built the 32-bit Arcade Wave Survival & Fighting System ('Tekken Style 4-Limb Combat Engine v4.0'): Wave Survival vs Titan Bosses, CPU & 2P Local Versus, 7-Chapter Arcade Story Ladder, Training Dojo, 12 unlockable Primal Dragons, and Elemental Aura Skin Shop.",
        },
      ],
      approach: [
        "Keep every surface visually cohesive under one dark fantasy obsidian-and-gold design system, from desktop web to mobile Telegram WebView.",
        "Bridge casual Telegram onboarding with real BNB Smart Chain utility: balance tiers directly power Pickaxe levels and unlock Arena rewards.",
        "Deliver an actual skill-based fighting engine inside the Arena tab so $DOM earns engaging gameplay utility beyond passive clicking.",
      ],
      stack: [
        "Landing Page",
        "Staking Website",
        "Telegram Mini App",
        "Game Mini App",
        "Frontend UI/UX",
        "BNB Smart Chain",
      ],
      screenshots: {
        wideTitle: "WEB & ARCADE GAME BUILDS",
        wide: [
          {
            src: "/images/dom/website.webp",
            title: "Official Landing Page (dungeonofminers.xyz)",
            desc: "Hero section, live Halving 1/6 & BSC contract telemetry bar, economy navigation, and Staking portal CTA.",
          },
          {
            src: "/images/dom/game-menu.webp",
            title: "Primal Dragon Arena - Game Mini App",
            desc: "32-bit arcade menu with Wave Survival, Versus / 2P Local PvP, 7-Chapter Story Ladder, Training Dojo & Dragon Shop.",
          },
          {
            src: "/images/dom/game-roster.webp",
            title: "12 Primal Dragons & 4-Limb Combat Engine",
            desc: "Select fighter screen with full HP/ATK/DEF/SPD stats, passive abilities, AI difficulty selector, and keyboard/touch controls.",
          },
        ],
        mobileTitle: "TELEGRAM MINI APP FRONTEND FLOW",
        mobile: [
          { src: "/images/dom/miniapp-mine.webp", label: "01 · Mine Vault & Pickaxe" },
          { src: "/images/dom/miniapp-earn.webp", label: "02 · Daily Check-in & Quests" },
          { src: "/images/dom/miniapp-referral.webp", label: "03 · Referral (+20 DOM)" },
          { src: "/images/dom/miniapp-wallet.webp", label: "04 · BEP-20 Wallet & Withdraw" },
        ],
      },
      liveHref: "https://www.dungeonofminers.xyz/",
    },
    id: {
      name: "DUNGEON OF MINERS",
      category: "LANDING PAGE · STAKING · MINI APP · GAME MINI APP",
      tagline:
        "Bangun ekosistem Web3 Dungeon of Miners di BNB Smart Chain: Landing Page, Staking Website, Frontend Telegram Mini App & Game Mini App Primal Dragon Arena.",
      overview:
        "Dungeon of Miners (DOM) adalah ekosistem mining dan game arcade Web3 di jaringan BNB Smart Chain dengan suplai tetap 1 miliar token $DOM dan 6 era Halving. Di sini saya ngerjain pembangunan Landing Page Website utama, Staking Website, Frontend Telegram Mini App, hingga Game Mini App arcade fighting 'Primal Dragon Arena'.",
      context:
        "Kebanyakan mini-app Telegram cuma punya satu layar tap sederhana tanpa utilitas ekosistem lanjutan. Dungeon of Miners menggabungkan empat produk yang saling nyambung: website utama yang informatif, portal staking BEP-20, Telegram Mini App harian, sampai game fighting 32-bit langsung di dalam tab Arena.",
      worked: [
        {
          title: "01 · BUILD LANDING PAGE WEBSITE",
          desc: "Bangun dungeonofminers.xyz lengkap dengan hero Mine DOM, telemetry bar live (Network BSC, Halving 1/6, Max Supply 1B DOM, Contract), navigasi Economy, Docs, Roadmap, dan akses Staking.",
        },
        {
          title: "02 · BUILD STAKING WEBSITE",
          desc: "Bangun website staking Web3 khusus holder token $DOM BEP-20 lengkap dengan koneksi wallet, pantauan pool, dan alur lock/claim reward yang rapi.",
        },
        {
          title: "03 · BUILD FRONTEND MINI APP",
          desc: "Bangun 5 tab utama Telegram Mini App (Mine, Earn, Arena, Referral, Me): Live Mining Vault 8 jam, progresi Pickaxe, Daily Check-in 7 hari & Quest, Referral (+20 DOM per teman verified), serta Wallet BEP-20 & Withdraw on-chain.",
        },
        {
          title: "04 · BUILD GAME MINI APP (PRIMAL DRAGON ARENA)",
          desc: "Bangun game mini app 32-bit arcade ('Tekken Style 4-Limb Combat Engine v4.0'): Play Wave Survival lawan Titan Bosses, Versus / 2P Local PvP, Arcade Story Ladder 7 chapter, Training Dojo, serta Dragon Roster (12 naga unik) & Skin Shop pakai $DOM.",
        },
      ],
      approach: [
        "Menjaga konsistensi visual obsidian-emas di seluruh lini produk, baik tampilan web desktop maupun Telegram Mini App mobile.",
        "Menggabungkan onboarding Telegram yang ringan dengan utilitas on-chain BNB Smart Chain yang nyata antar fitur.",
        "Menghadirkan game fighting arcade beneran di tab Arena supaya $DOM punya utilitas gameplay aktif, bukan sekadar tap-tap pasif.",
      ],
      stack: [
        "Landing Page",
        "Staking Website",
        "Telegram Mini App",
        "Game Mini App",
        "Frontend UI/UX",
        "BNB Smart Chain",
      ],
      screenshots: {
        wideTitle: "WEBSITE & GAME MINI APP SHOWCASE",
        wide: [
          {
            src: "/images/dom/website.webp",
            title: "Official Landing Page (dungeonofminers.xyz)",
            desc: "Hero section, bar status Halving 1/6 & kontrak BSC, navigasi Economy, Roadmap, dan portal Staking.",
          },
          {
            src: "/images/dom/game-menu.webp",
            title: "Primal Dragon Arena - Game Mini App",
            desc: "Menu arcade 32-bit dengan mode Wave Survival, Versus / 2P Local PvP, 7-Chapter Story Ladder, Training Dojo & Dragon Shop.",
          },
          {
            src: "/images/dom/game-roster.webp",
            title: "12 Primal Dragons & 4-Limb Combat Engine",
            desc: "Layar pilih karakter naga dengan stat HP/ATK/DEF/SPD, skill pasif, level AI, dan dukungan kontrol penuh.",
          },
        ],
        mobileTitle: "FRONTEND TELEGRAM MINI APP (4 LAYAR UTAMA)",
        mobile: [
          { src: "/images/dom/miniapp-mine.webp", label: "01 · Mine Vault & Pickaxe" },
          { src: "/images/dom/miniapp-earn.webp", label: "02 · Daily Check-in & Quests" },
          { src: "/images/dom/miniapp-referral.webp", label: "03 · Referral (+20 DOM)" },
          { src: "/images/dom/miniapp-wallet.webp", label: "04 · BEP-20 Wallet & Withdraw" },
        ],
      },
      liveHref: "https://www.dungeonofminers.xyz/",
    },
  },

  gayain: {
    en: {
      name: "GAYAIN NUSANTARA",
      category: "SOLO FULLSTACK WEB · NEXT.JS · UI/UX",
      tagline:
        "Explore Indonesia. Experience It Differently. Built end-to-end solo with Next.js App Router, bilingual ID/EN & WhatsApp booking.",
      overview:
        "Gayain Nusantara is a complete digital travel platform built solo from architecture and visual design to production deployment on Next.js App Router. It serves Open Trips, Private Trips, Pulau Seribu Island Resorts, and Corporate Gathering programs backed by an interactive filtering and WhatsApp-first reservation experience.",
      context:
        "Travel buyers in Indonesia want fast mobile browsing, clear itinerary transparency, open schedule visibility, and instant consultation with a specialist without wading through clunky multi-step checkout forms.",
      worked: [
        {
          title: "01 · SOLO NEXT.JS ARCHITECTURE & UI/UX",
          desc: "Designed and engineered the entire multi-page Next.js App Router website, splash preloader, responsive layout system, testimonials carousel, blog, and media gallery.",
        },
        {
          title: "02 · BILINGUAL ID/EN & DESTINATION SEARCH",
          desc: "Built an instant Indonesian / English switcher across navigation and trip data paired with a multi-parameter search filter bar (Destination, Trip Type, Duration, Travel Date).",
        },
        {
          title: "03 · 4 CORE TRIP VERTICALS & RESORTS",
          desc: "Structured Open Trip (/trip/open-trip), Private Trip, Island Resort (/resort covering 6 Kepulauan Seribu properties), and Corporate Gathering catalogs across Java & Bali/Islands.",
        },
        {
          title: "04 · ITINERARY & WHATSAPP BOOKING FLOW",
          desc: "Built trip detail pages featuring highlights, accordion itineraries, inclusions/exclusions, meeting point specs, live date availability sidebar, and prefilled WhatsApp consultation forms.",
        },
      ],
      approach: [
        "Design mobile-first clarity: put highlights, itineraries, inclusions, and open dates upfront so prospective guests decide faster.",
        "Streamline conversion through a structured 4-step consultation flow into prefilled WhatsApp inquiries instead of high-friction payment gateways.",
        "Support corporate B2B and individual travelers side-by-side with clear track record metrics (4,999+ Travelers, 100+ Companies, 300+ Programs).",
      ],
      stack: [
        "Next.js App Router",
        "Solo Fullstack",
        "UI/UX Design",
        "Bilingual ID/EN",
        "Responsive Web",
        "WhatsApp Conversion",
      ],
      screenshots: {
        wideTitle: "GAYAIN NUSANTARA PLATFORM SHOWCASE",
        wide: [
          {
            src: "/images/gayain/hero.webp",
            title: "Hero Slider & Social Proof Counters",
            desc: "Multi-slide hero showcase with ID/EN switcher and track record counters (4,999+ Travelers, 100+ Companies, 300+ Programs).",
          },
          {
            src: "/images/gayain/catalog.webp",
            title: "4-Verticals Trip Catalog (/trip)",
            desc: "Dedicated discovery cards covering Open Trip, Private Trip, Korporat, and Gathering programs.",
          },
          {
            src: "/images/gayain/booking.webp",
            title: "Trip Detail & Sticky Booking Sidebar",
            desc: "Highlights, accordion itinerary, live departure status badges (Buka / Terbatas), and direct WhatsApp consultation.",
          },
        ],
      },
      liveHref: "https://www.gayainnusantara.id/",
    },
    id: {
      name: "GAYAIN NUSANTARA",
      category: "SOLO FULLSTACK WEB · NEXT.JS · UI/UX",
      tagline:
        "Jelajahi Indonesia. Rasakan Pengalaman Berbeda. Dibangun penuh dari nol secara solo memakai Next.js App Router & alur reservasi WhatsApp.",
      overview:
        "Gayain Nusantara adalah platform digital travel lengkap yang saya kerjakan semuanya dari awal: mulai dari perancangan UI/UX, arsitektur Next.js App Router, katalog program wisata, sampai alur konsultasi reservasi. Melayani Open Trip, Private Trip, Island Resort Kepulauan Seribu, hingga Corporate Gathering.",
      context:
        "Calon traveler dan tim korporat di Indonesia butuh informasi itinerary yang rapi di HP, status jadwal keberangkatan yang jelas, dan akses ngobrol cepat ke travel specialist tanpa terhambat form checkout yang ribet.",
      worked: [
        {
          title: "01 · SOLO FULLSTACK NEXT.JS & UI/UX",
          desc: "Ngerjain seluruh halaman website dari nol dengan Next.js App Router: splash preloader, hero slider 4 slide, tata letak responsif mobile/desktop, galeri, testimoni, sampai halaman blog & kontak.",
        },
        {
          title: "02 · BILINGUAL ID/EN & FILTER PENCARIAN",
          desc: "Bikin toggle bahasa Indonesia / Inggris langsung di header serta bar pencarian & filter interaktif berdasarkan Destinasi, Jenis Trip, Durasi, dan Tanggal Perjalanan.",
        },
        {
          title: "03 · 4 LINI LAYANAN & KATALOG RESORT",
          desc: "Menyusun struktur halaman khusus untuk Open Trip, Private Trip, Island Resort (/resort berisi 6 properti di Kepulauan Seribu), dan Corporate Gathering / Team Building.",
        },
        {
          title: "04 · HALAMAN DETAIL & ALUR RESERVASI WHATSAPP",
          desc: "Halaman detail trip lengkap dengan Sorotan Trip, accordion Itinerary, Termasuk/Tidak Termasuk, titik kumpul, sidebar Tanggal Tersedia (Buka / Terbatas), dan form pesan terisi otomatis ke WhatsApp.",
        },
      ],
      approach: [
        "Utamakan kejelasan di mobile: jadwal tersedia, sorotan trip, dan itinerary accordion langsung kebaca tanpa perlu bolak-balik tanya admin.",
        "Bikin alur konversi yang natural lewat 4 langkah Cara Kerja menuju chat WhatsApp yang sudah terisi detail paket.",
        "Tampilkan social proof nyata (4.999+ Traveler, 100+ Perusahaan & Komunitas, 300+ Program) untuk meyakinkan klien personal maupun B2B.",
      ],
      stack: [
        "Next.js App Router",
        "Solo Fullstack",
        "UI/UX Design",
        "Bilingual ID/EN",
        "Responsive Web",
        "WhatsApp Booking",
      ],
      screenshots: {
        wideTitle: "TAMPILAN WEBSITE GAYAIN NUSANTARA",
        wide: [
          {
            src: "/images/gayain/hero.webp",
            title: "Hero Slider & Track Record Metrics",
            desc: "Hero interaktif lengkap dengan toggle bahasa ID/EN dan statistik 4.999+ Traveler, 100+ Perusahaan, dan 300+ Program.",
          },
          {
            src: "/images/gayain/catalog.webp",
            title: "Katalog 4 Kategori Layanan (/trip)",
            desc: "Pengelompokan rapi antara Open Trip, Private Trip, Trip Korporat, dan Acara Gathering.",
          },
          {
            src: "/images/gayain/booking.webp",
            title: "Detail Trip & Sidebar Tanggal Tersedia",
            desc: "Sorotan itinerary, badge status kuota (Buka / Terbatas), tombol Cek Ketersediaan, dan integrasi chat WhatsApp langsung.",
          },
        ],
      },
      liveHref: "https://www.gayainnusantara.id/",
    },
  },

  paio: {
    en: {
      name: "PAIO COMMUNITY",
      category: "WEB3 COMMUNITY · PARTNERSHIPS",
      tagline: "A Web3 community built around ecosystem discovery and genuine collaboration.",
      overview:
        "Paio Community is a Web3 community I build and run, focused on ecosystem discovery, partnerships, and giving projects real exposure to active users.",
      context:
        "Plenty of Web3 communities only chase short-term hype. The more durable version is a place where members discover protocols worth trying and projects meet users who actually engage.",
      worked: [
        "Community building and daily operations",
        "Partnership outreach with Web3 ecosystems",
        "Strategic collaborations and co-marketing",
        "Interactive community campaigns and AMAs",
        "Hands-on Web3 protocol exploration with members",
      ],
      approach: [
        "Treat every partnership as a fair two-way value exchange: projects get engaged users, members get something worth their time.",
        "Curate carefully before sharing. Volume is easy; earning community trust takes consistency.",
        "Design campaigns that invite members to actually try a product rather than just click a button.",
      ],
      stack: ["Community", "Partnerships", "Campaigns", "Growth", "Web3"],
      liveHref: null,
    },
    id: {
      name: "PAIO COMMUNITY",
      category: "KOMUNITAS WEB3 · PARTNERSHIP",
      tagline: "Komunitas Web3 buat ngulik ekosistem baru dan kolaborasi yang beneran hidup.",
      overview:
        "Paio Community adalah komunitas Web3 yang saya bangun dan jalankan sendiri. Fokusnya di eksplorasi ekosistem, partnership, dan bantu project dapet exposure nyata ke audiens yang beneran aktif.",
      context:
        "Banyak komunitas Web3 cuma rame sesaat buat ngejar hype. Yang jauh lebih kepake jangka panjang adalah komunitas tempat member nemu protokol bagus buat dicoba, dan project ketemu user yang beneran nyobain produknya.",
      worked: [
        "Bangun komunitas dan pegang operasional harian",
        "Partnership outreach bareng berbagai project Web3",
        "Kolaborasi strategis antara project dan komunitas",
        "Bikin campaign komunitas, AMA, dan edukasi ekosistem",
        "Ngulik dan nyobain ekosistem Web3 baru bareng member",
      ],
      approach: [
        "Jadikan partnership menguntungkan dua arah: project dapet user aktif, member dapet ekosistem bagus buat dieksplor.",
        "Saring dulu apa yang mau dibagiin. Bikin rame itu gampang, tapi jaga kepercayaan member itu yang utama.",
        "Bikin campaign yang ngajak member beneran nyobain produknya, bukan cuma ramai di komentar.",
      ],
      stack: ["Komunitas", "Partnership", "Campaign", "Growth", "Web3"],
      liveHref: null,
    },
  },
};

export const researchLink = mediumUrl;

export const caseStudySlugs = Object.keys(caseStudies);
