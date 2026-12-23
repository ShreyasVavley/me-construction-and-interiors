"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, Box, ExternalLink, MapPin } from "lucide-react";
import { ArchitecturalDivider, DraftingCorners, DraftingUnderline } from "@/components/ArchitecturalAccents";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { ExploreSection } from "@/components/ExploreSection";
import { HeroShowcase3D } from "@/components/HeroShowcase3D";
import { TrustBentoGrid } from "@/components/TrustBentoGrid";
import { PROJECTS, SITE_CONFIG } from "@/lib/siteData";

const STAT_CONTAINER = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.25 } },
};

const STAT_ITEM = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function HomeView() {
  const router = useRouter();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const showcaseY = useTransform(scrollYProgress, [0, 1], [0, 28]);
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
      <section ref={heroRef} className="arch-grid relative w-full border-b border-[#E5D6C4]">
        <div className="grid w-full grid-cols-1 items-center gap-6 px-4 pt-4 pb-3 sm:px-6 md:pt-5 lg:grid-cols-12 lg:gap-8 lg:px-8">
          <div className="min-w-0 max-w-full lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, ease: "easeOut" }}
              className="inline-flex w-fit items-center gap-1.5 whitespace-nowrap rounded-full border border-[#D8D1C6] bg-white px-3.5 py-1.5 text-xs font-medium tracking-wide text-[#061E49] shadow-xs"
            >
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#91472E]" />
              <span>South Bengaluru · Turnkey Civil &amp; Interiors</span>
            </motion.div>

            {/* Clip-mask line-by-line architectural headline rise */}
            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-[#061E49] sm:text-5xl lg:text-[54px] lg:leading-[1.08]">
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={{ y: "105%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  Your home, built properly
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-1">
                <motion.span
                  className="relative inline-block text-[#91472E]"
                  initial={{ y: "105%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.58, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                >
                  from start to finish.
                  <DraftingUnderline className="mt-0.5" />
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 max-w-[44ch] text-base leading-relaxed text-[#334155] md:text-[17px]"
            >
              Modular kitchens, wardrobes, false ceilings, and civil work for 2, 3, and 4
              BHK homes across Bengaluru. Supervised directly by{" "}
              <strong className="font-bold text-[#061E49]">{SITE_CONFIG.founder}</strong>{" "}
              and our local site team—no middlemen, no surprises.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 flex flex-wrap items-center gap-3.5"
            >
              <Link
                href="/quote"
                className="group inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#061E49] px-6 py-3 text-[15px] font-semibold text-white shadow-[0_10px_24px_-10px_rgba(6,30,73,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#041432] active:scale-[0.98]"
              >
                Get a Free Quote
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>

              <Link
                href="/portfolio"
                className="group relative inline-flex items-center gap-2 overflow-hidden whitespace-nowrap rounded-full border border-[#061E49]/30 bg-white px-6 py-3 text-[15px] font-semibold text-[#061E49] transition-all duration-300 hover:border-[#061E49] active:scale-[0.98]"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 origin-left scale-x-0 bg-[#061E49] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                />
                <Box className="relative z-10 h-4 w-4 text-[#91472E] transition-colors duration-300 group-hover:text-white" />
                <span className="relative z-10 transition-colors duration-300 group-hover:text-white">
                  Explore Our Work
                </span>
              </Link>
            </motion.div>
          </div>

          <motion.div
            style={{ y: showcaseY }}
            className="relative min-w-0 max-w-full will-change-transform lg:col-span-7"
          >
            <DraftingCorners />
            <HeroShowcase3D />
          </motion.div>

          {/* Full-Width 4-Stat Trust Bar with Staggered Entrance */}
          <motion.div
            variants={STAT_CONTAINER}
            initial="hidden"
            animate="visible"
            className="col-span-full mt-3 grid grid-cols-2 gap-4 border-t border-[#061E49]/10 pt-4 md:grid-cols-4 md:gap-0 md:divide-x md:divide-[#061E49]/10"
          >
            {[
              { value: "Turnkey", label: "Civil + Interiors", accent: false },
              { value: "2 / 3 / 4 BHK", label: "Home Interiors", accent: false },
              { value: "Direct", label: "Supervised by Nagaraj", accent: true },
              { value: "10 Yrs", label: "Structural Warranty", accent: false },
            ].map((stat) => (
              <motion.div
                key={stat.value}
                variants={STAT_ITEM}
                className="text-left md:px-6 first:md:pl-0 last:md:pr-0"
              >
                <p
                  className={`whitespace-nowrap font-display text-2xl font-bold tracking-tight md:text-[26px] ${
                    stat.accent ? "text-[#91472E]" : "text-[#061E49]"
                  }`}
                >
                  {stat.value}
                </p>
                <p className="mt-0.5 text-sm text-[#061E49]/70">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <div className="flex justify-center pt-1 pb-4">
          <a
            href="#explore"
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-[#53647A] transition-colors hover:text-[#061E49]"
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
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-[#91472E] uppercase">
              <motion.span
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: "left" }}
                className="inline-block h-[1.5px] w-6 bg-[#91472E]"
              />
              Featured Projects
            </span>
            <h2 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-[#061E49] sm:text-4xl">
              Recent Bengaluru homes.
            </h2>
          </motion.div>
          <Link
            href="/portfolio"
            className="group inline-flex h-10 w-fit items-center gap-2 whitespace-nowrap rounded-full border border-[#061E49]/25 bg-[#FEFAF7] px-5 text-sm font-semibold text-[#061E49] transition hover:border-[#061E49] hover:bg-[#061E49] hover:text-white"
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
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#061E49]/10 bg-[#FEFAF7]/50 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#061E49]/25 hover:shadow-[0_18px_40px_-20px_rgba(27,54,93,0.2)] lg:col-span-7"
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
                  <span className="inline-flex rounded-full border border-[#061E49]/10 bg-white px-2.5 py-0.5 text-[10px] font-bold text-[#061E49]">
                    {featuredProjects[0].config} · {featuredProjects[0].room}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#061E49]">
                    {featuredProjects[0].title}
                  </h3>
                  <p className="mt-1 max-w-xl text-sm leading-relaxed text-[#53647A]">
                    {featuredProjects[0].summary}
                  </p>
                </div>
                <Link
                  href="/portfolio"
                  className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-bold text-[#061E49] hover:text-[#91472E]"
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
                className="group flex flex-1 flex-col overflow-hidden rounded-3xl border border-[#061E49]/10 bg-[#FEFAF7]/50 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#061E49]/25 hover:shadow-[0_18px_40px_-20px_rgba(27,54,93,0.18)]"
              >
                <div className="relative h-48 overflow-hidden bg-[#061E49]">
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
                    <h3 className="font-display text-base font-bold text-[#061E49]">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#53647A]">
                      {project.summary}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-[#061E49]/10 pt-3 text-xs">
                    <span className="font-medium text-[#53647A]">
                      {project.config} · {project.room}
                    </span>
                    <Link
                      href="/portfolio"
                      className="inline-flex items-center gap-1 font-bold text-[#061E49] hover:text-[#91472E]"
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
        <ArchitecturalDivider className="my-12" />
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 max-w-xl"
          >
            <span className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-[#91472E] uppercase">
              <motion.span
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: "left" }}
                className="inline-block h-[1.5px] w-6 bg-[#91472E]"
              />
              Why Homeowners Choose Us
            </span>
            <h2 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-[#061E49] sm:text-3xl">
              Built on honest materials &amp; direct supervision.
            </h2>
          </motion.div>
          <TrustBentoGrid />
        </div>
      </section>

      {/* Clean Get a Free Quote Banner with Scroll Reveal */}
      <section className="w-full border-t border-[#E5D6C4] bg-[#FEFAF7] px-4 py-14 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.99 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex flex-col items-start justify-between gap-6 overflow-hidden rounded-3xl border border-[#061E49]/12 bg-[#061E49] p-8 text-white shadow-sm md:flex-row md:items-center md:p-10"
        >
          {/* Subtle animated architectural grid sheen */}
          <motion.div
            aria-hidden="true"
            animate={{ opacity: [0.06, 0.12, 0.06] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.6) 1px, transparent 1px)",
              backgroundSize: "36px 36px",
            }}
          />
          <div className="relative z-10 max-w-2xl">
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
          <div className="relative z-10 flex flex-wrap gap-3">
            <Link
              href="/quote"
              className="group inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-full bg-white px-6 text-sm font-bold text-[#061E49] shadow-sm transition hover:-translate-y-0.5 hover:bg-[#FEFAF7] active:scale-[0.98]"
            >
              Get a Free Quote
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/3d-studio"
              className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-full border border-white/30 px-6 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/10 active:scale-[0.98]"
            >
              Open 3D Studio
              <ExternalLink className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
