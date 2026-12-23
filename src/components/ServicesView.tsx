"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Box } from "lucide-react";
import { HardwareWarrantyBar } from "@/components/HardwareWarrantyBar";
import { SERVICE_GROUPS } from "@/lib/siteData";

export function ServicesView() {
  return (
    <section className="w-full px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="max-w-2xl">
        <span className="inline-flex h-7 items-center rounded-full bg-[#061E49]/8 px-3 text-[11px] font-bold tracking-wide text-[#91472E] uppercase">
          Services
        </span>
        <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#061E49] sm:text-4xl">
          Everything you need to move in.
        </h1>
        <p className="mt-2.5 text-base leading-relaxed text-[#53647A]">
          One team handles your woodwork, civil changes, and finishing so you aren&apos;t chasing five different contractors.
        </p>
      </div>

      <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-3 lg:gap-8">
        {SERVICE_GROUPS.map((group, gIdx) => (
          <motion.div
            key={group.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.42, delay: gIdx * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-full flex-col rounded-3xl border border-[#E5D6C4] bg-white p-6 sm:p-7"
          >
            <div className="pb-5">
              <h2 className="font-display text-xl font-bold text-[#061E49]">
                {group.category}
              </h2>
              <p className="mt-1 text-sm text-[#53647A]">{group.subtitle}</p>
            </div>

            <div className="grid flex-1 gap-3.5 sm:grid-rows-4">
              {group.items.map((item) => {
                const studioHref =
                  item.studioTab === "kitchen"
                    ? "/3d-studio?tab=kitchen"
                    : item.studioTab === "wardrobe"
                    ? "/3d-studio?tab=wardrobe"
                    : item.studioTab === "dollhouse"
                    ? "/3d-studio?tab=dollhouse"
                    : "/3d-studio";

                return (
                  <div
                    key={item.title}
                    className="group flex h-full flex-col justify-between rounded-2xl border border-[#E5D6C4] bg-[#FEFAF7]/60 p-4.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#061E49]/40 hover:bg-white hover:shadow-sm"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-bold text-[#1B2028]">{item.title}</h3>
                        <span className="shrink-0 rounded-full bg-[#061E49]/8 px-2.5 py-0.5 text-[10px] font-bold text-[#061E49]">
                          {item.tag}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#53647A]">
                        {item.desc}
                      </p>
                    </div>
                    {item.studioTab ? (
                      <Link
                        href={studioHref}
                        className="mt-3 inline-flex w-fit items-center gap-1 text-[11px] font-bold text-[#91472E] hover:text-[#061E49]"
                      >
                        <Box className="h-3 w-3" />
                        Open in 3D Studio
                        <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    ) : (
                      <Link
                        href="/quote"
                        className="mt-3 inline-flex w-fit items-center gap-1 text-[11px] font-bold text-[#061E49] hover:text-[#91472E]"
                      >
                        Ask for quote
                        <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    )}
                  </div>
                );
              })}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-10">
        <HardwareWarrantyBar />
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[#061E49]/12 bg-[#061E49] p-7 text-white">
        <div>
          <h3 className="font-display text-xl font-bold">Need a combined civil + interior quote?</h3>
          <p className="mt-1 text-sm text-white/80">Use our 5-step wizard to get a clear range in under a minute.</p>
        </div>
        <Link
          href="/quote"
          className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-6 text-sm font-bold text-[#061E49] transition hover:bg-[#FEFAF7]"
        >
          Get a Free Quote
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
