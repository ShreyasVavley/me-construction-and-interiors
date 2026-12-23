"use client";

import { motion } from "framer-motion";

/** Hairline architectural divider that draws outward symmetrically from center */
export function ArchitecturalDivider({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`flex w-full items-center justify-center gap-3 ${className}`}
    >
      <motion.span
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "right" }}
        className="h-[1px] flex-1 bg-[#061E49]/12"
      />
      <motion.span
        initial={{ scale: 0, rotate: 45, opacity: 0 }}
        whileInView={{ scale: 1, rotate: 45, opacity: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.35, delay: 0.12, ease: "easeOut" }}
        className="h-2 w-2 shrink-0 border border-[#91472E]/60 bg-[#FEFAF7]"
      />
      <motion.span
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "left" }}
        className="h-[1px] flex-1 bg-[#061E49]/12"
      />
    </div>
  );
}

/** Subtle blueprint corner registration brackets around an interior showcase */
export function DraftingCorners() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute -inset-2 z-10 hidden sm:block">
      <motion.span
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="absolute top-0 left-0 h-5 w-5 border-t-2 border-l-2 border-[#061E49]/35 rounded-tl-md"
      />
      <motion.span
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
        className="absolute top-0 right-0 h-5 w-5 border-t-2 border-r-2 border-[#061E49]/35 rounded-tr-md"
      />
      <motion.span
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
        className="absolute bottom-0 left-0 h-5 w-5 border-b-2 border-l-2 border-[#061E49]/35 rounded-bl-md"
      />
      <motion.span
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
        className="absolute bottom-0 right-0 h-5 w-5 border-b-2 border-r-2 border-[#91472E]/55 rounded-br-md"
      />
    </div>
  );
}

/** Hand-drawn architectural pencil underline beneath a hero phrase */
export function DraftingUnderline({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 14"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none block h-3 w-full max-w-[320px] ${className}`}
      preserveAspectRatio="none"
    >
      <motion.path
        d="M3 9.5C78 4 198 3.2 317 7.5"
        stroke="#91472E"
        strokeWidth="3"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.85 }}
        transition={{ duration: 0.85, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M12 12.2C102 8.2 214 7.8 304 10.6"
        stroke="#C5A059"
        strokeWidth="1.2"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.75 }}
        transition={{ duration: 0.7, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}
