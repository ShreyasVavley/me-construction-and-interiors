"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { PROCESS_STEPS } from "@/lib/siteData";

export function ProcessTimeline() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 92%", "end 68%"],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 0.85], [0, 1]);
  const lineScaleX = useTransform(scrollYProgress, [0, 0.85], [0, 1]);

  return (
    <div ref={sectionRef} className="relative mt-12">
      {/* Desktop horizontal progress track (lg+) */}
      <div className="relative hidden lg:block">
        <div className="relative mx-8 mb-8 h-[2px] rounded-full bg-[#E0D9CE]">
          <motion.div
            style={{ scaleX: lineScaleX, transformOrigin: "left" }}
            className="absolute inset-0 rounded-full bg-[#123061]"
          />
        </div>

        <div className="grid grid-cols-5 gap-5">
          {PROCESS_STEPS.map((s, idx) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: "easeOut" }}
              className="group relative flex h-full flex-col rounded-2xl border border-[#E7E2DA] bg-white p-6 transition-all duration-300 hover:border-[#123061]/45 hover:shadow-[0_14px_34px_-16px_rgba(18,48,97,0.16)]"
            >
              {/* Node connector dot */}
              <div className="absolute -top-[41px] left-6 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#123061] bg-[#FAF8F5] transition-colors group-hover:bg-[#123061]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D63B2F] transition-colors group-hover:bg-white" />
              </div>

              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-2xl font-extrabold text-[#123061]">
                  {s.step}
                </span>
                <span className="rounded-full border border-[#E7E2DA] bg-[#FAF8F5] px-2.5 py-0.5 text-[10px] font-bold tracking-wide text-[#475569] uppercase">
                  {s.badge}
                </span>
              </div>

              <h3 className="mt-4 font-display text-base font-bold text-[#1B2028]">
                {s.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#475569]">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Mobile / Tablet vertical scroll-linked timeline (<lg) */}
      <div className="relative pl-9 lg:hidden">
        <div className="absolute top-2 bottom-2 left-[11px] w-[2px] rounded-full bg-[#E0D9CE]">
          <motion.div
            style={{ scaleY: lineScaleY, transformOrigin: "top" }}
            className="h-full w-full rounded-full bg-[#123061]"
          />
        </div>

        <div className="space-y-4">
          {PROCESS_STEPS.map((s, idx) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.04, ease: "easeOut" }}
              className="relative rounded-2xl border border-[#E7E2DA] bg-white p-5 transition-all duration-300 hover:border-[#123061]/45 hover:shadow-[0_12px_28px_-14px_rgba(18,48,97,0.14)]"
            >
              {/* Timeline node */}
              <div className="absolute top-6 -left-[34px] flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#123061] bg-[#FAF8F5]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D63B2F]" />
              </div>

              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-xl font-extrabold text-[#123061]">
                  {s.step}
                </span>
                <span className="rounded-full border border-[#E7E2DA] bg-[#FAF8F5] px-2.5 py-0.5 text-[10px] font-bold tracking-wide text-[#475569] uppercase">
                  {s.badge}
                </span>
              </div>
              <h3 className="mt-2.5 font-display text-base font-bold text-[#1B2028]">
                {s.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
