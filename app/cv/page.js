import CvView from "../../components/CvView";
import { site } from "../../lib/site";

export const metadata = {
  title: `CV & Media Kit | ${site.name}`,
  description:
    "Resume dan ringkasan pengalaman Bagas Ady Santoso (0xbagas) di produk Web3, operasional exchange, growth, UI/UX, dan frontend development sejak 2017.",
  alternates: {
    canonical: "/cv",
  },
};

export default function CvPage() {
  return <CvView />;
}
