"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";

const MATERIALS = [
  {
    id: "bwp-ply",
    name: "BWP Plywood",
    spec: "IS:710 Boiling Water Proof",
    swatch: "linear-gradient(135deg, #D8BA8E 0%, #B99262 100%)",
    why: "Zero swelling around wet kitchen sinks and bathrooms—built to survive humid Bengaluru monsoons for 15+ years.",
  },
  {
    id: "hettich",
    name: "Hettich Soft-Close",
    spec: "German-Engineered Hinges & Channels",
    swatch: "linear-gradient(135deg, #C7CDD6 0%, #7C8798 100%)",
    why: "Tested for 80,000+ open-close cycles so drawers glide silently and wardrobe doors never slam or sag.",
  },
  {
    id: "pu-matte",
    name: "PU Matte Finish",
    spec: "Multi-Coat Workshop Spray Finish",
    swatch: "linear-gradient(135deg, #F5F2EC 0%, #DCD6CB 100%)",
    why: "Seamless, fingerprint-resistant satin coating with zero visible edge-banding lines on shutters and curved units.",
  },
  {
    id: "merino",
    name: "Merino Laminates",
    spec: "1.0 mm High-Pressure Decorative",
    swatch: "linear-gradient(135deg, #2E6F7E 0%, #1B365D 100%)",
    why: "Scratch, stain, and heat-resistant surfaces ideal for busy Indian kitchens and everyday family use.",
  },
  {
    id: "fluted-oak",
    name: "Fluted Oak",
    spec: "Architectural Solid / Veneer Slats",
    swatch: "repeating-linear-gradient(90deg, #9C6E46 0px, #9C6E46 6px, #704B2C 6px, #704B2C 10px)",
    why: "Adds warm texture and vertical height to TV panels, entry foyers, and bedside walls without visual clutter.",
  },
];

export function MaterialSwatchBar() {
  const [selected, setSelected] = useState(MATERIALS[0]);

  return (
    <div className="mt-8 rounded-3xl border border-[#E7E1D8] bg-white p-5 shadow-[0_10px_28px_-20px_rgba(27,54,93,0.18)] sm:p-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4.5 w-4.5 shrink-0 text-[#1B365D]" />
          <span className="text-xs font-bold tracking-wider text-[#1B365D] uppercase">
            Signature Materials &amp; Hardware
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {MATERIALS.map((mat) => {
            const active = mat.id === selected.id;
            return (
              <button
                key={mat.id}
                type="button"
                onClick={() => setSelected(mat)}
                className={`relative inline-flex h-9 items-center gap-2 whitespace-nowrap rounded-full border px-4 text-sm font-medium transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B365D]/30 ${
                  active
                    ? "border-[#1B365D] bg-[#1B365D] text-white shadow-sm"
                    : "border-[#1B365D]/12 bg-[#F1ECE3]/70 text-[#1B365D]/80 hover:border-[#1B365D]/35 hover:text-[#1B365D]"
                }`}
              >
                <span
                  className="h-3.5 w-3.5 shrink-0 rounded-full border border-black/15"
                  style={{ background: mat.swatch }}
                />
                <span className="whitespace-nowrap">{mat.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-4 border-t border-[#EFEAE2] pt-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={selected.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-center gap-3">
              <span
                className="h-8 w-8 shrink-0 rounded-xl border border-black/10 shadow-xs"
                style={{ background: selected.swatch }}
              />
              <div>
                <p className="text-sm font-bold text-[#1B365D]">
                  {selected.name}{" "}
                  <span className="font-medium text-[#64748B]">· {selected.spec}</span>
                </p>
                <p className="text-xs leading-relaxed text-[#475569] sm:text-sm">
                  {selected.why}
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
