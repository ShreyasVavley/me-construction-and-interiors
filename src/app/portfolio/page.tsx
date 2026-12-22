import type { Metadata } from "next";
import { PageEnter } from "@/components/PageEnter";
import { PortfolioView } from "@/components/PortfolioView";

export const metadata: Metadata = {
  title: "Portfolio | ME Construction & Interiors",
  description:
    "Filterable 2, 3, and 4 BHK interior projects across South Bengaluru with interactive Before/After sliders.",
};

export default function PortfolioPage() {
  return (
    <PageEnter>
      <PortfolioView />
    </PageEnter>
  );
}
