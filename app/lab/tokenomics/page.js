import TokenomicsApp from "../../../components/lab/TokenomicsApp";
import { site } from "../../../lib/site";

export const metadata = {
  title: `0xLab Tokenomics & Halving Simulator | ${site.name}`,
  description:
    "Simulasi interaktif tokenomics Web3: hitung FDV, Market Cap TGE, jadwal unlock vesting, dan distribusi pool Halving secara live.",
  alternates: { canonical: "/lab/tokenomics" },
};

export default function TokenomicsPage() {
  return <TokenomicsApp />;
}
