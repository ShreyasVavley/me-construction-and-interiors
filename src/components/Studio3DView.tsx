"use client";

import dynamic from "next/dynamic";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { HardwareWarrantyBar } from "@/components/HardwareWarrantyBar";
import { LiveCostCalculator } from "@/components/LiveCostCalculator";
import { MaterialSwatchBar } from "@/components/MaterialSwatchBar";

const ModularKitchen3D = dynamic(
  () => import("@/components/three/ModularKitchen3D"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[420px] items-center justify-center rounded-3xl border border-[#E7E1D8] bg-[#F3EFE8] text-sm font-medium text-[#1B365D]">
        Loading Interactive Modular Kitchen…
      </div>
    ),
  }
);

const WardrobeStudy3D = dynamic(
  () => import("@/components/three/WardrobeStudy3D"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[420px] items-center justify-center rounded-3xl border border-[#E7E1D8] bg-[#F3EFE8] text-sm font-medium text-[#1B365D]">
        Loading Wardrobe &amp; Study Unit…
      </div>
    ),
  }
);

const DollhouseFloorplan3D = dynamic(
  () => import("@/components/three/DollhouseFloorplan3D"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[420px] items-center justify-center rounded-3xl border border-[#E7E1D8] bg-[#EFECE6] text-sm font-medium text-[#1B365D]">
        Loading Apartment Dollhouse…
      </div>
    ),
  }
);

type StudioTab = "kitchen" | "wardrobe" | "dollhouse";

export function Studio3DView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [studioTab, setStudioTab] = useState<StudioTab>("kitchen");

  useEffect(() => {
    const t = searchParams.get("tab");
    if (t === "kitchen" || t === "wardrobe" || t === "dollhouse") {
      setStudioTab(t);
    }
  }, [searchParams]);

  const handleSelectPresetForQuote = (presetName: string) => {
    const qs = new URLSearchParams({ config: presetName });
    router.push(`/quote?${qs.toString()}`);
  };

  const handleSendEstimateToQuote = (payload: {
    label: string;
    bhk: string;
    budget: string;
  }) => {
    const qs = new URLSearchParams({
      config: payload.label,
      bhk: payload.bhk,
      budget: payload.budget,
    });
    router.push(`/quote?${qs.toString()}`);
  };

  return (
    <section className="w-full px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="flex flex-col justify-between gap-5 xl:flex-row xl:items-end">
        <div className="max-w-2xl">
          <span className="inline-flex h-7 items-center gap-1.5 rounded-full bg-[#1B365D]/8 px-3 text-[11px] font-bold tracking-wide text-[#D63B2F] uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            Interactive 3D Studio
          </span>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#1B365D] sm:text-4xl">
            Try finishes before we build.
          </h1>
          <p className="mt-2 text-base leading-relaxed text-[#475569]">
            Rotate the room, compare laminate shades, test under-cabinet lighting, and open wardrobe doors directly in your browser.
          </p>
        </div>

        <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
          <div className="inline-flex h-9 items-center gap-2 whitespace-nowrap rounded-full border border-[#C5A059]/45 bg-[#FFF9ED] px-4 text-xs font-bold text-[#1B365D]">
            <span className="text-[10px] font-semibold tracking-wider text-[#8C6239] uppercase">
              Est. Range
            </span>
            <span>
              {studioTab === "kitchen"
                ? "₹2.8L – ₹3.6L"
                : studioTab === "wardrobe"
                ? "₹1.9L – ₹2.6L"
                : "₹8L – ₹11L (2BHK) · ₹12L – ₹16L (3BHK)"}
            </span>
          </div>

          <div className="no-scrollbar inline-flex w-fit max-w-full flex-nowrap overflow-x-auto rounded-full border border-[#1B365D]/10 bg-[#F1ECE3] p-1">
            {(
              [
                ["kitchen", "Modular Kitchen"],
                ["wardrobe", "Wardrobe & Study"],
                ["dollhouse", "2BHK / 3BHK Dollhouse"],
              ] as const
            ).map(([id, label]) => {
              const active = studioTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setStudioTab(id)}
                  className={`relative inline-flex h-9 shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 text-sm font-medium transition-all ${
                    active ? "text-white" : "text-[#1B365D]/75 hover:text-[#1B365D]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="studioPageTab"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-[#1B365D] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={studioTab}
            initial={{ opacity: 0, y: 12, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.99 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            {studioTab === "kitchen" && (
              <ModularKitchen3D onSelectPresetForQuote={handleSelectPresetForQuote} />
            )}
            {studioTab === "wardrobe" && (
              <WardrobeStudy3D onSelectPresetForQuote={handleSelectPresetForQuote} />
            )}
            {studioTab === "dollhouse" && (
              <DollhouseFloorplan3D onSelectPresetForQuote={handleSelectPresetForQuote} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <LiveCostCalculator
        studioTab={studioTab}
        onSendToQuote={handleSendEstimateToQuote}
      />

      <HardwareWarrantyBar />

      <MaterialSwatchBar />
    </section>
  );
}
