"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function BeforeAfterSlider({
  image,
  alt,
  initialPercent = 52,
}: {
  image: string;
  alt: string;
  initialPercent?: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [percent, setPercent] = useState(initialPercent);
  const [dragging, setDragging] = useState(false);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPercent(Math.max(8, Math.min(92, next)));
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={(e) => {
        setDragging(true);
        (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
        updateFromClientX(e.clientX);
      }}
      onPointerMove={(e) => {
        if (!dragging) return;
        updateFromClientX(e.clientX);
      }}
      onPointerUp={() => setDragging(false)}
      onPointerCancel={() => setDragging(false)}
      className="relative h-64 w-full touch-none select-none overflow-hidden bg-[#1B365D] cursor-ew-resize"
      aria-label={`Before and after comparison for ${alt}`}
    >
      {/* After (Finished interior full color) */}
      <img
        src={image}
        alt={`${alt} — Finished`}
        draggable={false}
        className="h-full w-full object-cover"
      />

      {/* Before (Bare-shell civil tone simulation clipped by slider %) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}
      >
        <img
          src={image}
          alt={`${alt} — Before finishing`}
          draggable={false}
          className="h-full w-full object-cover brightness-[0.82] contrast-[0.9] grayscale-[100%] sepia-[12%]"
        />
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.45) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
      </div>

      {/* Subtle scrim for bottom text contrast */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25" />

      {/* Corner Labels */}
      <span className="pointer-events-none absolute top-3.5 left-3.5 rounded-full bg-black/60 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-white uppercase backdrop-blur-sm">
        Before
      </span>
      <span className="pointer-events-none absolute top-3.5 right-3.5 rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-[#1B365D] uppercase shadow-xs">
        After
      </span>

      {/* Divider line & handle */}
      <div
        className="pointer-events-none absolute top-0 bottom-0 z-10 w-[2px] bg-white shadow-[0_0_8px_rgba(0,0,0,0.4)]"
        style={{ left: `${percent}%` }}
      >
        <div className="absolute top-1/2 left-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#1B365D] bg-white text-[#1B365D] shadow-md">
          <ChevronLeft className="h-3.5 w-3.5 -mr-0.5" />
          <ChevronRight className="h-3.5 w-3.5 -ml-0.5" />
        </div>
      </div>
    </div>
  );
}
