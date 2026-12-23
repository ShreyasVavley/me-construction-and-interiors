"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Moon, Sun } from "lucide-react";

export function HeroShowcase3D() {
  const frameRef = useRef<HTMLDivElement>(null);
  const [warmCove, setWarmCove] = useState(false);

  // Smooth spring-damped pointer tilt (±4deg) & inner image parallax (±10px)
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 180, damping: 24, mass: 0.6 });
  const y = useSpring(rawY, { stiffness: 180, damping: 24, mass: 0.6 });

  const rotateY = useTransform(x, [-0.5, 0.5], [-4, 4]);
  const rotateX = useTransform(y, [-0.5, 0.5], [4, -4]);
  const imgX = useTransform(x, [-0.5, 0.5], [10, -10]);
  const imgY = useTransform(y, [-0.5, 0.5], [10, -10]);
  // Soft daylight glint sweeping gently across the marble/glass frame with cursor
  const sheenX = useTransform(x, [-0.5, 0.5], ["-35%", "35%"]);
  const sheenY = useTransform(y, [-0.5, 0.5], ["-25%", "25%"]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
      className="w-full"
      style={{ perspective: 1200 }}
    >
      <motion.div
        ref={frameRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="group relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#E5D6C4] bg-[#061E49] shadow-[0_28px_64px_-22px_rgba(6,30,73,0.28)] will-change-transform"
      >
        {/* Real Photorealistic Living & Marble TV Suite Photo with Subtle Ken Burns + Parallax */}
        <motion.div
          style={{ x: imgX, y: imgY, scale: 1.06 }}
          className="absolute inset-0 h-full w-full will-change-transform"
        >
          <motion.img
            src="/media/3bhk-sliding-wardrobe-1.jpg"
            alt="ME Construction & Interiors — Marble TV Unit & Warm Cove Living Suite"
            animate={{ scale: [1, 1.035, 1] }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
            className={`h-full w-full object-cover object-center transition-all duration-700 ease-out ${
              warmCove
                ? "brightness-90 contrast-105 saturate-110"
                : "brightness-100 contrast-100 saturate-100"
            }`}
          />
        </motion.div>

        {/* Subtle Sunlight Specular Glint Responding to Pointer Tilt */}
        <motion.div
          aria-hidden="true"
          style={{ x: sheenX, y: sheenY }}
          className="pointer-events-none absolute -inset-1/2 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        >
          <div
            className="h-full w-full"
            style={{
              background: warmCove
                ? "radial-gradient(circle at center, rgba(255,213,153,0.22) 0%, transparent 55%)"
                : "radial-gradient(circle at center, rgba(255,255,255,0.20) 0%, transparent 52%)",
            }}
          />
        </motion.div>

        {/* Warm Cove Evening Crossfade Overlay (No Second Photo Needed) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 bg-amber-900/20 mix-blend-multiply transition-opacity duration-700 ${
            warmCove ? "opacity-100" : "opacity-0"
          }`}
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1A0E06]/55 via-amber-500/10 to-transparent transition-opacity duration-700 ${
            warmCove ? "opacity-100" : "opacity-0"
          }`}
        />
        {/* Subtle permanent bottom scrim so toggle pill pops cleanly */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/15"
        />

        {/* Subtle interactive link overlay to open full 3D Studio */}
        <Link
          href="/3d-studio"
          aria-label="Open full Interactive 3D Studio"
          className="absolute inset-0 z-10"
        />

        {/* Top-left frosted pill ONLY */}
        <div className="pointer-events-none absolute top-4 left-4 z-20">
          <span className="inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#061E49]/10 bg-white/90 px-3.5 text-xs font-medium text-[#061E49] shadow-sm backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-[#91472E]" />
            Featured · Living Suite
          </span>
        </div>

        {/* Bottom-right Daylight / Warm Cove toggle pill ONLY */}
        <div className="absolute right-4 bottom-4 z-20">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setWarmCove((v) => !v);
            }}
            className="inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#061E49] px-3.5 text-xs font-semibold text-white shadow-md transition hover:bg-[#041432] active:scale-[0.97]"
          >
            {warmCove ? (
              <>
                <Sun className="h-3.5 w-3.5 text-[#C5A059]" />
                Daylight
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-[#FFD599]" />
                Warm Cove
              </>
            )}
          </button>
        </div>
      </motion.div>

      {/* Quiet micro-line below the frame */}
      <div className="mt-2.5 flex justify-center lg:justify-end">
        <Link
          href="/3d-studio"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#53647A] transition-colors hover:text-[#061E49]"
        >
          <span>Move cursor to tilt · Click to open full 3D Studio</span>
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </motion.div>
  );
}
