/*
  Localized copy for EN and casual ID.
  No em-dashes anywhere; timeline reflects Bagas's Web3 journey starting in 2017-2018.
*/

export const translations = {
  en: {
    nav: {
      about: "About",
      work: "Work",
      experience: "Experience",
      writing: "Writing",
      lab: "Lab",
      contact: "Contact",
      availability: "OPEN FOR COLLABORATION",
      menuLabel: "Toggle menu",
    },

    hero: {
      eyebrow: "WEB3 · PRODUCT · GROWTH · RESEARCH",
      h1Line1: "BUILDING",
      h1Line2: "FOR",
      h1Line3: "THE OPEN",
      h1Line4: "WEB.",
      introPre: "I'm ",
      introName: "Bagas Ady Santoso",
      introPost:
        ", a Web3 builder since 2017 working across growth, product, community, research, and modern web experiences.",
      roundLinkLine1: "MORE",
      roundLinkLine2: "ABOUT ME ↓",
      mainnet: "ETHEREUM MAINNET",
      block: "BLOCK",
      gas: "GAS 0.8 GWEI",
      status: "STATUS:",
      synced: "SYNCED",
    },

    ticker: ["COMMUNITY GROWTH", "WEB3 STRATEGY", "CREATIVE DIRECTION", "BLOCKCHAIN EDUCATION"],

    about: {
      index: "01",
      eyebrow: "ABOUT",
      headingPre: "Web3 is my foundation. ",
      headingHighlight: "Building",
      headingPost: " is where I'm going.",
      lead: [
        "I jumped into Web3 around 2017 to 2018 and I'm still here today. Starting out exploring ecosystems and communities taught me quickly what actually works for real users versus what only sounds good in a pitch deck.",
        "Over the years my work expanded across content, protocol research, growth, partnerships, localization, and Indonesian market expansion.",
        "These days I spend most of my time close to the product itself: crypto exchange product and operations, UI/UX, digital platforms, and practical AI automation. I still research the same way I always have, by using the product first before writing about it.",
      ],
      pillarsTitle: "WHAT I WORK ON",
      pillars: [
        { icon: "growth", label: "Growth" },
        { icon: "product", label: "Product" },
        { icon: "community", label: "Community" },
        { icon: "research", label: "Research" },
        { icon: "tech", label: "Technology" },
        { icon: "business", label: "Business" },
      ],
      panelsHint: "Tap a card to read more",
      panels: [
        {
          icon: "journey",
          title: "My Journey",
          summary: "Early Web3 explorer (2017-2018) → community → research → growth → product.",
          body: [
            "I got into Web3 around 2017-2018 and stayed through multiple market cycles, contributing across community management and ecosystem building for projects like PraSaga, Safle, Krystal Wallet, TALAXEUM, Project Larix, and Channels.finance.",
            "The scope grew naturally into growth strategy, partnerships, localized marketing, market expansion, AMAs, community events, and strategic collaborations focused on Indonesia.",
            "Writing followed right after. I published as an author at Cryptoiz Research and InCrypto School, and independently on Medium.",
          ],
        },
        {
          icon: "product",
          title: "What I Do Today",
          summary: "Web3 product, exchange operations, community, and digital business.",
          body: [
            "Most of my focus sits on Web3 product and exchange operations. At PLUBIT I handle white-label exchange setup, platform and app configuration, UI/UX, pre-release feature testing, daily deposit and withdrawal monitoring, Broker Panel development, and Market Maker operations.",
            "Alongside that I build Paio Community, a Web3 community focused on partnerships, collaboration, and giving projects real exposure.",
            "Outside Web3 I also build websites for businesses like June Grafika (printing and custom packaging) and Gayain Nusantara (a travel platform), covering both the web build and UI/UX.",
          ],
        },
        {
          icon: "tech",
          title: "Technology & Automation",
          summary: "Bots, scripts, and AI tooling built to cut out repetitive manual work.",
          body: [
            "I don't call myself a pure software engineer, yet I love building practical tools: Telegram bots, Google Apps Script automation, smart message parsing, webhooks, and Google Sheets automation.",
            "On the web side: Next.js, Tailwind CSS, WordPress, Elementor, WooCommerce, custom plugins, and API integrations.",
            "I'm also developing Shiro, a personal AI assistant concept designed to handle everyday tasks through voice and automation.",
          ],
        },
        {
          icon: "research",
          title: "How I Work",
          summary: "Research → understand → build → test → improve → grow.",
          body: [
            "I don't like writing about things I haven't actually used. Docs tell you what a product claims to do; using it tells you what it really feels like.",
            "I keep things practical. I'd rather ship a working version fast and refine it than plan something perfect that never launches.",
            "Research gives me the map. Building gives me the truth. Growth happens when the two line up.",
          ],
        },
      ],
      tagline: "Research. Build. Connect. Grow.",
      stats: [
        { value: "8+", label: "Years in Web3" },
        { value: "2017", label: "Started in Web3" },
        { value: "30+", label: "Projects Handled" },
      ],
    },

    work: {
      eyebrow: "SELECTED WORK",
      headingPre: "Things I've ",
      headingHighlight: "helped build.",
      headingPost: "",
      intro: "A few projects showing the mix of product, community, and research.",
      contributionLabel: "MY CONTRIBUTION",
      projects: [
        {
          slug: "plubit",
          name: "PLUBIT",
          category: "CRYPTO EXCHANGE · PRODUCT · OPERATIONS",
          description:
            "Managing product development and exchange operations across white-label setup, platform configuration, testing, and daily operations.",
          contribution:
            "White-label exchange setup, UI/UX, app configuration, feature testing, deposit & withdrawal monitoring, Broker Panel development, and Market Maker operations.",
          tags: ["Product", "Operations", "UI/UX", "White Label", "Market Maker"],
          cta: "EXPLORE PROJECT",
          href: "/work/plubit",
        },
        {
          slug: "paio",
          name: "PAIO COMMUNITY",
          category: "WEB3 COMMUNITY · PARTNERSHIPS",
          description:
            "Building a Web3 community focused on ecosystem discovery, strategic collaborations, partnerships, and community-led growth.",
          contribution:
            "Community building, partnership outreach, campaigns, and connecting Web3 projects with an engaged audience.",
          tags: ["Community", "Partnerships", "Growth", "Web3"],
          cta: "VIEW CASE STUDY",
          href: "/work/paio",
        },
        {
          slug: "research",
          name: "WEB3 RESEARCH",
          category: "RESEARCH · WRITING · EDUCATION",
          description:
            "Researching, testing, and writing about emerging blockchain ecosystems, protocols, infrastructure, and Web3 products.",
          contribution:
            "Author at Cryptoiz Research and InCrypto School, plus independent writing covering DeFi, zero knowledge, Layer 1 to Layer 3, and ecosystem deep dives.",
          tags: ["Research", "Writing", "DeFi", "Education"],
          cta: "READ RESEARCH",
          href: "https://medium.com/@bagasady",
          external: true,
        },
        {
          slug: "web-projects",
          name: "WEB PROJECTS",
          category: "WEB DEVELOPMENT · UI/UX · BEYOND WEB3",
          description:
            "Websites built for businesses outside Web3: June Grafika in printing and custom packaging, and Gayain Nusantara, a travel platform.",
          contribution:
            "Website development and UI/UX covering site structure, page layout, content presentation, and the booking flow for Gayain Nusantara.",
          tags: ["Web Dev", "UI/UX", "Website"],
          cta: "VISIT GAYAIN NUSANTARA",
          href: "https://gayainnusantara.id",
          external: true,
        },
      ],
    },

    experience: {
      eyebrow: "EXPERIENCE",
      headingPre: "Where I've ",
      headingHighlight: "worked.",
      headingPost: "",
      roles: [
        {
          date: "FEB 2025\nJUL 2026",
          title: "PraSaga Foundation",
          role: "Community Growth",
          desc: "Led community growth for the Indonesian market through localized campaigns, partnerships, AMAs, events, and strategic collaborations.",
          tags: ["Community Growth", "Indonesia", "Partnerships", "Localization"],
        },
        {
          date: "AUG 2024\nFEB 2025",
          title: "Safle",
          role: "Moderator",
          desc: "Kept community conversations healthy and informative, supporting users and bringing their feedback back to the team.",
          tags: ["Community", "Support", "Web3"],
        },
        {
          date: "APR 2023\nFEB 2025",
          title: "Krystal Wallet",
          role: "Advocate",
          desc: "Connected a DeFi wallet with new users through advocacy, education, and community engagement.",
          tags: ["DeFi", "Advocacy", "Education"],
        },
        {
          date: "JAN 2023\nFEB 2025",
          title: "Cryptoiz Research",
          role: "Author",
          desc: "Wrote research and educational pieces covering protocols, ecosystems, and the wider crypto landscape.",
          tags: ["Research", "Writing", "Education"],
        },
        {
          date: "2017\n2023",
          title: "Web3 Early Journey, TALAXEUM, Larix & Channels",
          role: "Explorer & Community Manager",
          desc: "Entered Web3 in 2017-2018 and grew communities across multiple DeFi and blockchain projects.",
          tags: ["Community", "Web3", "Growth"],
        },
      ],
    },

    capabilities: {
      eyebrow: "CAPABILITIES",
      headingPre: "What I bring to ",
      headingHighlight: "the table.",
      headingPost: "",
      groups: [
        {
          icon: "growth",
          title: "Growth",
          desc: "Taking a product to a market and building real momentum around it.",
          items: [
            "Community Strategy",
            "Market Expansion",
            "Partnerships",
            "Campaign Strategy",
            "Localization",
            "Community Operations",
          ],
        },
        {
          icon: "product",
          title: "Product",
          desc: "Focusing on usability, hierarchy, and real user behavior, not just visuals.",
          items: [
            "Product Thinking",
            "UI/UX Perspective",
            "User Journey",
            "Product Research",
            "Feature Ideation",
            "Digital Experience",
          ],
        },
        {
          icon: "research",
          title: "Research",
          desc: "Turning complex Web3 ideas into clear narratives and educational content.",
          items: [
            "Web3 Research",
            "Protocol Research",
            "Market Research",
            "Blockchain Ecosystems",
            "Educational Content",
            "Technical Research",
          ],
        },
        {
          icon: "tech",
          title: "Build",
          desc: "Shipping small tools and automations that remove repetitive work.",
          items: [
            "AI Automation",
            "Website Development",
            "WordPress",
            "API Integration",
            "Prototyping",
            "Telegram Bots",
            "Google Apps Script",
          ],
        },
      ],
      toolsTitle: "TOOLS",
      tools: ["Figma", "Notion", "Discord", "Telegram", "Canva", "AI Tools", "WordPress"],
    },

    writing: {
      eyebrow: "RESEARCH & WRITING",
      headingPre: "Exploring Web3 ",
      headingHighlight: "by using it.",
      headingPost: "",
      intro:
        "I research protocols, test products and ecosystems hands-on, then turn what I learn into clear writing.",
      topicsTitle: "TOPICS I COVER",
      topics: [
        "DeFi",
        "Layer 1",
        "Layer 2",
        "Layer 3",
        "Zero Knowledge",
        "Ethereum",
        "zkSync",
        "Arbitrum",
        "Taiko",
        "Cosmos",
        "NFT",
        "Testnet",
        "Airdrop",
        "Staking",
        "Launchpad",
        "Infrastructure",
      ],
      publishedTitle: "PUBLISHED AT",
      published: ["Cryptoiz Research", "InCrypto School", "Medium (@bagasady)"],
      cta: "VIEW ALL RESEARCH",
    },

    lab: {
      eyebrow: "0xLAB",
      headingPre: "Experiments & tools ",
      headingHighlight: "I've built.",
      headingPost: "",
      intro: "Small interactive things I build around Web3 to test ideas fast.",
      stackLabel: "STACK",
      launch: "LAUNCH",
      experiments: [
        {
          index: "EXPERIMENT // 001",
          name: "MARKET TERMINAL",
          category: "MARKET DATA · WEB3 TOOL",
          description:
            "A crypto market interface for exploring live prices, market moves, and trading data.",
          stack: ["CoinMarketCap API", "CoinGecko", "Serverless"],
          href: "/lab/market",
        },
        {
          index: "EXPERIMENT // 002",
          name: "CONTRACT SCANNER",
          category: "ONCHAIN · RISK INTELLIGENCE",
          description:
            "An EVM token scanner combining contract risk signals with decentralized market data.",
          stack: ["GoPlus", "DexScreener", "Serverless"],
          href: "/lab/scanner",
        },
        {
          index: "EXPERIMENT // 003",
          name: "TOKENOMICS LAB",
          category: "ECONOMY · SIMULATOR",
          description:
            "Interactive FDV, TGE circulating unlock, linear vesting & shared-pool Halving era simulator.",
          stack: ["Vesting Math", "Halving", "SVG Chart"],
          href: "/lab/tokenomics",
        },
      ],
    },

    currently: {
      eyebrow: "CURRENTLY",
      title: "STATUS.LOG",
      log: [
        "researching new protocols",
        "building Web3 experiments",
        "exploring AI x automation",
        "refining product experiences",
        "growing communities & ecosystems",
      ],
    },

    contributed: {
      eyebrow: "CONTRIBUTED TO",
      note: "Web3 and blockchain projects I've worked with since 2017-2018.",
      items: [
        "PraSaga",
        "Safle",
        "Krystal Wallet",
        "TALAXEUM",
        "Project Larix",
        "Channels.finance",
        "Cryptoiz Research",
        "InCrypto School",
      ],
    },

    contact: {
      eyebrow: "CONTACT",
      headingLine1: "Got something cool to build?",
      headingLink: "Let's talk.",
      intro:
        "Always open to chat about Web3 products, growth, community, partnerships, research, and interesting things being built onchain.",
      openToTitle: "OPEN TO",
      openTo: ["Collaboration", "Web3 Projects", "Partnerships", "Product", "Research"],
      footerRole: "WEB3 · PRODUCT · GROWTH · RESEARCH",
      rights: "All rights reserved.",
    },

    caseStudy: {
      back: "BACK TO WORK",
      sections: {
        overview: "OVERVIEW",
        context: "CONTEXT",
        worked: "WHAT I WORKED ON",
        approach: "APPROACH",
        stack: "SKILLS & TOOLS",
        links: "RELATED LINKS",
      },
      note: "Written from my own contribution. No unverified performance figures are published here.",
    },
  },

  id: {
    nav: {
      about: "Tentang",
      work: "Project",
      experience: "Pengalaman",
      writing: "Tulisan",
      lab: "0xLab",
      contact: "Kontak",
      availability: "OPEN BUAT KOLABORASI",
      menuLabel: "Buka menu",
    },

    hero: {
      eyebrow: "WEB3 · PRODUCT · GROWTH · RESEARCH",
      h1Line1: "BUILDING",
      h1Line2: "FOR",
      h1Line3: "THE OPEN",
      h1Line4: "WEB.",
      introPre: "Halo, saya ",
      introName: "Bagas Ady Santoso",
      introPost:
        ". Udah terjun di dunia Web3 sejak 2017-2018 sampai sekarang, aktif ngulik growth, produk, komunitas, riset, dan bikin web modern.",
      roundLinkLine1: "KENAL",
      roundLinkLine2: "LEBIH JAUH ↓",
      mainnet: "ETHEREUM MAINNET",
      block: "BLOCK",
      gas: "GAS 0.8 GWEI",
      status: "STATUS:",
      synced: "SYNCED",
    },

    ticker: ["COMMUNITY GROWTH", "WEB3 STRATEGY", "CREATIVE DIRECTION", "BLOCKCHAIN EDUCATION"],

    about: {
      index: "01",
      eyebrow: "TENTANG SAYA",
      headingPre: "Web3 jadi fondasi saya. ",
      headingHighlight: "Bikin produk nyata",
      headingPost: " jadi fokus sekarang.",
      lead: [
        "Saya mulai nyemplung ke dunia Web3 sekitar tahun 2017-2018 dan sampai detik ini masih terus di sini. Awalnya dari ngulik ekosistem dan komunitas, jadi cepat banget paham mana ide yang beneran kepake user dan mana yang cuma bagus di slide presentasi.",
        "Lama-lama kerjaannya makin luas: bikin konten, riset protokol, growth, partnership, sampai bantu project masuk ke market Indonesia.",
        "Sekarang waktunya lebih banyak nempel langsung ke produknya: mulai dari produk & operasional exchange, UI/UX, bikin website, sampai automation AI biar kerjaan makin ringkas. Gaya riset saya masih sama, cobain dulu produknya baru ditulis.",
      ],
      pillarsTitle: "YANG BIASA SAYA KERJAIN",
      pillars: [
        { icon: "growth", label: "Growth" },
        { icon: "product", label: "Produk" },
        { icon: "community", label: "Komunitas" },
        { icon: "research", label: "Riset" },
        { icon: "tech", label: "Teknologi" },
        { icon: "business", label: "Bisnis" },
      ],
      panelsHint: "Klik kartu buat baca ceritanya",
      panels: [
        {
          icon: "journey",
          title: "Cerita Awal di Web3",
          summary: "Mulai nyemplung 2017-2018 → komunitas → riset → growth → produk.",
          body: [
            "Terjun ke Web3 sejak 2017-2018 dan ngelewatin beberapa siklus market. Banyak bantu di sisi komunitas dan ekosistem bareng project kayak PraSaga, Safle, Krystal Wallet, TALAXEUM, Project Larix, dan Channels.finance.",
            "Dari situ lanjut masuk ke growth strategy, partnership, campaign lokal, AMA, event komunitas, dan kolaborasi buat bantu project berkembang di Indonesia.",
            "Sambil jalan juga aktif nulis riset sebagai author di Cryptoiz Research dan InCrypto School, plus nulis santai tapi dalam di Medium pribadi.",
          ],
        },
        {
          icon: "product",
          title: "Lagi Ngerjain Apa Sekarang",
          summary: "Produk Web3, operasional exchange, komunitas, dan web bisnis.",
          body: [
            "Sekarang fokus utama ada di produk Web3 dan operasional exchange. Di PLUBIT saya pegang setup white-label exchange, konfigurasi platform & aplikasi, UI/UX, testing fitur sebelum rilis, pantau deposit & withdraw harian, Broker Panel, sampai operasional Market Maker.",
            "Di samping itu, saya bangun Paio Community buat wadah kolaborasi, partnership, dan bantu project Web3 dapet exposure nyata ke user yang beneran aktif.",
            "Di luar Web3, saya juga garap website dan UI/UX buat bisnis lokal kayak June Grafika (printing & custom packaging) dan Gayain Nusantara (platform travel).",
          ],
        },
        {
          icon: "tech",
          title: "Teknologi & Automation",
          summary: "Bikin bot, script, dan tool AI biar gak capek kerja manual.",
          body: [
            "Saya gak melabeli diri sebagai software engineer murni, tapi hobi banget ngulik dan bikin tool yang kepake langsung: Telegram bot, Google Apps Script, message parsing otomatis, webhook, dan Google Sheets automation.",
            "Buat urusan web: Next.js, Tailwind CSS, WordPress, Elementor & WooCommerce, custom plugin, dan sambungin API.",
            "Lagi ngembangin Shiro juga, konsep asisten AI pribadi berbasis suara dan automation buat bantu aktivitas harian.",
          ],
        },
        {
          icon: "research",
          title: "Gaya Kerja Saya",
          summary: "Riset → pahamin → bikin → tes → rapihin → grow.",
          body: [
            "Saya gak suka bahas produk yang belum pernah saya pakai sendiri. Baca dokumentasi cuma kasih tau klaimnya; nyobain langsung bikin kita tau rasanya beneran.",
            "Lebih suka gerak cepat dan praktis. Mending rilis versi jalan dulu lalu dibagusin sambil dites, daripada kebanyakan rencana tapi gak pernah rilis.",
            "Riset kasih saya peta. Bikin langsung kasih saya kenyataan. Growth datang waktu keduanya ketemu.",
          ],
        },
      ],
      tagline: "Research. Build. Connect. Grow.",
      stats: [
        { value: "8+", label: "Tahun di Web3" },
        { value: "2017", label: "Mulai Terjun" },
        { value: "30+", label: "Project Digarap" },
      ],
    },

    work: {
      eyebrow: "PROJECT PILIHAN",
      headingPre: "Yang pernah ",
      headingHighlight: "saya garap.",
      headingPost: "",
      intro: "Beberapa project pilihan dari sisi produk, komunitas, sampai riset.",
      contributionLabel: "KONTRIBUSI SAYA",
      projects: [
        {
          slug: "plubit",
          name: "PLUBIT",
          category: "CRYPTO EXCHANGE · PRODUK · OPERASIONAL",
          description:
            "Pegang pengembangan produk dan operasional exchange mulai dari setup white-label, konfigurasi platform, testing fitur, sampai operasional harian.",
          contribution:
            "Setup white-label exchange, UI/UX, konfigurasi aplikasi, testing fitur, pantau deposit & withdrawal, pengembangan Broker Panel, dan operasional Market Maker.",
          tags: ["Produk", "Operasional", "UI/UX", "White Label", "Market Maker"],
          cta: "LIHAT PROJECT",
          href: "/work/plubit",
        },
        {
          slug: "paio",
          name: "PAIO COMMUNITY",
          category: "KOMUNITAS WEB3 · PARTNERSHIP",
          description:
            "Bangun komunitas Web3 buat eksplorasi ekosistem, kolaborasi strategis, partnership, dan growth bareng komunitas.",
          contribution:
            "Bangun komunitas, partnership outreach, bikin campaign, dan hubungin project Web3 ke audiens yang beneran aktif.",
          tags: ["Komunitas", "Partnership", "Growth", "Web3"],
          cta: "LIHAT CASE STUDY",
          href: "/work/paio",
        },
        {
          slug: "research",
          name: "WEB3 RESEARCH",
          category: "RISET · TULISAN · EDUKASI",
          description:
            "Riset, cobain langsung, lalu nulis soal ekosistem blockchain, protokol baru, infrastruktur, dan produk Web3.",
          contribution:
            "Author di Cryptoiz Research dan InCrypto School, plus tulisan pribadi soal DeFi, zero knowledge, Layer 1 sampai Layer 3.",
          tags: ["Riset", "Tulisan", "DeFi", "Edukasi"],
          cta: "BACA RISET",
          href: "https://medium.com/@bagasady",
          external: true,
        },
        {
          slug: "web-projects",
          name: "WEB PROJECTS",
          category: "WEB DEVELOPMENT · UI/UX · DI LUAR WEB3",
          description:
            "Website yang saya garap buat bisnis di luar Web3: June Grafika (printing & custom packaging) dan Gayain Nusantara (platform travel).",
          contribution:
            "Bikin website dan UI/UX: struktur halaman, tata letak, tampilan konten, dan alur booking buat Gayain Nusantara.",
          tags: ["Web Dev", "UI/UX", "Website"],
          cta: "KUNJUNGI GAYAIN NUSANTARA",
          href: "https://gayainnusantara.id",
          external: true,
        },
      ],
    },

    experience: {
      eyebrow: "PENGALAMAN",
      headingPre: "Tempat saya ",
      headingHighlight: "pernah berkarya.",
      headingPost: "",
      roles: [
        {
          date: "FEB 2025\nJUL 2026",
          title: "PraSaga Foundation",
          role: "Community Growth",
          desc: "Bawa growth komunitas untuk market Indonesia lewat campaign lokal, partnership, AMA, event, dan kolaborasi strategis.",
          tags: ["Community Growth", "Indonesia", "Partnership", "Lokalisasi"],
        },
        {
          date: "AUG 2024\nFEB 2025",
          title: "Safle",
          role: "Moderator",
          desc: "Jaga obrolan komunitas biar tetap sehat dan informatif, bantu user, dan terusin feedback mereka ke tim.",
          tags: ["Komunitas", "Support", "Web3"],
        },
        {
          date: "APR 2023\nFEB 2025",
          title: "Krystal Wallet",
          role: "Advocate",
          desc: "Ngenalin DeFi wallet ke user baru lewat edukasi santai, advocacy, dan interaksi aktif bareng komunitas.",
          tags: ["DeFi", "Advocacy", "Edukasi"],
        },
        {
          date: "JAN 2023\nFEB 2025",
          title: "Cryptoiz Research",
          role: "Author",
          desc: "Nulis riset dan materi edukasi seputar protokol, ekosistem, dan perkembangan dunia kripto.",
          tags: ["Riset", "Tulisan", "Edukasi"],
        },
        {
          date: "2017\n2023",
          title: "Web3 Early Journey, TALAXEUM, Larix & Channels",
          role: "Early Explorer & Community Manager",
          desc: "Mulai terjun ke Web3 sekitar 2017-2018 dan lanjut ngelola serta nge-grow komunitas di beberapa project kripto.",
          tags: ["Komunitas", "Web3", "Growth"],
        },
      ],
    },

    capabilities: {
      eyebrow: "KAPABILITAS",
      headingPre: "Yang biasa ",
      headingHighlight: "saya bantu.",
      headingPost: "",
      groups: [
        {
          icon: "growth",
          title: "Growth",
          desc: "Bantu produk masuk ke market dan bikin momentumnya jalan.",
          items: [
            "Community Strategy",
            "Market Expansion",
            "Partnership",
            "Campaign Strategy",
            "Lokalisasi",
            "Community Operations",
          ],
        },
        {
          icon: "product",
          title: "Produk",
          desc: "Mikirin alur pakai, hierarki, dan kebiasaan user, bukan cuma tampilan luar.",
          items: [
            "Product Thinking",
            "Perspektif UI/UX",
            "User Journey",
            "Product Research",
            "Feature Ideation",
            "Digital Experience",
          ],
        },
        {
          icon: "research",
          title: "Riset",
          desc: "Bikin topik Web3 yang ribet jadi cerita dan edukasi yang gampang dipahami.",
          items: [
            "Riset Web3",
            "Riset Protokol",
            "Riset Pasar",
            "Ekosistem Blockchain",
            "Konten Edukasi",
            "Riset Teknis",
          ],
        },
        {
          icon: "tech",
          title: "Build",
          desc: "Bikin tool kecil dan automation biar gak buang waktu di kerjaan berulang.",
          items: [
            "AI Automation",
            "Website Development",
            "WordPress",
            "Integrasi API",
            "Prototyping",
            "Telegram Bot",
            "Google Apps Script",
          ],
        },
      ],
      toolsTitle: "TOOLS",
      tools: ["Figma", "Notion", "Discord", "Telegram", "Canva", "AI Tools", "WordPress"],
    },

    writing: {
      eyebrow: "RISET & TULISAN",
      headingPre: "Ngulik Web3 ",
      headingHighlight: "sambil dipakai langsung.",
      headingPost: "",
      intro:
        "Saya biasa riset protokol, cobain langsung produk dan ekosistemnya, lalu tuangin temuannya jadi tulisan yang enak dibaca.",
      topicsTitle: "TOPIK YANG SERING SAYA TULIS",
      topics: [
        "DeFi",
        "Layer 1",
        "Layer 2",
        "Layer 3",
        "Zero Knowledge",
        "Ethereum",
        "zkSync",
        "Arbitrum",
        "Taiko",
        "Cosmos",
        "NFT",
        "Testnet",
        "Airdrop",
        "Staking",
        "Launchpad",
        "Infrastruktur",
      ],
      publishedTitle: "TERBIT DI",
      published: ["Cryptoiz Research", "InCrypto School", "Medium (@bagasady)"],
      cta: "BACA SEMUA RISET",
    },

    lab: {
      eyebrow: "0xLAB",
      headingPre: "Eksperimen & tool ",
      headingHighlight: "yang saya bikin.",
      headingPost: "",
      intro: "Project kecil dan tool interaktif seputar Web3 yang saya buat buat ngetes ide.",
      stackLabel: "STACK",
      launch: "COBAIN",
      experiments: [
        {
          index: "EXPERIMENT // 001",
          name: "MARKET TERMINAL",
          category: "DATA PASAR · TOOL WEB3",
          description:
            "Tampilan market kripto buat mantau harga, pergerakan pasar, dan data trading secara live.",
          stack: ["CoinMarketCap API", "CoinGecko", "Serverless"],
          href: "/lab/market",
        },
        {
          index: "EXPERIMENT // 002",
          name: "CONTRACT SCANNER",
          category: "ONCHAIN · RISK INTELLIGENCE",
          description:
            "Scanner token EVM yang gabungin cek keamanan kontrak dengan data market DEX secara langsung.",
          stack: ["GoPlus", "DexScreener", "Serverless"],
          href: "/lab/scanner",
        },
        {
          index: "EXPERIMENT // 003",
          name: "TOKENOMICS LAB",
          category: "EKONOMI TOKEN · SIMULATOR",
          description:
            "Simulator interaktif untuk menghitung FDV, Market Cap TGE, kurva vesting, dan pembagian pool era Halving.",
          stack: ["Vesting Math", "Halving", "SVG Chart"],
          href: "/lab/tokenomics",
        },
      ],
    },

    currently: {
      eyebrow: "LAGI NGAPAIN",
      title: "STATUS.LOG",
      log: [
        "ngulik & riset protokol baru",
        "bikin eksperimen tool Web3",
        "eksplor AI x automation",
        "rapihin UX & detail produk",
        "bangun komunitas & ekosistem",
      ],
    },

    contributed: {
      eyebrow: "PERNAH IKUT GARAP",
      note: "Project Web3 dan blockchain yang pernah saya kerjain sejak 2017-2018.",
      items: [
        "PraSaga",
        "Safle",
        "Krystal Wallet",
        "TALAXEUM",
        "Project Larix",
        "Channels.finance",
        "Cryptoiz Research",
        "InCrypto School",
      ],
    },

    contact: {
      eyebrow: "KONTAK",
      headingLine1: "Ada project atau ide seru?",
      headingLink: "Ngobrol yuk.",
      intro:
        "Santai aja buat ngobrol soal produk Web3, growth, komunitas, partnership, riset, atau hal keren yang lagi kamu bangun onchain.",
      openToTitle: "OPEN BUAT",
      openTo: ["Kolaborasi", "Project Web3", "Partnership", "Produk", "Riset"],
      footerRole: "WEB3 · PRODUCT · GROWTH · RESEARCH",
      rights: "All rights reserved.",
    },

    caseStudy: {
      back: "KEMBALI KE PROJECT",
      sections: {
        overview: "RINGKASAN",
        context: "KONTEKS",
        worked: "YANG SAYA KERJAIN",
        approach: "CARA KERJA",
        stack: "SKILL & TOOLS",
        links: "TAUTAN TERKAIT",
      },
      note: "Ditulis langsung dari pengalaman saya di project ini tanpa angka performa yang dibuat-buat.",
    },
  },
};
