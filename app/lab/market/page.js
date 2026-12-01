import MarketApp from "../../../components/lab/MarketApp";
import { site } from "../../../lib/site";

export const metadata = {
  title: `0xLab Crypto Market Terminal | ${site.name}`,
  description:
    "Terminal market kripto real-time dengan 100 aset teratas, grafik TradingView interaktif, dan ringkasan metrik on-the-fly.",
  alternates: { canonical: "/lab/market" },
};

export default function MarketPage() {
  return <MarketApp />;
}
