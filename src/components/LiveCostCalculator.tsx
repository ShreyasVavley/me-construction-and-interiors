"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Calculator } from "lucide-react";

type Tier = "essential" | "signature" | "luxury";
type StudioTab = "kitchen" | "wardrobe" | "dollhouse";

const PRICING: Record<string, Record<Tier, { range: string; budgetOption: string; note: string }>> = {
  kitchen: {
    essential: { range: "₹2.2L – ₹2.8L", budgetOption: "₹3L – ₹6L", note: "BWR ply, laminate shutters, standard soft-close" },
    signature: { range: "₹2.8L – ₹3.6L", budgetOption: "₹3L – ₹6L", note: "BWP ply, Hettich tandem boxes, LED profiles" },
    luxury: { range: "₹3.8L – ₹5.0L", budgetOption: "₹6L – ₹10L", note: "PU matte / acrylic, quartz top, glass display uppers" },
  },
  wardrobe: {
    essential: { range: "₹1.4L – ₹1.9L", budgetOption: "₹3L – ₹6L", note: "Matte laminate shutters, loft storage, SS handles" },
    signature: { range: "₹1.9L – ₹2.6L", budgetOption: "₹3L – ₹6L", note: "Soft-close hinges, integrated study desk, warm LED" },
    luxury: { range: "₹2.8L – ₹3.8L", budgetOption: "₹6L – ₹10L", note: "Tinted glass / PU finish, fluted accents, internal drawers" },
  },
  "2bhk": {
    essential: { range: "₹6.5L – ₹8.5L", budgetOption: "₹6L – ₹10L", note: "Kitchen, 2 wardrobes, TV unit & basic POP ceiling" },
    signature: { range: "₹8.5L – ₹11.5L", budgetOption: "₹10L – ₹15L", note: "Full woodwork, study nook, cove LEDs & soft-close hardware" },
    luxury: { range: "₹12L – ₹16L", budgetOption: "₹15L+", note: "PU/acrylic finishes, fluted panels, curtains & civil prep" },
  },
  "3bhk": {
    essential: { range: "₹9.5L – ₹12.5L", budgetOption: "₹10L – ₹15L", note: "Kitchen, 3 wardrobes, TV unit & essential ceiling work" },
    signature: { range: "₹12.5L – ₹16.5L", budgetOption: "₹15L+", note: "Complete 3BHK factory finish, glass uppers & cove lighting" },
    luxury: { range: "₹17L – ₹22L", budgetOption: "₹15L+", note: "Turnkey luxury PU/veneer, custom study, wallpaper & civil" },
  },
};

export function LiveCostCalculator({
  studioTab,
  onSendToQuote,
}: {
  studioTab: StudioTab;
  onSendToQuote: (payload: { label: string; bhk: string; budget: string }) => void;
}) {
  const [tier, setTier] = useState<Tier>("signature");
  const [homeSize, setHomeSize] = useState<"2bhk" | "3bhk">("3bhk");

  const activeKey = studioTab === "dollhouse" ? homeSize : studioTab;
  const activePricing = PRICING[activeKey][tier];

  const activeLabel =
    studioTab === "kitchen"
      ? "Modular Kitchen"
      : studioTab === "wardrobe"
      ? "Wardrobe & Study"
      : homeSize === "2bhk"
      ? "2 BHK Full Home"
      : "3 BHK Full Home";

  const tierTitle = tier.charAt(0).toUpperCase() + tier.slice(1);

  return (
    <div className="mt-6 rounded-3xl border border-[#1B365D]/12 bg-white p-5 sm:p-6">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        {/* Left: Scope + Tier Switcher */}
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#1B365D] uppercase">
              <Calculator className="h-4 w-4 text-[#D63B2F]" />
              Live Estimate Calculator
            </span>
            {studioTab === "dollhouse" && (
              <div className="inline-flex rounded-full border border-[#E0D9CE] bg-[#FAF7F2] p-0.5">
                {(["2bhk", "3bhk"] as const).map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setHomeSize(sz)}
                    className={`rounded-full px-3 py-0.5 text-[11px] font-bold uppercase transition ${
                      homeSize === sz ? "bg-[#1B365D] text-white" : "text-[#475569]"
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="no-scrollbar inline-flex w-fit max-w-full overflow-x-auto rounded-full border border-[#1B365D]/10 bg-[#F1ECE3] p-1">
            {(
              [
                ["essential", "Essential"],
                ["signature", "Signature"],
                ["luxury", "Luxury"],
              ] as const
            ).map(([id, label]) => {
              const active = tier === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTier(id)}
                  className={`relative inline-flex h-9 shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B365D]/30 ${
                    active ? "text-white" : "text-[#1B365D]/75 hover:text-[#1B365D]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="costTierPill"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-[#1B365D]"
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Middle: Price Readout */}
        <div className="lg:text-center">
          <p className="text-[11px] font-semibold tracking-wider text-[#64748B] uppercase">
            {activeLabel} · {tierTitle} Tier
          </p>
          <p className="mt-0.5 font-display text-2xl font-extrabold text-[#1B365D] sm:text-3xl">
            {activePricing.range}
          </p>
          <p className="mt-0.5 text-xs text-[#475569]">{activePricing.note}</p>
        </div>

        {/* Right: Send to Quote CTA */}
        <button
          type="button"
          onClick={() =>
            onSendToQuote({
              label: `${activeLabel} (${tierTitle}: ${activePricing.range})`,
              bhk: studioTab === "dollhouse" ? (homeSize === "2bhk" ? "2 BHK" : "3 BHK") : "3 BHK",
              budget: activePricing.budgetOption,
            })
          }
          className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#1B365D] px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#11233E] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B365D]/30"
        >
          Send This Estimate to Quote
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </button>
      </div>
    </div>
  );
}
