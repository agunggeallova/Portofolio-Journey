import ScannerApp from "../../../components/lab/ScannerApp";
import { site } from "../../../lib/site";

export const metadata = {
  title: `0xLab EVM Contract Scanner | ${site.name}`,
  description:
    "EVM Token Contract Scanner interaktif berbasis GoPlus Security & DexScreener untuk mengecek risiko smart contract dan likuiditas pair real-time.",
  alternates: { canonical: "/lab/scanner" },
};

export default function ScannerPage() {
  return <ScannerApp />;
}
