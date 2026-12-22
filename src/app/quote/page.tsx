import { Suspense } from "react";
import type { Metadata } from "next";
import { PageEnter } from "@/components/PageEnter";
import { QuoteView } from "@/components/QuoteView";

export const metadata: Metadata = {
  title: "Get a Free Quote | ME Construction & Interiors",
  description:
    "Use our 5-step estimate wizard to get a realistic Bengaluru interior or construction quote on WhatsApp.",
};

export default function QuotePage() {
  return (
    <PageEnter>
      <Suspense
        fallback={
          <div className="flex min-h-[60vh] items-center justify-center text-sm font-semibold text-[#1B365D]">
            Loading Quote Wizard…
          </div>
        }
      >
        <QuoteView />
      </Suspense>
    </PageEnter>
  );
}
