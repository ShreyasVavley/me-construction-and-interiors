"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, MotionConfig, useInView } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Box,
  CheckCircle2,
  ExternalLink,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Play,
  Quote,
  Sparkles,
  X,
} from "lucide-react";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { BrandLogo } from "@/components/BrandLogo";
import { EstimateWizard } from "@/components/EstimateWizard";
import { ExploreSection } from "@/components/ExploreSection";
import { HardwareWarrantyBar } from "@/components/HardwareWarrantyBar";
import { LiveCostCalculator } from "@/components/LiveCostCalculator";
import { MaterialSwatchBar } from "@/components/MaterialSwatchBar";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import {
  PROJECTS,
  SERVICE_GROUPS,
  SITE_CONFIG,
  TESTIMONIALS,
} from "@/lib/siteData";

function InstagramIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function WhatsAppIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.82 14.12c-.24.68-1.42 1.3-1.96 1.38-.51.08-1.15.11-1.85-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.28-5.06-4.48-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.24.59.84 2.05.91 2.2.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.44.52-.15.15-.3.31-.13.6.17.3.77 1.27 1.65 2.06 1.13 1.01 2.09 1.32 2.38 1.47.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.39-.25.67-.15.27.1 1.73.82 2.03.96.3.15.49.22.57.35.07.12.07.72-.17 1.4z" />
    </svg>
  );
}

/** Quick count-up animation for Hero stat numbers */
function CountUp({ to, duration = 1.1 }: { to: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setVal(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to, duration]);

  return <span ref={ref}>{val.toLocaleString("en-IN")}</span>;
}

/** Smooth architectural scroll-reveal wrapper */
function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Crisp architectural line-art overlay used inside portfolio image frames */
function ArchitecturalFrameArt({ pattern }: { pattern: string }) {
  if (pattern === "kitchen") {
    return (
      <svg viewBox="0 0 320 180" className="h-full w-full opacity-25" fill="none">
        <rect x="24" y="28" width="272" height="124" stroke="white" strokeWidth="1.5" />
        <line x1="24" y1="80" x2="296" y2="80" stroke="white" strokeWidth="1.5" />
        <line x1="100" y1="28" x2="100" y2="80" stroke="white" strokeWidth="1.2" />
        <line x1="220" y1="28" x2="220" y2="80" stroke="white" strokeWidth="1.2" />
        <rect x="132" y="42" width="56" height="38" stroke="white" strokeWidth="1.2" />
        <line x1="24" y1="112" x2="296" y2="112" stroke="white" strokeWidth="1.5" />
        <line x1="92" y1="112" x2="92" y2="152" stroke="white" strokeWidth="1.2" />
        <line x1="160" y1="112" x2="160" y2="152" stroke="white" strokeWidth="1.2" />
        <line x1="228" y1="112" x2="228" y2="152" stroke="white" strokeWidth="1.2" />
      </svg>
    );
  }
  if (pattern === "wardrobe" || pattern === "study") {
    return (
      <svg viewBox="0 0 320 180" className="h-full w-full opacity-25" fill="none">
        <rect x="34" y="22" width="128" height="136" stroke="white" strokeWidth="1.5" />
        <line x1="34" y1="54" x2="162" y2="54" stroke="white" strokeWidth="1.2" />
        <line x1="98" y1="54" x2="98" y2="158" stroke="white" strokeWidth="1.2" />
        <line x1="88" y1="96" x2="88" y2="122" stroke="white" strokeWidth="2" />
        <line x1="108" y1="96" x2="108" y2="122" stroke="white" strokeWidth="2" />
        <rect x="176" y="102" width="110" height="56" stroke="white" strokeWidth="1.5" />
        <line x1="176" y1="68" x2="286" y2="68" stroke="white" strokeWidth="1.2" />
        <line x1="176" y1="42" x2="254" y2="42" stroke="white" strokeWidth="1.2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 320 180" className="h-full w-full opacity-25" fill="none">
      <rect x="28" y="24" width="264" height="132" stroke="white" strokeWidth="1.5" />
      <rect x="64" y="48" width="112" height="62" stroke="white" strokeWidth="1.5" />
      <line x1="48" y1="126" x2="206" y2="126" stroke="white" strokeWidth="2" />
      <circle cx="242" cy="64" r="18" stroke="white" strokeWidth="1.2" />
      <line x1="242" y1="82" x2="242" y2="146" stroke="white" strokeWidth="1.5" />
      <line x1="224" y1="146" x2="260" y2="146" stroke="white" strokeWidth="1.5" />
    </svg>
  );
}

const HeroLivingRoom3D = dynamic(
  () => import("@/components/three/HeroLivingRoom3D"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center rounded-3xl border border-[#E7E2DA] bg-[#EFECE6]">
        <div className="text-center">
          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-[#123061] border-t-transparent" />
          <p className="mt-3 text-xs font-semibold text-[#123061]">Loading 3D Living Suite…</p>
        </div>
      </div>
    ),
  }
);

const ModularKitchen3D = dynamic(
  () => import("@/components/three/ModularKitchen3D"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[420px] items-center justify-center rounded-3xl border border-[#E7E2DA] bg-[#F3EFE8] text-sm font-medium text-[#123061]">
        Loading Interactive Modular Kitchen…
      </div>
    ),
  }
);

const WardrobeStudy3D = dynamic(
  () => import("@/components/three/WardrobeStudy3D"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[420px] items-center justify-center rounded-3xl border border-[#E7E2DA] bg-[#F3EFE8] text-sm font-medium text-[#123061]">
        Loading Wardrobe &amp; Study Unit…
      </div>
    ),
  }
);

const DollhouseFloorplan3D = dynamic(
  () => import("@/components/three/DollhouseFloorplan3D"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[420px] items-center justify-center rounded-3xl border border-[#E7E2DA] bg-[#EFECE6] text-sm font-medium text-[#123061]">
        Loading Apartment Dollhouse…
      </div>
    ),
  }
);

type StudioTab = "kitchen" | "wardrobe" | "dollhouse";

const CONTAINER_CLS = "w-full px-4 sm:px-6 lg:px-8";

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B365D]/30 focus-visible:ring-offset-2";

const INPUT_CLS =
  "mt-1.5 w-full rounded-xl border border-[#D8D1C6] bg-[#FAF8F5] px-4 py-2.5 text-sm text-[#1B2028] placeholder:text-[#64748B] transition focus-visible:border-[#123061] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B365D]/30";

export default function HomeClient() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [studioTab, setStudioTab] = useState<StudioTab>("kitchen");
  const [projectFilter, setProjectFilter] = useState("All");

  // Lead / Quote Form state
  const [selectedLook, setSelectedLook] = useState("");
  const [bhk, setBhk] = useState("3 BHK");
  const [society, setSociety] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [budget, setBudget] = useState("₹6L – ₹10L");
  const [submitted, setSubmitted] = useState(false);
  const [phoneError, setPhoneError] = useState("");

  const handleSelectPresetForQuote = (presetName: string) => {
    setSelectedLook(presetName);
    const el = document.getElementById("estimate");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleSendEstimateToQuote = (payload: {
    label: string;
    bhk: string;
    budget: string;
  }) => {
    setSelectedLook(payload.label);
    setBhk(payload.bhk);
    setBudget(payload.budget);
    const el = document.getElementById("estimate");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleJumpToStudio = (tab: string | null) => {
    if (!tab) return;
    if (tab === "living") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (tab === "kitchen" || tab === "wardrobe" || tab === "dollhouse") {
      setStudioTab(tab);
      const el = document.getElementById("studio-3d");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10) {
      setPhoneError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }
    setPhoneError("");
    setSubmitted(true);
  };

  const filteredProjects =
    projectFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.config === projectFilter);

  const summaryMessage = `Hi ME Construction & Interiors! I'm ${name || "interested"} looking for ${bhk} interiors${
    society ? ` at ${society}` : " in Bengaluru"
  }. Budget: ${budget}.${selectedLook ? ` 3D Selection: ${selectedLook}.` : ""}`;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full overflow-x-clip bg-[#FAF7F2] pb-20 text-[#1B2028] md:pb-0">
        {/* Sticky Full-Bleed Header */}
        <header className="sticky top-0 z-50 w-full border-b border-[#E7E2DA]/90 bg-[#FAF8F5]/95 backdrop-blur-md">
          <div className={`${CONTAINER_CLS} flex items-center justify-between py-3.5`}>
            <a href="#" className={`flex shrink-0 items-center gap-3 rounded-lg ${FOCUS_RING}`}>
              <BrandLogo size={42} />
              <div className="leading-tight">
                <span className="block font-display text-sm font-extrabold tracking-tight text-[#123061] sm:text-base">
                  ME CONSTRUCTION
                </span>
                <span className="block text-[11px] font-semibold tracking-wider text-[#475569] uppercase">
                  &amp; INTERIORS · BENGALURU
                </span>
              </div>
            </a>

            <nav className="hidden items-center gap-7 lg:flex">
              {[
                ["3D Studio", "#studio-3d"],
                ["Services", "#services"],
                ["Portfolio", "#portfolio"],
                ["How We Work", "#process"],
                ["Reviews", "#reviews"],
              ].map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  className={`whitespace-nowrap rounded-md px-1 py-0.5 text-sm font-semibold text-[#334155] transition-colors hover:text-[#123061] ${FOCUS_RING}`}
                >
                  {label}
                </a>
              ))}
            </nav>

            <div className="hidden items-center gap-3 md:flex">
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D8D1C6] bg-white text-[#123061] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#123061] active:scale-[0.97] ${FOCUS_RING}`}
                aria-label="Instagram"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href="#estimate"
                className={`group inline-flex whitespace-nowrap items-center gap-2 rounded-full bg-[#123061] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_-10px_rgba(18,48,97,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0B1F40] hover:shadow-[0_12px_26px_-10px_rgba(18,48,97,0.65)] active:scale-[0.98] ${FOCUS_RING}`}
              >
                Get a Free Quote
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#D8D1C6] bg-white text-[#123061] transition active:scale-[0.97] md:hidden ${FOCUS_RING}`}
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="border-t border-[#E7E2DA] bg-white px-6 py-4 md:hidden">
              <div className="flex flex-col gap-2">
                {[
                  ["3D Studio", "#studio-3d"],
                  ["Services", "#services"],
                  ["Portfolio", "#portfolio"],
                  ["How We Work", "#process"],
                  ["Client Reviews", "#reviews"],
                  ["Get a Free Quote", "#estimate"],
                ].map(([label, href]) => (
                  <a
                    key={href}
                    href={href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`rounded-lg px-3 py-2.5 text-sm font-semibold text-[#123061] hover:bg-[#FAF8F5] ${FOCUS_RING}`}
                  >
                    {label}
                  </a>
                ))}
              </div>
            </div>
          )}
        </header>

        {/* Hero Section (Full-Bleed 12-Col Grid, fits comfortably in 100vh desktop) */}
        <section className="arch-grid relative w-full border-b border-[#E7E2DA]">
          <div
            className={`${CONTAINER_CLS} grid grid-cols-1 items-center gap-8 py-8 md:py-10 lg:grid-cols-12 lg:py-10`}
          >
            <div className="min-w-0 max-w-full lg:col-span-5">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#D8D1C6] bg-white px-4 py-1.5 text-xs font-semibold text-[#1B365D] shadow-xs"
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
                {/* Primary magnetic-lift button with sliding arrow */}
                <a
                  href="#estimate"
                  className={`group inline-flex items-center gap-2 rounded-full bg-[#1B365D] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_24px_-10px_rgba(27,54,93,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#11233E] hover:shadow-[0_16px_30px_-10px_rgba(27,54,93,0.65)] active:scale-[0.98] ${FOCUS_RING}`}
                >
                  Get a Free Quote
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </a>

                {/* Secondary fill-sweep bordered pill */}
                <a
                  href="#portfolio"
                  className={`group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-[#1B365D]/30 bg-white px-7 py-3.5 text-sm font-semibold text-[#1B365D] transition-all duration-300 hover:border-[#1B365D] active:scale-[0.98] ${FOCUS_RING}`}
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 origin-left scale-x-0 bg-[#1B365D] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                  />
                  <Box className="relative z-10 h-4 w-4 text-[#D63B2F] transition-colors duration-300 group-hover:text-white" />
                  <span className="relative z-10 transition-colors duration-300 group-hover:text-white">
                    Explore Our Work
                  </span>
                </a>
              </motion.div>

              {/* Anchored 4-Stat Trust Bar with 1px vertical dividers */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48, delay: 0.24, ease: "easeOut" }}
                className="mt-8 grid grid-cols-2 gap-y-4 border-t border-[#DED7CC] pt-5 sm:grid-cols-4 sm:divide-x sm:divide-[#DED7CC] sm:gap-y-0"
              >
                <div className="pr-3">
                  <p className="font-display text-xl font-extrabold text-[#1B365D] sm:text-2xl">
                    <CountUp to={6752} />+
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-[#475569]">
                    Instagram Followers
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

            {/* Widescreen 3D Living Room Canvas */}
            <div className="h-[340px] w-full min-w-0 max-w-full overflow-hidden sm:h-[440px] lg:col-span-7 lg:h-[490px] xl:h-[520px]">
              <HeroLivingRoom3D />
            </div>
          </div>

          {/* Subtle centered scroll indicator */}
          <div className="flex justify-center pb-4 pt-1">
            <a
              href="#explore"
              className={`group inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-[#475569] transition-colors hover:text-[#1B365D] ${FOCUS_RING}`}
            >
              <span>Scroll to explore</span>
              <motion.span
                aria-hidden="true"
                animate={{ y: [0, 3.5, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                className="inline-block"
              >
                ↓
              </motion.span>
            </a>
          </div>
        </section>

        {/* Explore — Every space. Every style. */}
        <ExploreSection onSelectTarget={handleJumpToStudio} />

        {/* Interactive 3D Studio Section */}
        <section id="studio-3d" className={`${CONTAINER_CLS} pt-12 pb-10 lg:pt-16 lg:pb-12`}>
          <div className="flex flex-col justify-between gap-5 xl:flex-row xl:items-end">
            <Reveal className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#D63B2F] uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                Interactive 3D Preview
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#1B365D] sm:text-4xl">
                Try finishes before we build.
              </h2>
              <p className="mt-2 text-base leading-relaxed text-[#475569]">
                Rotate the room, compare laminate shades, test under-cabinet lighting, and open wardrobe doors directly in your browser.
              </p>
            </Reveal>

            <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center xl:items-center">
              {/* Dynamic Approximate Cost Range Badge */}
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C5A059]/45 bg-[#FFF9ED] px-4 py-2 text-xs font-bold text-[#1B365D] whitespace-nowrap">
                <span className="text-[10px] font-semibold tracking-wider text-[#8C6239] uppercase">
                  Est. Range
                </span>
                <span>
                  {studioTab === "kitchen"
                    ? "₹2.8L – ₹3.6L"
                    : studioTab === "wardrobe"
                    ? "₹1.9L – ₹2.6L"
                    : "₹8L – ₹11L (2BHK) · ₹12L – ₹16L (3BHK)"}
                </span>
              </div>

              {/* Shrink-wrap standardized pill track (no-scrollbar swipeable on mobile) */}
              <div className="no-scrollbar inline-flex w-fit max-w-full flex-nowrap overflow-x-auto rounded-full border border-[#1B365D]/10 bg-[#F1ECE3] p-1">
                {(
                  [
                    ["kitchen", "Modular Kitchen"],
                    ["wardrobe", "Wardrobe & Study"],
                    ["dollhouse", "2BHK / 3BHK Dollhouse"],
                  ] as const
                ).map(([id, label]) => {
                  const active = studioTab === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setStudioTab(id)}
                      className={`relative inline-flex h-9 shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 text-sm font-medium transition-all ${FOCUS_RING} ${
                        active ? "text-white" : "text-[#1B365D]/75 hover:text-[#1B365D]"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="studioActiveTab"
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
          </div>

          <div className="mt-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={studioTab}
                initial={{ opacity: 0, y: 12, scale: 0.99 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.99 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                {studioTab === "kitchen" && (
                  <ModularKitchen3D onSelectPresetForQuote={handleSelectPresetForQuote} />
                )}
                {studioTab === "wardrobe" && (
                  <WardrobeStudy3D onSelectPresetForQuote={handleSelectPresetForQuote} />
                )}
                {studioTab === "dollhouse" && (
                  <DollhouseFloorplan3D onSelectPresetForQuote={handleSelectPresetForQuote} />
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Live Cost Calculator linked to active 3D Studio tab */}
          <LiveCostCalculator
            studioTab={studioTab}
            onSendToQuote={handleSendEstimateToQuote}
          />

          {/* Hardware & Warranty Proof Bar (4-col desktop, 2x2 mobile) */}
          <HardwareWarrantyBar />

          {/* Interactive Material & Hardware Swatch Bar */}
          <MaterialSwatchBar />
        </section>

        {/* Services Section (Balanced 4 / 4 / 4 Equal-Height Grid) */}
        <section
          id="services"
          className="w-full border-y border-[#E7E2DA] bg-white py-12 lg:py-16"
        >
          <div className={CONTAINER_CLS}>
            <Reveal className="max-w-2xl">
              <span className="text-xs font-bold tracking-wider text-[#D63B2F] uppercase">
                Services
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#123061] sm:text-4xl">
                Everything you need to move in.
              </h2>
              <p className="mt-2.5 text-base leading-relaxed text-[#475569]">
                One team handles your woodwork, civil changes, and finishing so you aren&apos;t chasing five different contractors.
              </p>
            </Reveal>

            <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-3 lg:gap-8">
              {SERVICE_GROUPS.map((group, gIdx) => (
                <Reveal key={group.id} delay={gIdx * 0.06} className="h-full">
                  <div className="flex h-full flex-col rounded-3xl border border-[#E7E2DA] bg-[#FAF8F5] p-6 sm:p-7">
                    <div className="pb-5">
                      <h3 className="font-display text-xl font-bold text-[#123061]">
                        {group.category}
                      </h3>
                      <p className="mt-1 text-sm text-[#475569]">{group.subtitle}</p>
                    </div>

                    <div className="grid flex-1 gap-3.5 sm:grid-rows-4">
                      {group.items.map((item) => (
                        <div
                          key={item.title}
                          className="group flex h-full flex-col justify-between rounded-2xl border border-[#E7E2DA] bg-white p-4.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#123061]/45 hover:shadow-[0_14px_30px_-18px_rgba(18,48,97,0.2)]"
                        >
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <h4 className="text-sm font-bold text-[#1B2028]">
                                {item.title}
                              </h4>
                              <span className="shrink-0 rounded-full bg-[#123061]/8 px-2.5 py-0.5 text-[10px] font-bold text-[#123061]">
                                {item.tag}
                              </span>
                            </div>
                            <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                              {item.desc}
                            </p>
                          </div>
                          {item.studioTab ? (
                            <button
                              type="button"
                              onClick={() => handleJumpToStudio(item.studioTab)}
                              className={`mt-3 inline-flex w-fit items-center gap-1 rounded-sm text-[11px] font-bold text-[#D63B2F] transition-colors hover:text-[#123061] ${FOCUS_RING}`}
                            >
                              <Box className="h-3 w-3" />
                              View 3D Preview
                              <ArrowUpRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </button>
                          ) : (
                            <a
                              href="#estimate"
                              className={`mt-3 inline-flex w-fit items-center gap-1 rounded-sm text-[11px] font-bold text-[#123061] transition-colors hover:text-[#D63B2F] ${FOCUS_RING}`}
                            >
                              Ask for quote
                              <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5" />
                            </a>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Portfolio / Completed Homes */}
        <section id="portfolio" className={`${CONTAINER_CLS} py-16 lg:py-20`}>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <Reveal className="max-w-2xl">
              <span className="text-xs font-bold tracking-wider text-[#D63B2F] uppercase">
                Portfolio
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#123061] sm:text-4xl">
                Recent Bengaluru projects.
              </h2>
              <p className="mt-2 text-base leading-relaxed text-[#475569]">
                Completed homes and ongoing work shared on{" "}
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`font-semibold text-[#123061] underline decoration-[#123061]/40 underline-offset-2 hover:text-[#D63B2F] ${FOCUS_RING}`}
                >
                  {SITE_CONFIG.instagramHandle}
                </a>
                .
              </p>
            </Reveal>

            <div className="no-scrollbar inline-flex w-fit max-w-full flex-nowrap overflow-x-auto rounded-full border border-[#1B365D]/10 bg-[#F1ECE3] p-1">
              {["All", "2 BHK", "3 BHK", "4 BHK"].map((f) => {
                const active = projectFilter === f;
                return (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setProjectFilter(f)}
                    className={`relative inline-flex h-9 shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 text-sm font-medium transition-all active:scale-[0.97] ${FOCUS_RING} ${
                      active ? "text-white" : "text-[#1B365D]/75 hover:text-[#1B365D]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="portfolioFilterPill"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-full bg-[#1B365D] shadow-sm"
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
                  <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#E7E2DA] bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1B365D]/45 hover:shadow-[0_18px_40px_-20px_rgba(27,54,93,0.22)]">
                  {/* Featured Before/After Slider on top 2 cards, real photo hover zoom on rest */}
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
                        className={`absolute right-4 bottom-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-white/95 text-[#1B365D] shadow-sm transition-all duration-300 hover:border-[#1B365D] hover:bg-[#1B365D] hover:text-white ${FOCUS_RING}`}
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </div>
                  ) : (
                    <div className="relative h-64 overflow-hidden bg-[#1B365D]">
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
                        className={`absolute right-4 bottom-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-white/95 text-[#1B365D] shadow-sm transition-all duration-300 group-hover:border-[#1B365D] group-hover:bg-[#1B365D] group-hover:text-white ${FOCUS_RING}`}
                      >
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>

                      <div className="absolute inset-0 flex flex-col justify-between p-5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-[#1B365D] shadow-xs">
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
                      <h3 className="font-display text-lg font-bold text-[#1B2028]">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[#E7E2DA] pt-4 text-xs">
                      <span className="font-medium text-[#475569]">{project.date}</span>
                      <a
                        href={
                          project.postCode
                            ? `https://www.instagram.com/p/${project.postCode}/`
                            : SITE_CONFIG.instagramUrl
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1 font-bold text-[#123061] transition-colors hover:text-[#D63B2F] ${FOCUS_RING}`}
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
        </section>

        {/* Light-Theme Scroll-Linked Process Timeline */}
        <section
          id="process"
          className="arch-grid w-full border-y border-[#E7E2DA] bg-[#F3EFE8] py-16 lg:py-20"
        >
          <div className={CONTAINER_CLS}>
            <Reveal className="max-w-2xl">
              <span className="text-xs font-bold tracking-wider text-[#D63B2F] uppercase">
                Process
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#123061] sm:text-4xl">
                How we work.
              </h2>
              <p className="mt-2.5 text-base leading-relaxed text-[#475569]">
                Straightforward steps from first site visit to handover—no vague timelines.
              </p>
            </Reveal>

            <ProcessTimeline />
          </div>
        </section>

        {/* Reviews & Leadership */}
        <section id="reviews" className={`${CONTAINER_CLS} py-16 lg:py-20`}>
          <div className="grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">
            <Reveal>
              <div className="rounded-3xl border border-[#E7E2DA] bg-white p-8 transition-all duration-300 hover:border-[#123061]/35 hover:shadow-[0_14px_34px_-18px_rgba(18,48,97,0.16)]">
                <span className="text-xs font-bold tracking-wider text-[#D63B2F] uppercase">
                  Direct Supervision
                </span>
                <h2 className="mt-2 font-display text-3xl font-extrabold text-[#123061]">
                  Led by {SITE_CONFIG.founder}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#334155] sm:text-base">
                  Known to clients through{" "}
                  <strong className="font-bold text-[#123061]">#Interiorsbynagaraj</strong>,
                  ME Construction &amp; Interiors stays hands-on from the first measurement
                  visit to the final handover across Bengaluru apartments.
                </p>

                <div className="mt-6 flex items-center gap-4 rounded-2xl border border-[#E7E2DA] bg-[#FAF8F5] p-4">
                  <BrandLogo size={54} />
                  <div>
                    <p className="font-display text-sm font-bold text-[#123061]">
                      {SITE_CONFIG.brandName}
                    </p>
                    <p className="text-xs text-[#475569]">Bengaluru, Karnataka</p>
                    <a
                      href={SITE_CONFIG.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`mt-1 inline-flex items-center gap-1 text-xs font-bold text-[#D63B2F] hover:underline ${FOCUS_RING}`}
                    >
                      <InstagramIcon className="h-3.5 w-3.5" />
                      {SITE_CONFIG.instagramHandle}
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>

            <div className="grid gap-5">
              {TESTIMONIALS.map((t, idx) => (
                <Reveal key={t.author} delay={idx * 0.06}>
                  <div className="rounded-3xl border border-[#E7E2DA] bg-white p-6 transition-all duration-300 hover:border-[#123061]/35 hover:shadow-[0_14px_34px_-18px_rgba(18,48,97,0.16)]">
                    <div className="flex items-start justify-between gap-4">
                      <Quote className="h-6 w-6 text-[#C5A059]" />
                      <span className="rounded-full bg-[#FAF8F5] px-3 py-1 text-[10px] font-bold text-[#123061]">
                        {t.type} · {t.date}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#1B2028]">{t.quote}</p>
                    <div className="mt-4 flex items-center justify-between border-t border-[#E7E2DA] pt-3">
                      <div>
                        <p className="text-sm font-bold text-[#123061]">{t.author}</p>
                        <p className="text-xs text-[#475569]">{t.project}</p>
                      </div>
                      {t.postCode && (
                        <a
                          href={`https://www.instagram.com/p/${t.postCode}/`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-1 text-xs font-bold text-[#D63B2F] hover:underline ${FOCUS_RING}`}
                        >
                          Watch Reel
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Quote / Estimate Section */}
        <section
          id="estimate"
          className="w-full border-t border-[#E7E2DA] bg-[#F3EFE8] py-16 lg:py-20"
        >
          <div
            className={`${CONTAINER_CLS} grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start`}
          >
            <Reveal>
              <span className="text-xs font-bold tracking-wider text-[#D63B2F] uppercase">
                Get Your Quote
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-[#123061] sm:text-4xl">
                Planning a 2, 3, or 4 BHK in Bengaluru?
              </h2>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-[#475569]">
                Share your floor plan or apartment details. We&apos;ll walk through your
                requirements and send a straightforward estimate—no pushy sales calls.
              </p>

              {selectedLook && (
                <div className="mt-6 flex items-center justify-between gap-3 rounded-2xl border border-[#123061]/20 bg-white p-4">
                  <div>
                    <p className="text-[10px] font-bold tracking-wider text-[#D63B2F] uppercase">
                      Selected 3D Finish
                    </p>
                    <p className="text-sm font-bold text-[#123061]">{selectedLook}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedLook("")}
                    className={`rounded-md px-2 py-1 text-xs font-semibold text-[#475569] hover:text-[#123061] ${FOCUS_RING}`}
                  >
                    Clear
                  </button>
                </div>
              )}
            </Reveal>

            <Reveal delay={0.08}>
              <EstimateWizard
                presetLook={selectedLook}
                presetBhk={bhk}
                presetBudget={budget}
                onClearPreset={() => setSelectedLook("")}
              />
            </Reveal>
          </div>
        </section>

        {/* Professional Multi-Column Footer */}
        <footer className="w-full border-t border-[#1B365D]/10 bg-[#F4EFE6]">
          <div className={`${CONTAINER_CLS} py-14`}>
            <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
              {/* Column 1: Brand */}
              <div className="lg:col-span-4">
                <a href="#" className={`inline-flex items-center gap-3 rounded-lg ${FOCUS_RING}`}>
                  <BrandLogo size={46} />
                  <div className="leading-tight">
                    <span className="block font-display text-base font-extrabold tracking-tight text-[#1B365D]">
                      ME Construction &amp; Interiors
                    </span>
                    <span className="block text-[11px] font-semibold tracking-wider text-[#475569] uppercase">
                      Bengaluru
                    </span>
                  </div>
                </a>
                <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#475569]">
                  Civil work, modular kitchens, and complete home interiors across Bengaluru. Supervised directly on-site by Nagaraj.
                </p>
                <div className="mt-5 flex items-center gap-3">
                  <a
                    href={SITE_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#1B365D]/15 bg-white text-[#1B365D] transition-all hover:-translate-y-0.5 hover:border-[#1B365D] hover:bg-[#1B365D] hover:text-white ${FOCUS_RING}`}
                  >
                    <InstagramIcon className="h-4 w-4" />
                  </a>
                  <a
                    href="https://wa.me/91XXXXXXXXXX?text=Hi%20Nagaraj%2C%20I%27d%20like%20an%20estimate%20for%20my%20home%20interiors."
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#25D366]/30 bg-[#25D366] text-white transition-all hover:-translate-y-0.5 hover:border-[#1B365D] hover:bg-[#1B365D] ${FOCUS_RING}`}
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                  </a>
                </div>
              </div>

              {/* Column 2: Explore */}
              <div className="lg:col-span-2">
                <h3 className="font-display text-xs font-extrabold tracking-wider text-[#1B365D] uppercase">
                  Explore
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm font-medium text-[#475569]">
                  {[
                    ["3D Studio", "#studio-3d"],
                    ["Services", "#services"],
                    ["Portfolio", "#portfolio"],
                    ["How We Work", "#process"],
                    ["Reviews", "#reviews"],
                  ].map(([label, href]) => (
                    <li key={href}>
                      <a
                        href={href}
                        className={`transition-colors hover:text-[#1B365D] ${FOCUS_RING}`}
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Column 3: Services */}
              <div className="lg:col-span-3">
                <h3 className="font-display text-xs font-extrabold tracking-wider text-[#1B365D] uppercase">
                  Services
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm font-medium text-[#475569]">
                  {[
                    "Modular Kitchens",
                    "Wardrobes & Lofts",
                    "TV & Entertainment Units",
                    "False Ceilings & POP",
                    "Civil & Prep Work",
                  ].map((item) => (
                    <li key={item}>
                      <a
                        href="#services"
                        className={`transition-colors hover:text-[#1B365D] ${FOCUS_RING}`}
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Column 4: Contact & Areas */}
              <div className="lg:col-span-3">
                <h3 className="font-display text-xs font-extrabold tracking-wider text-[#1B365D] uppercase">
                  Contact &amp; Areas
                </h3>
                <div className="mt-4 space-y-2.5 text-sm font-medium text-[#475569]">
                  <a
                    href={SITE_CONFIG.buildTelUrl()}
                    className={`flex items-center gap-2 transition-colors hover:text-[#1B365D] ${FOCUS_RING}`}
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#1B365D]" />
                    <span>{SITE_CONFIG.phoneDisplay}</span>
                  </a>
                  <a
                    href="https://wa.me/91XXXXXXXXXX?text=Hi%20Nagaraj%2C%20I%27d%20like%20an%20estimate%20for%20my%20home%20interiors."
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-2 font-semibold text-[#1F7A4D] transition-colors hover:text-[#1B365D] ${FOCUS_RING}`}
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#25D366]" />
                    <span>Chat on WhatsApp</span>
                  </a>
                  <a
                    href={`mailto:${SITE_CONFIG.emailDisplay}`}
                    className={`block break-all transition-colors hover:text-[#1B365D] ${FOCUS_RING}`}
                  >
                    {SITE_CONFIG.emailDisplay}
                  </a>
                  <p className="pt-1 text-xs leading-relaxed text-[#475569]">
                    South Bengaluru — Kanakapura Road, Banashankari, JP Nagar, Whitefield, Vijayanagar &amp; nearby areas.
                  </p>
                </div>

                <div className="mt-5 border-t border-[#1B365D]/10 pt-4">
                  <a
                    href="#estimate"
                    className={`group inline-flex items-center gap-1.5 text-sm font-bold text-[#1B365D] transition-colors hover:text-[#D63B2F] ${FOCUS_RING}`}
                  >
                    Get a Free Quote
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </a>
                </div>
              </div>
            </div>

            {/* Bottom Bar */}
            <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-[#1B365D]/10 pt-6 text-xs text-[#1B365D]/60 sm:flex-row">
              <span>© 2026 ME Construction &amp; Interiors. All rights reserved.</span>
              <span>Bengaluru, Karnataka · Pin 560016</span>
            </div>
          </div>
        </footer>

        {/* Official Circular Floating WhatsApp Button (Tooltip on Hover Only) */}
        <div className="fixed right-6 bottom-6 z-50 hidden md:block">
          <a
            href="https://wa.me/91XXXXXXXXXX?text=Hi%20Nagaraj%2C%20I%27d%20like%20an%20estimate%20for%20my%20home%20interiors."
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Share floor plan on WhatsApp"
            className={`group relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-all duration-200 hover:scale-105 hover:bg-[#1B365D] active:scale-[0.97] ${FOCUS_RING}`}
          >
            <WhatsAppIcon className="h-7 w-7" />
            <span className="pointer-events-none absolute right-full mr-3 w-max rounded-lg bg-[#1B365D] px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100">
              Share floor plan on WhatsApp
            </span>
          </a>
        </div>

        {/* Mobile Sticky Bottom CTA Bar (< md) */}
        <div className="fixed right-0 bottom-0 left-0 z-50 grid grid-cols-3 border-t border-[#1B365D]/10 bg-[#FAF7F2]/95 px-2 py-2 backdrop-blur-md md:hidden">
          <a
            href={SITE_CONFIG.buildTelUrl()}
            className="flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[11px] font-bold text-[#1B365D] active:bg-[#1B365D]/5"
          >
            <Phone className="h-4 w-4" />
            Call
          </a>
          <a
            href="https://wa.me/91XXXXXXXXXX?text=Hi%20Nagaraj%2C%20I%27d%20like%20an%20estimate%20for%20my%20home%20interiors."
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[11px] font-bold text-[#1F7A4D] active:bg-[#1F7A4D]/10"
          >
            <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
            WhatsApp
          </a>
          <a
            href="#estimate"
            className="flex flex-col items-center justify-center gap-0.5 rounded-xl bg-[#1B365D] py-1.5 text-[11px] font-bold text-white active:bg-[#11233E]"
          >
            <ArrowRight className="h-4 w-4" />
            Get Quote
          </a>
        </div>
      </div>
    </MotionConfig>
  );
}
