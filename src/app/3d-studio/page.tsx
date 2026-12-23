import { Suspense } from "react";
import type { Metadata } from "next";
import { PageEnter } from "@/components/PageEnter";
import { Studio3DView } from "@/components/Studio3DView";

export const metadata: Metadata = {
  title: "Interactive 3D Studio | ME Construction & Interiors",
  description:
    "Try laminate finishes, under-cabinet LEDs, wardrobe doors, and 2BHK/3BHK dollhouse layouts in real time.",
};

export default function Studio3DPage() {
  return (
    <PageEnter>
      <Suspense
        fallback={
          <div className="flex min-h-[60vh] items-center justify-center text-sm font-semibold text-[#061E49]">
            Loading Interactive 3D Studio…
          </div>
        }
      >
        <Studio3DView />
      </Suspense>
    </PageEnter>
  );
}
