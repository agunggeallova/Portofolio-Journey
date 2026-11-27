/*
  Single source of truth for identity and verified outbound links.
*/

export const site = {
  name: "Bagas Ady Santoso",
  shortName: "0xBAGAS",
  role: "Web3 Growth & Product",
  location: "Indonesia",
  url: "https://www.0xbagas.web.id",
  email: "agunggeallova@gmail.com",
  yearsInWeb3: "8+",
  startedYear: "2017",
};

export const mediumUrl = "https://medium.com/@bagasady";
export const linkedinUrl = "https://id.linkedin.com/in/bagas-ady-santoso-b32a69182";
export const telegramUrl = "https://t.me/bagasadys";
export const githubUrl = "https://github.com/agunggeallova";

// AI Animation & Storytelling creator channels
export const youtubeUrl = "https://www.youtube.com/@BagasAdy";
export const youtubeChannelId = "UCSk3_t-VsBLholnP_wpJgLQ";
export const tiktokUrl = "https://www.tiktok.com/@bgsadys";
export const instagramUrl = "https://www.instagram.com/bgsadys/";

export const socials = [
  {
    id: "email",
    label: "EMAIL",
    href: `mailto:${site.email}`,
    external: false,
  },
  {
    id: "telegram",
    label: "TELEGRAM",
    href: telegramUrl,
    external: true,
  },
  {
    id: "linkedin",
    label: "LINKEDIN",
    href: linkedinUrl,
    external: true,
  },
  {
    id: "medium",
    label: "MEDIUM",
    href: mediumUrl,
    external: true,
  },
  {
    id: "youtube",
    label: "YOUTUBE",
    href: youtubeUrl,
    external: true,
  },
  {
    id: "tiktok",
    label: "TIKTOK",
    href: tiktokUrl,
    external: true,
  },
  {
    id: "instagram",
    label: "INSTAGRAM",
    href: instagramUrl,
    external: true,
  },
];
