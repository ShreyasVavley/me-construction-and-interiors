import type { Metadata } from "next";
import { PageEnter } from "@/components/PageEnter";
import { ProcessView } from "@/components/ProcessView";

export const metadata: Metadata = {
  title: "How We Work | ME Construction & Interiors",
  description:
    "5 straightforward steps from site visit to handover under direct supervision by Nagaraj.",
};

export default function ProcessPage() {
  return (
    <PageEnter>
      <ProcessView />
    </PageEnter>
  );
}
