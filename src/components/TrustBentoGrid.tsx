"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Hammer,
  HardHat,
  Layers,
  Paintbrush,
  ShieldCheck,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { SITE_CONFIG } from "@/lib/siteData";

const TILE_BASE =
  "group rounded-3xl border border-[#061E49]/10 p-6 md:p-7 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#061E49]/25 hover:shadow-[0_14px_30px_-20px_rgba(27,54,93,0.18)]";

export function TrustBentoGrid() {
  return (
    <div className="grid grid-cols-1 gap-4 auto-rows-[minmax(160px,auto)] md:grid-cols-4">
      {/* Tile 1: Direct On-Site Supervision by Nagaraj */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className={`${TILE_BASE} flex flex-col justify-between bg-[#061E49]/[0.04] md:col-span-2 md:row-span-2`}
      >
        <div>
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-[#061E49]/12 bg-white text-[#061E49]">
              <ShieldCheck className="h-5 w-5 text-[#91472E]" />
            </span>
            <span className="rounded-full border border-[#061E49]/10 bg-white px-3 py-1 text-[11px] font-semibold text-[#061E49]">
              #Interiorsbynagaraj
            </span>
          </div>

          <h3 className="mt-6 font-display text-2xl font-extrabold tracking-tight text-[#061E49] md:text-[28px] md:leading-tight">
            Direct On-Site Supervision by {SITE_CONFIG.founder}
          </h3>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-[#53647A] md:text-base">
            Daily site checks from first wall marking to final hinge alignment—no middlemen, no subcontracted handoffs, and one accountable team from start to handover.
          </p>
        </div>

        <div className="mt-8 flex items-center gap-3.5 rounded-2xl border border-[#061E49]/10 bg-white p-4">
          <BrandLogo variant="badge" height={46} />
          <div>
            <p className="font-display text-sm font-bold text-[#061E49]">
              {SITE_CONFIG.brandName}
            </p>
            <p className="text-xs text-[#53647A]">
              South Bengaluru · Pin 560016
            </p>
          </div>
        </div>
      </motion.div>

      {/* Tile 2: Turnkey Civil + Modular Interiors */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.4, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
        className={`${TILE_BASE} flex flex-col justify-between bg-[#F4EFE6] md:col-span-2`}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold tracking-wider text-[#91472E] uppercase">
              One Roof
            </span>
            <h3 className="mt-1.5 font-display text-xl font-bold text-[#061E49]">
              Turnkey Civil + Modular Interiors
            </h3>
          </div>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-[#061E49]/10 bg-white text-[#061E49]">
            <HardHat className="h-5 w-5" />
          </span>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-[#53647A]">
          Masonry, electrical, plumbing, core cutting, false ceilings, and workshop-finished woodwork handled by one coordinated team.
        </p>
      </motion.div>

      {/* Tile 3: BWP / BWR Marine-Grade Plywood */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.4, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className={`${TILE_BASE} flex flex-col justify-between bg-white`}
      >
        <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[#061E49]/10 bg-[#FEFAF7] text-[#061E49]">
          <Layers className="h-5 w-5" />
        </span>
        <div className="mt-5">
          <h3 className="font-display text-base font-bold leading-snug text-[#061E49]">
            BWP / BWR Marine-Grade Plywood
          </h3>
          <p className="mt-1 text-xs text-[#53647A]">Wet-zone durability built for kitchens &amp; daily use.</p>
        </div>
      </motion.div>

      {/* Tile 4: Soft-Close Hinges & Tandem Channels */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.4, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
        className={`${TILE_BASE} flex flex-col justify-between bg-white`}
      >
        <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[#061E49]/10 bg-[#FEFAF7] text-[#061E49]">
          <Hammer className="h-5 w-5" />
        </span>
        <div className="mt-5">
          <h3 className="font-display text-base font-bold leading-snug text-[#061E49]">
            Soft-Close Hinges &amp; Tandem Channels
          </h3>
          <p className="mt-1 text-xs text-[#53647A]">Smooth, silent hardware tested for years of daily use.</p>
        </div>
      </motion.div>

      {/* Tile 5: PU Matte & Moisture-Resistant Laminates */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.4, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
        className={`${TILE_BASE} flex flex-col justify-between bg-white md:col-span-2`}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-[#061E49]/10 bg-[#FEFAF7] text-[#061E49]">
              <Paintbrush className="h-5 w-5" />
            </span>
            <h3 className="font-display text-lg font-bold text-[#061E49]">
              PU Matte &amp; Moisture-Resistant Laminates
            </h3>
          </div>
          {/* 3 subtle material swatch dots */}
          <div className="flex shrink-0 items-center gap-1.5 pt-1" aria-label="Material finish swatches">
            <span title="Matte White PU" className="h-4 w-4 rounded-full border border-black/15 bg-[#F4F1EC]" />
            <span title="Warm Oak" className="h-4 w-4 rounded-full border border-black/15 bg-[#B58B61]" />
            <span title="Signature Navy" className="h-4 w-4 rounded-full border border-black/15 bg-[#061E49]" />
          </div>
        </div>
        <p className="mt-3 text-sm text-[#53647A]">
          Scratch-resistant workshop finishes that wipe clean effortlessly and hold their colour over time.
        </p>
      </motion.div>

      {/* Tile 6: Up to 10-Year Structural Warranty */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.4, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
        className={`${TILE_BASE} flex flex-col justify-between bg-[#F4EFE6] md:col-span-2`}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold tracking-wider text-[#8C6239] uppercase">
              Peace of Mind
            </span>
            <h3 className="mt-1 font-display text-lg font-bold text-[#061E49]">
              {SITE_CONFIG.warrantyLabel}
            </h3>
          </div>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-[#061E49]/10 bg-white text-[#061E49]">
            <Award className="h-5 w-5 text-[#C5A059]" />
          </span>
        </div>

        <div className="mt-4 flex items-center justify-between gap-4 border-t border-[#061E49]/10 pt-3.5">
          <span className="text-xs font-medium text-[#53647A]">
            Clear material specs written into every quote.
          </span>
          <Link
            href="/quote"
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-bold text-[#061E49] transition-colors hover:text-[#91472E]"
          >
            Get a Free Quote
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
