"use client";

import { Award, Hammer, Layers, Paintbrush } from "lucide-react";
import { SITE_CONFIG } from "@/lib/siteData";

const SPECS = [
  {
    icon: Layers,
    label: "Core Material",
    value: "BWP / BWR Marine-Grade Plywood",
  },
  {
    icon: Hammer,
    label: "Hardware",
    value: "Soft-Close Hinges & Tandem Channels",
  },
  {
    icon: Paintbrush,
    label: "Finishes",
    value: "PU Matte & Moisture-Resistant Laminates",
  },
  {
    icon: Award,
    label: "Warranty",
    value: SITE_CONFIG.warrantyLabel,
  },
];

export function HardwareWarrantyBar() {
  return (
    <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
      {SPECS.map((spec) => {
        const Icon = spec.icon;
        return (
          <div
            key={spec.label}
            className="flex flex-col gap-2 rounded-2xl border border-[#061E49]/10 bg-white p-4 transition-colors hover:border-[#061E49]/25 sm:flex-row sm:items-center sm:gap-3.5 sm:p-5"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FEFAF7] text-[#061E49] border border-[#061E49]/10">
              <Icon className="h-4.5 w-4.5" />
            </div>
            <div>
              <p className="text-[10px] font-bold tracking-wider text-[#91472E] uppercase">
                {spec.label}
              </p>
              <p className="mt-0.5 text-xs font-bold leading-snug text-[#061E49] sm:text-sm">
                {spec.value}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
