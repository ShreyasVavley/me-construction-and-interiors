import type { Metadata } from "next";
import { PageEnter } from "@/components/PageEnter";
import { ReviewsView } from "@/components/ReviewsView";

export const metadata: Metadata = {
  title: "Client Reviews | ME Construction & Interiors",
  description:
    "Verified homeowner reviews and Instagram walkthrough reels from South Bengaluru apartments.",
};

export default function ReviewsPage() {
  return (
    <PageEnter>
      <ReviewsView />
    </PageEnter>
  );
}
