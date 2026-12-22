"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, Box, ExternalLink, MapPin } from "lucide-react";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { ExploreSection } from "@/components/ExploreSection";
import { TrustBentoGrid } from "@/components/TrustBentoGrid";
import { PROJECTS, SITE_CONFIG } from "@/lib/siteData";

const HeroLivingRoom3D = dynamic(
  () => import("@/components/three/HeroLivingRoom3D"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center rounded-3xl border border-[#E7E1D8] bg-[#EFECE6]">
        <div className="text-center">
          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-[#1B365D] border-t-transparent" />
          <p className="mt-3 text-xs font-semibold text-[#1B365D]">Loading 3D Living Suite…</p>
        </div>
      </div>
    ),
  }
);

export function HomeView() {
  const router = useRouter();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const hero3DY = useTransform(scrollYProgress, [0, 1], [0, 32]);
  const featuredProjects = PROJECTS.slice(0, 3);

  const handleExploreSelect = (tab: "kitchen" | "wardrobe" | "dollhouse" | "living") => {
    if (tab === "living") {
      router.push("/3d-studio?tab=dollhouse");
      return;
    }
    router.push(`/3d-studio?tab=${tab}`);
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section ref={heroRef} className="arch-grid relative w-full border-b border-[#E7E1D8]">
        <div className="grid w-full grid-cols-1 items-center gap-8 px-4 py-8 sm:px-6 md:py-10 lg:grid-cols-12 lg:px-8 lg:py-10">
          <div className="min-w-0 max-w-full lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="inline-flex h-7 w-fit items-center gap-1.5 whitespace-nowrap rounded-full border border-[#D8D1C6] bg-white px-3 text-[11px] font-medium tracking-wide text-[#1B365D] shadow-xs"
            >
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#D63B2F]" />
              <span>South Bengaluru · Turnkey Civil &amp; Interiors</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 font-display text-4xl font-extrabold tracking-tight text-[#1B365D] sm:text-5xl xl:text-[56px] xl:leading-[1.06]"
            >
              Your home, built properly{" "}
              <span className="text-[#D63B2F]">from start to finish.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 max-w-2xl text-base leading-relaxed text-[#334155] sm:text-lg"
            >
              Modular kitchens, wardrobes, false ceilings, and civil work for 2, 3, and 4
              BHK homes across Bengaluru. Supervised directly by{" "}
              <strong className="font-bold text-[#1B365D]">{SITE_CONFIG.founder}</strong>{" "}
              and our local site team—no middlemen, no surprises.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 flex flex-wrap items-center gap-3.5"
            >
              <Link
                href="/quote"
                className="group inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-full bg-[#1B365D] px-6 text-sm font-semibold text-white shadow-[0_10px_24px_-10px_rgba(27,54,93,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#11233E] active:scale-[0.98]"
              >
                Get a Free Quote
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>

              <Link
                href="/portfolio"
                className="group relative inline-flex h-11 items-center gap-2 overflow-hidden whitespace-nowrap rounded-full border border-[#1B365D]/30 bg-white px-6 text-sm font-semibold text-[#1B365D] transition-all duration-300 hover:border-[#1B365D] active:scale-[0.98]"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 origin-left scale-x-0 bg-[#1B365D] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                />
                <Box className="relative z-10 h-4 w-4 text-[#D63B2F] transition-colors duration-300 group-hover:text-white" />
                <span className="relative z-10 transition-colors duration-300 group-hover:text-white">
                  Explore Our Work
                </span>
              </Link>
            </motion.div>

            {/* 4-Stat Trust Bar */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.24, ease: "easeOut" }}
              className="mt-8 grid grid-cols-2 gap-y-4 border-t border-[#DED7CC] pt-5 sm:grid-cols-4 sm:gap-y-0 sm:divide-x sm:divide-[#DED7CC]"
            >
              <div className="pr-3">
                <p className="font-display text-xl font-extrabold text-[#1B365D] sm:text-2xl">
                  Turnkey
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-[#475569]">
                  Civil + Interiors
                </p>
              </div>
              <div className="sm:px-3.5">
                <p className="font-display text-xl font-extrabold text-[#1B365D] sm:text-2xl">
                  2 / 3 / 4
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-[#475569]">
                  BHK Home Interiors
                </p>
              </div>
              <div className="pr-3 sm:px-3.5">
                <p className="font-display text-xl font-extrabold text-[#D63B2F] sm:text-2xl">
                  Direct
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-[#475569]">
                  Supervision by Nagaraj
                </p>
              </div>
              <div className="sm:pl-3.5">
                <p className="font-display text-xl font-extrabold text-[#1B365D] sm:text-2xl">
                  10 Yrs
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-[#475569]">
                  Structural Warranty
                </p>
              </div>
            </motion.div>
          </div>

          <motion.div
            style={{ y: hero3DY }}
            className="h-[340px] w-full min-w-0 max-w-full overflow-hidden will-change-transform sm:h-[440px] lg:col-span-7 lg:h-[490px] xl:h-[520px]"
          >
            <HeroLivingRoom3D />
          </motion.div>
        </div>

        <div className="flex justify-center pt-1 pb-4">
          <a
            href="#explore"
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-[#475569] transition-colors hover:text-[#1B365D]"
          >
            <span>Scroll to explore</span>
            <motion.span
              aria-hidden="true"
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="inline-block"
            >
              ↓
            </motion.span>
          </a>
        </div>
      </section>

      {/* Explore — Every space. Every style. (routes to /3d-studio?tab=...) */}
      <ExploreSection onSelectTarget={handleExploreSelect} />

      {/* Featured Projects Bento Grid + Trust & Materials Bento Grid */}
      <section className="w-full bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold tracking-wider text-[#D63B2F] uppercase">
              Featured Projects
            </span>
            <h2 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-[#1B365D] sm:text-4xl">
              Recent Bengaluru homes.
            </h2>
          </div>
          <Link
            href="/portfolio"
            className="group inline-flex h-10 w-fit items-center gap-2 whitespace-nowrap rounded-full border border-[#1B365D]/25 bg-[#FAF7F2] px-5 text-sm font-semibold text-[#1B365D] transition hover:border-[#1B365D] hover:bg-[#1B365D] hover:text-white"
          >
            View All Projects
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Asymmetric 12-Col Bento Grid: Large Brigade Left (7) + Stacked Right (5) */}
        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Large Left Feature: Brigade Seven Gardens Before/After */}
          {featuredProjects[0] && (
            <motion.article
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#1B365D]/10 bg-[#FAF7F2]/50 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1B365D]/25 hover:shadow-[0_18px_40px_-20px_rgba(27,54,93,0.2)] lg:col-span-7"
            >
              <div className="relative flex-1">
                <div className="[&>div]:h-72 sm:[&>div]:h-80 lg:[&>div]:h-[410px]">
                  <BeforeAfterSlider
                    image={featuredProjects[0].image}
                    alt={`${featuredProjects[0].title} — ${featuredProjects[0].society}`}
                  />
                </div>
                <div className="pointer-events-none absolute right-0 bottom-0 left-0 p-5 sm:p-6">
                  <p className="text-[11px] font-semibold tracking-wider text-white/85 uppercase">
                    {featuredProjects[0].location} · Drag to compare
                  </p>
                  <p className="font-display text-2xl font-extrabold text-white">
                    {featuredProjects[0].society}
                  </p>
                </div>
              </div>

              <div className="flex flex-col justify-between gap-3 p-6 md:p-7 sm:flex-row sm:items-end">
                <div>
                  <span className="inline-flex rounded-full border border-[#1B365D]/10 bg-white px-2.5 py-0.5 text-[10px] font-bold text-[#1B365D]">
                    {featuredProjects[0].config} · {featuredProjects[0].room}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#1B365D]">
                    {featuredProjects[0].title}
                  </h3>
                  <p className="mt-1 max-w-xl text-sm leading-relaxed text-[#475569]">
                    {featuredProjects[0].summary}
                  </p>
                </div>
                <Link
                  href="/portfolio"
                  className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-bold text-[#1B365D] hover:text-[#D63B2F]"
                >
                  See Portfolio
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.article>
          )}

          {/* Right Stack: Sattva Misty Charm + Bengaluru Residence */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            {featuredProjects.slice(1, 3).map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.42, delay: (idx + 1) * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="group flex flex-1 flex-col overflow-hidden rounded-3xl border border-[#1B365D]/10 bg-[#FAF7F2]/50 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1B365D]/25 hover:shadow-[0_18px_40px_-20px_rgba(27,54,93,0.18)]"
              >
                <div className="relative h-48 overflow-hidden bg-[#1B365D]">
                  <img
                    src={project.image}
                    alt={`${project.title} — ${project.society}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                  <div className="absolute right-0 bottom-0 left-0 p-5">
                    <p className="text-[10px] font-semibold tracking-wider text-white/80 uppercase">
                      {project.location}
                    </p>
                    <p className="font-display text-lg font-extrabold text-white">
                      {project.society}
                    </p>
                  </div>
                </div>
                <div className="flex flex-1 flex-col justify-between p-5 md:p-6">
                  <div>
                    <h3 className="font-display text-base font-bold text-[#1B365D]">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                      {project.summary}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-[#1B365D]/10 pt-3 text-xs">
                    <span className="font-medium text-[#475569]">
                      {project.config} · {project.room}
                    </span>
                    <Link
                      href="/portfolio"
                      className="inline-flex items-center gap-1 font-bold text-[#1B365D] hover:text-[#D63B2F]"
                    >
                      See Portfolio
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Trust & Materials Bento Grid */}
        <div className="mt-14">
          <div className="mb-6 max-w-xl">
            <span className="text-xs font-bold tracking-wider text-[#D63B2F] uppercase">
              Why Homeowners Choose Us
            </span>
            <h2 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-[#1B365D] sm:text-3xl">
              Built on honest materials &amp; direct supervision.
            </h2>
          </div>
          <TrustBentoGrid />
        </div>
      </section>

      {/* Clean Get a Free Quote Banner */}
      <section className="w-full border-t border-[#E7E1D8] bg-[#FAF7F2] px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#1B365D]/12 bg-[#1B365D] p-8 text-white shadow-sm md:flex-row md:items-center md:p-10">
          <div className="max-w-2xl">
            <span className="inline-flex h-7 items-center rounded-full bg-white/15 px-3 text-[11px] font-semibold tracking-wide text-[#F5D692] uppercase">
              5-Step Instant Estimate
            </span>
            <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
              Planning a 2, 3, or 4 BHK in Bengaluru?
            </h2>
            <p className="mt-2 text-sm text-white/80 sm:text-base">
              Pick your rooms, finishes, and timeline—get a custom room-wise quote on WhatsApp.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/quote"
              className="group inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-full bg-white px-6 text-sm font-bold text-[#1B365D] shadow-sm transition hover:-translate-y-0.5 hover:bg-[#FAF7F2]"
            >
              Get a Free Quote
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/3d-studio"
              className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-full border border-white/30 px-6 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Open 3D Studio
              <ExternalLink className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
