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
        "PLUBIT is a crypto exchange. My work spans product development and exchange operations: white-label setup, platform and app configuration, UI/UX, pre-release feature testing, and the daily operational flows that keep the exchange running.",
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
        "UI/UX",
        "White Label",
        "Testing",
        "Broker Systems",
        "Market Maker",
      ],
      liveHref: null,
    },
    id: {
      name: "PLUBIT",
      category: "CRYPTO EXCHANGE · PRODUK · OPERASIONAL",
      tagline: "Nanganin produk dan operasional harian crypto exchange.",
      overview:
        "PLUBIT adalah platform crypto exchange. Di sini saya pegang pengembangan produk sekaligus operasional harian: mulai dari setup white-label, konfigurasi platform & aplikasi, UI/UX, testing fitur sebelum rilis, sampai mantau alur operasional biar exchange jalan terus tanpa kendala.",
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
        "UI/UX",
        "White Label",
        "Testing",
        "Sistem Broker",
        "Market Maker",
      ],
      liveHref: null,
    },
  },

  dom: {
    en: {
      name: "DUNGEON OF MINERS",
      category: "TELEGRAM MINI APP · GAMEFI · BNB CHAIN",
      tagline: "On-chain idle mining ecosystem powered by six Halving eras on BNB Smart Chain.",
      overview:
        "Dungeon of Miners (DOM) is a Web3 idle-mining Telegram Mini App and token ecosystem on BNB Smart Chain. It operates around a permanently fixed supply of 1 billion DOM tokens, six global Halving eras, Pickaxe upgrade progression, and automated on-chain BSC withdrawals.",
      context:
        "Most tap-to-earn or idle mini-apps suffer from uncapped inflation and confusing wallet friction. Dungeon of Miners addresses both by tying emissions to shared pool Halving milestones rather than arbitrary timers, while keeping onboarding effortless inside Telegram.",
      worked: [
        {
          title: "PRODUCT & GAMEPLAY LOOP",
          desc: "Structuring the core idle-mining user journey, Pickaxe level progression, daily check-ins, and referral mechanics inside a seamless Telegram Mini App flow.",
        },
        {
          title: "HALVING TOKENOMICS UX",
          desc: "Translating the 1B fixed DOM supply and six shared-pool Halving eras into clear in-app progress indicators that players immediately understand.",
        },
        {
          title: "ON-CHAIN BSC FLOWS",
          desc: "Validating wallet connection and gas-sponsored BNB Smart Chain withdrawal flows so users can claim mined tokens cleanly without friction.",
        },
        {
          title: "COMMUNITY & ECOSYSTEM ROLLOUT",
          desc: "Preparing launch narratives, player onboarding guides, and ecosystem growth loops to drive organic retention across eras.",
        },
      ],
      approach: [
        "Keep onboarding frictionless inside Telegram first, then introduce Web3 wallet mechanics naturally when users are ready to withdraw.",
        "Make tokenomics transparent visually so players can track global era emissions and Pickaxe efficiency in real time.",
        "Test progression balance and withdrawal edge cases rigorously before scaling user acquisition.",
      ],
      stack: ["Telegram Mini App", "BNB Smart Chain", "GameFi", "Tokenomics", "Product UX"],
      liveHref: "https://www.dungeonofminers.xyz/",
    },
    id: {
      name: "DUNGEON OF MINERS",
      category: "TELEGRAM MINI APP · GAMEFI · BNB CHAIN",
      tagline: "Ekosistem game idle-mining Web3 dengan mekanisme 6 era Halving di BNB Smart Chain.",
      overview:
        "Dungeon of Miners (DOM) adalah Telegram Mini App dan ekosistem idle-mining Web3 di jaringan BNB Smart Chain (BSC). Sistemnya jalan di atas total suplai tetap 1 miliar token DOM tanpa minting tambahan, terbagi ke dalam 6 era Halving global, progresi upgrade Pickaxe, dan penarikan on-chain otomatis ke wallet.",
      context:
        "Banyak mini-app mining di Telegram kejebak inflasi token tanpa batas dan alur klaim yang bikin bingung user baru. Di Dungeon of Miners, distribusi token dikunci pakai pool era Halving yang transparan sementara pengalaman mainnya tetap ringan langsung dari Telegram.",
      worked: [
        {
          title: "PRODUK & ALUR GAMEPLAY",
          desc: "Ngerancang dan ngetes alur main idle-mining harian, sistem level Pickaxe, check-in, dan mekanisme referral biar tetap seru dan gampang dipahami.",
        },
        {
          title: "UX TOKENOMICS & HALVING",
          desc: "Bikin tampilan informasi suplai tetap 1 miliar DOM dan progres 6 era Halving jadi jelas kebaca sama pemain langsung di dalam aplikasi.",
        },
        {
          title: "ALUR WITHDRAW ON-CHAIN BSC",
          desc: "Memastikan alur konek wallet dan penarikan token DOM ke jaringan BNB Smart Chain berjalan mulus dan aman buat user.",
        },
        {
          title: "GROWTH & EDUKASI PEMAIN",
          desc: "Nyiapin materi edukasi ekosistem, panduan main, dan strategi aktivasi komunitas biar retensi pemain terjaga di tiap pergantian era.",
        },
      ],
      approach: [
        "Bikin user masuk dan main semudah mungkin lewat Telegram dulu, baru kenalin alur wallet on-chain pas mereka siap tarik hasil mining.",
        "Tampilkan progres pool Halving dan efisiensi Pickaxe secara transparan supaya pemain paham nilai tokennya.",
        "Uji keseimbangan ekonomi game dan alur klaim dari sisi user sebelum digeber ke komunitas luas.",
      ],
      stack: ["Telegram Mini App", "BNB Smart Chain", "GameFi", "Tokenomics", "Product UX"],
      liveHref: "https://www.dungeonofminers.xyz/",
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
