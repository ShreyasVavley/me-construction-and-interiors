"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

type ExploreCard = {
  id: string;
  title: string;
  tagline: string;
  price: string;
  image: string;
  swatches: { name: string; color: string }[];
  studioTab: "kitchen" | "wardrobe" | "dollhouse" | "living";
};

const STYLE_CARDS: ExploreCard[] = [
  {
    id: "modern",
    title: "Modern",
    tagline: "Crisp lines. Calm.",
    price: "From ₹8.5L",
    image: "/media/3bhk-sliding-wardrobe-1.jpg",
    swatches: [
      { name: "White PU", color: "#FAF9F7" },
      { name: "Warm Oak", color: "#B58B61" },
      { name: "Brass Inlay", color: "#C5A059" },
    ],
    studioTab: "dollhouse",
  },
  {
    id: "minimal",
    title: "Minimal",
    tagline: "Quiet, clutter-free living.",
    price: "From ₹7.8L",
    image: "/media/3bhk-endtoend-kitchen-1.jpg",
    swatches: [
      { name: "Matte Grey", color: "#8A929D" },
      { name: "Off-White", color: "#F5F2EC" },
      { name: "Matte Black", color: "#1E2228" },
    ],
    studioTab: "kitchen",
  },
  {
    id: "warm-classic",
    title: "Warm Classic",
    tagline: "Timeless wood warmth.",
    price: "From ₹9.2L",
    image: "/media/study-crockery-kitchen-1.jpg",
    swatches: [
      { name: "Walnut Veneer", color: "#5C4033" },
      { name: "Cream PU", color: "#F2ECE1" },
      { name: "Smoked Glass", color: "#39414A" },
    ],
    studioTab: "wardrobe",
  },
  {
    id: "contemporary",
    title: "Contemporary",
    tagline: "Bold, balanced contrasts.",
    price: "From ₹8.9L",
    image: "/media/2bhk-navy-kitchen-1.jpg",
    swatches: [
      { name: "Deep Navy", color: "#1B365D" },
      { name: "Teal Frost", color: "#2E6F7E" },
      { name: "Pure White", color: "#FFFFFF" },
    ],
    studioTab: "kitchen",
  },
  {
    id: "japandi",
    title: "Japandi",
    tagline: "Natural oak simplicity.",
    price: "From ₹9.5L",
    image: "/media/classic-living-interior.jpg",
    swatches: [
      { name: "Fluted Oak", color: "#C29B72" },
      { name: "Soft Stone", color: "#DDD7CE" },
      { name: "Charcoal Trim", color: "#2A2E35" },
    ],
    studioTab: "dollhouse",
  },
  {
    id: "eclectic",
    title: "Eclectic",
    tagline: "Expressive personal charm.",
    price: "From ₹8.2L",
    image: "/media/brigade7-spacesaver-1.jpg",
    swatches: [
      { name: "Blush Gloss", color: "#E6B8BE" },
      { name: "Honey Oak", color: "#B98552" },
      { name: "Warm Brass", color: "#C5A059" },
    ],
    studioTab: "wardrobe",
  },
];

const ROOM_CARDS: ExploreCard[] = [
  {
    id: "modular-kitchen",
    title: "Modular Kitchen",
    tagline: "Smart, wipe-clean layouts.",
    price: "From ₹2.8L",
    image: "/media/2bhk-navy-kitchen-1.jpg",
    swatches: [
      { name: "Navy Acrylic", color: "#1B365D" },
      { name: "Quartz Top", color: "#ECEBE7" },
      { name: "LED Brass", color: "#C5A059" },
    ],
    studioTab: "kitchen",
  },
  {
    id: "wardrobe-study",
    title: "Wardrobe & Study",
    tagline: "Floor-to-ceiling clever storage.",
    price: "From ₹1.9L",
    image: "/media/study-crockery-kitchen-1.jpg",
    swatches: [
      { name: "Warm Oak", color: "#B58B61" },
      { name: "White Loft", color: "#FAF9F7" },
      { name: "Tinted Glass", color: "#39414A" },
    ],
    studioTab: "wardrobe",
  },
  {
    id: "living-tv-unit",
    title: "Living & TV Unit",
    tagline: "Warm lighting centerpiece.",
    price: "From ₹1.6L",
    image: "/media/3bhk-sliding-wardrobe-1.jpg",
    swatches: [
      { name: "Marble Panel", color: "#ECEAE4" },
      { name: "Brass Inlay", color: "#C5A059" },
      { name: "Fluted Walnut", color: "#5C4033" },
    ],
    studioTab: "living",
  },
  {
    id: "full-home",
    title: "Full Home",
    tagline: "2, 3 & 4 BHK.",
    price: "From ₹8.0L",
    image: "/media/modular-kitchen-classic.jpg",
    swatches: [
      { name: "BWP Plywood", color: "#C9A678" },
      { name: "Merino Matte", color: "#2E6F7E" },
      { name: "PU Satin", color: "#F5F2EC" },
    ],
    studioTab: "dollhouse",
  },
];

export function ExploreSection({
  onSelectTarget,
}: {
  onSelectTarget: (tab: "kitchen" | "wardrobe" | "dollhouse" | "living") => void;
}) {
  const [mode, setMode] = useState<"style" | "room">("style");
  const cards = mode === "style" ? STYLE_CARDS : ROOM_CARDS;

  return (
    <section
      id="explore"
      className="w-full border-b border-[#E7E1D8] bg-[#FAF7F2] px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
    >
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <span className="text-xs font-bold tracking-wider text-[#D63B2F] uppercase">
            Explore
          </span>
          <h2 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-[#1B365D] sm:text-4xl">
            Every space. Every style.
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#475569] sm:text-base">
            Pick a look or room to jump straight into our live 3D Studio with matching finishes.
          </p>
        </div>

        {/* Standardized w-fit pill track with layoutId sliding indicator */}
        <div className="no-scrollbar inline-flex w-fit max-w-full overflow-x-auto rounded-full border border-[#1B365D]/10 bg-[#F1ECE3] p-1">
          {(
            [
              ["style", "By style"],
              ["room", "By room"],
            ] as const
          ).map(([id, label]) => {
            const active = mode === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setMode(id)}
                className={`relative inline-flex h-9 shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B365D]/30 ${
                  active ? "text-white" : "text-[#1B365D]/75 hover:text-[#1B365D]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="exploreTogglePill"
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

      {/* Desktop 3-col grid / Mobile swipeable horizontal row */}
      <AnimatePresence mode="wait">
        <motion.div
          key={mode}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:pb-0"
        >
          {cards.map((card, idx) => (
            <motion.button
              key={card.id}
              type="button"
              onClick={() => onSelectTarget(card.studioTab)}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
              className="group relative aspect-[3/4] w-[76vw] max-w-[300px] shrink-0 snap-start overflow-hidden rounded-2xl border border-[#E7E1D8] bg-[#1B365D] text-left shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#1B365D]/40 hover:shadow-[0_18px_36px_-18px_rgba(27,54,93,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B365D]/35 md:w-auto md:max-w-none"
            >
              <img
                src={card.image}
                alt={`${card.title} interior design by ME Construction & Interiors`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />

              {/* Smooth bottom-only gradient scrim for crisp readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

              {/* Top price badge revealed cleanly on hover (always subtle on touch) */}
              <div className="absolute top-4 right-4 rounded-full border border-white/25 bg-black/45 px-3 py-1 text-[11px] font-bold text-white opacity-90 backdrop-blur-sm transition-all duration-300 md:translate-y-1 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
                {card.price}
              </div>

              {/* Bottom content overlay */}
              <div className="absolute right-0 bottom-0 left-0 p-5 sm:p-6">
                {/* 3 material finish dots revealed on hover */}
                <div className="mb-2.5 flex items-center gap-1.5 transition-all duration-300 md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
                  {card.swatches.map((s) => (
                    <span
                      key={s.name}
                      title={s.name}
                      className="h-3.5 w-3.5 rounded-full border border-white/70 shadow-sm"
                      style={{ backgroundColor: s.color }}
                    />
                  ))}
                  <span className="ml-1 text-[10px] font-medium text-white/80">
                    {card.swatches.map((s) => s.name).join(" · ")}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-extrabold tracking-tight text-white">
                  {card.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-white/85">
                  {card.tagline}
                </p>

                <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#F5D692] transition-transform duration-200 group-hover:translate-x-1">
                  Explore
                  <ChevronRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </motion.button>
          ))}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
