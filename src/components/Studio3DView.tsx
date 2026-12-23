"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { HardwareWarrantyBar } from "@/components/HardwareWarrantyBar";
import { MaterialSwatchBar } from "@/components/MaterialSwatchBar";

const ModularKitchen3D = dynamic(
  () => import("@/components/three/ModularKitchen3D"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[420px] items-center justify-center rounded-3xl border border-[#E5D6C4] bg-[#F3EFE8] text-sm font-medium text-[#061E49]">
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
      <div className="flex h-[420px] items-center justify-center rounded-3xl border border-[#E5D6C4] bg-[#F3EFE8] text-sm font-medium text-[#061E49]">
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
      <div className="flex h-[420px] items-center justify-center rounded-3xl border border-[#E5D6C4] bg-[#EFECE6] text-sm font-medium text-[#061E49]">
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

  return (
    <section className="w-full px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="flex flex-col justify-between gap-5 xl:flex-row xl:items-end">
        <div className="max-w-2xl">
          <span className="inline-flex h-7 items-center gap-1.5 rounded-full bg-[#061E49]/8 px-3 text-[11px] font-bold tracking-wide text-[#91472E] uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            Interactive 3D Studio
          </span>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#061E49] sm:text-4xl">
            Try finishes before we build.
          </h1>
          <p className="mt-2 text-base leading-relaxed text-[#53647A]">
            Rotate the room, compare laminate shades, test under-cabinet lighting, and open wardrobe doors directly in your browser.
          </p>
        </div>

        <div className="no-scrollbar inline-flex w-fit max-w-full flex-nowrap overflow-x-auto rounded-full border border-[#061E49]/10 bg-[#F1ECE3] p-1">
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
                  active ? "text-white" : "text-[#061E49]/75 hover:text-[#061E49]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="studioPageTab"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-[#061E49] shadow-sm"
                  />
                )}
                <span className="relative z-10">{label}</span>
              </button>
            );
          })}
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

      <MaterialSwatchBar />

      <HardwareWarrantyBar />

      {/* Clean Custom Quote CTA Strip (No Hardcoded Prices) */}
      <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-3xl border border-[#061E49]/12 bg-white p-6 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-lg font-bold text-[#061E49]">
            Like this layout or finish?
          </h2>
          <p className="mt-0.5 text-sm text-[#53647A]">
            Share your floor plan and we&apos;ll send a tailored room-wise quote on WhatsApp.
          </p>
        </div>
        <Link
          href="/quote"
          className="group inline-flex h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#061E49] px-6 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#041432]"
        >
          Request a Custom Quote
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  );
}
