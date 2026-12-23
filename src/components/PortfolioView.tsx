"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, ExternalLink, Play } from "lucide-react";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { PROJECTS, SITE_CONFIG } from "@/lib/siteData";

export function PortfolioView() {
  const [projectFilter, setProjectFilter] = useState("All");

  const filteredProjects =
    projectFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.config === projectFilter);

  return (
    <section className="w-full px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <span className="inline-flex h-7 items-center rounded-full bg-[#061E49]/8 px-3 text-[11px] font-bold tracking-wide text-[#91472E] uppercase">
            Portfolio
          </span>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#061E49] sm:text-4xl">
            Recent Bengaluru projects.
          </h1>
          <p className="mt-2 text-base leading-relaxed text-[#53647A]">
            Real site work shared on{" "}
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#061E49] underline decoration-[#061E49]/40 underline-offset-2 hover:text-[#91472E]"
            >
              {SITE_CONFIG.instagramHandle}
            </a>
            . Drag the divider on featured homes to compare before &amp; after finishing.
          </p>
        </div>

        <div className="no-scrollbar inline-flex w-fit max-w-full flex-nowrap overflow-x-auto rounded-full border border-[#061E49]/10 bg-[#F1ECE3] p-1">
          {["All", "2 BHK", "3 BHK", "4 BHK"].map((f) => {
            const active = projectFilter === f;
            return (
              <button
                key={f}
                type="button"
                onClick={() => setProjectFilter(f)}
                className={`relative inline-flex h-9 shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 text-sm font-medium transition-all ${
                  active ? "text-white" : "text-[#061E49]/75 hover:text-[#061E49]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="portfolioPageFilterPill"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-[#061E49] shadow-sm"
                  />
                )}
                <span className="relative z-10">{f}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.28, delay: (idx % 3) * 0.04, ease: [0.22, 1, 0.36, 1] }}
              className="h-full"
            >
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#E5D6C4] bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#061E49]/45 hover:shadow-[0_18px_40px_-20px_rgba(27,54,93,0.22)]">
                {project.id === "brigade-3bhk-living" || project.id === "sattva-navy-kitchen" ? (
                  <div className="relative">
                    <BeforeAfterSlider
                      image={project.image}
                      alt={`${project.title} — ${project.society}`}
                    />
                    <div className="pointer-events-none absolute right-0 bottom-0 left-0 flex items-end justify-between p-4 pr-16">
                      <div>
                        <p className="text-[11px] font-semibold tracking-wider text-white/85 uppercase">
                          {project.location}
                        </p>
                        <p className="font-display text-lg font-extrabold text-white">
                          {project.society}
                        </p>
                      </div>
                    </div>
                    <a
                      href={
                        project.postCode
                          ? `https://www.instagram.com/p/${project.postCode}/`
                          : SITE_CONFIG.instagramUrl
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.title} on Instagram`}
                      className="absolute right-4 bottom-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-white/95 text-[#061E49] shadow-sm transition-all hover:border-[#061E49] hover:bg-[#061E49] hover:text-white"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                ) : (
                  <div className="relative h-64 overflow-hidden bg-[#061E49]">
                    <img
                      src={project.image}
                      alt={`${project.title} — ${project.society}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/10" />
                    <a
                      href={
                        project.postCode
                          ? `https://www.instagram.com/p/${project.postCode}/`
                          : SITE_CONFIG.instagramUrl
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.title} on Instagram`}
                      className="absolute right-4 bottom-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-white/95 text-[#061E49] shadow-sm transition-all group-hover:border-[#061E49] group-hover:bg-[#061E49] group-hover:text-white"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                    <div className="absolute inset-0 flex flex-col justify-between p-5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-[#061E49] shadow-xs">
                          {project.config} · {project.room}
                        </span>
                        {project.isReel && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-black/55 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-sm">
                            <Play className="h-3 w-3 fill-white" />
                            Reel
                          </span>
                        )}
                      </div>
                      <div className="pr-12">
                        <p className="text-[11px] font-semibold tracking-wider text-white/80 uppercase">
                          {project.location}
                        </p>
                        <p className="font-display text-lg font-extrabold text-white">
                          {project.society}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h2 className="font-display text-lg font-bold text-[#1B2028]">
                      {project.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#53647A]">
                      {project.summary}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-[#E5D6C4] pt-4 text-xs">
                    <span className="font-medium text-[#53647A]">{project.date}</span>
                    <a
                      href={
                        project.postCode
                          ? `https://www.instagram.com/p/${project.postCode}/`
                          : SITE_CONFIG.instagramUrl
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-bold text-[#061E49] hover:text-[#91472E]"
                    >
                      View on Instagram
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="mt-12 flex justify-center">
        <Link
          href="/quote"
          className="group inline-flex h-11 items-center gap-2 rounded-full bg-[#061E49] px-7 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#041432]"
        >
          Request a Quote for a Similar Home
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  );
}
