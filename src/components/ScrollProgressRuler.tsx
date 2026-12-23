"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/** Ultra-slim architectural drafting ruler tracing scroll progress at top edge */
export function ScrollProgressRuler() {
  const { scrollYProgress } = useScroll();
  const smoothScale = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 right-0 left-0 z-[60] h-[2.5px] bg-[#E5D6C4]/40"
    >
      <motion.div
        style={{ scaleX: smoothScale, transformOrigin: "left" }}
        className="h-full w-full bg-gradient-to-r from-[#061E49] via-[#061E49] to-[#91472E]"
      />
    </div>
  );
}
