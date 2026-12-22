import type { Metadata } from "next";
import { PageEnter } from "@/components/PageEnter";
import { ServicesView } from "@/components/ServicesView";

export const metadata: Metadata = {
  title: "Services | ME Construction & Interiors",
  description:
    "Modular kitchens, wardrobes, TV units, false ceilings, civil prep, deco paint, and invisible balcony safety nets across Bengaluru.",
};

export default function ServicesPage() {
  return (
    <PageEnter>
      <ServicesView />
    </PageEnter>
  );
}
