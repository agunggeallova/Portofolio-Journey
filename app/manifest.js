import { site } from "../lib/site";

export default function manifest() {
  return {
    name: `${site.name} (${site.shortName})`,
    short_name: site.shortName,
    description:
      "Portofolio Bagas Ady Santoso (0xbagas), Web3 builder sejak 2017 di bidang produk, exchange ops, growth, UI/UX, riset, dan animasi AI.",
    start_url: "/",
    display: "standalone",
    background_color: "#0a0a0a",
    theme_color: "#0a0a0a",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
