"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, animate, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  ChefHat,
  Flame,
  Hammer,
  Home,
  LampCeiling,
  Laptop,
  ShieldCheck,
  Sofa,
  Sparkles,
  Wrench,
} from "lucide-react";

type HomeType = "1 BHK" | "2 BHK" | "3 BHK" | "4 BHK" | "Villa / Duplex";
type ScopeType = "end-to-end" | "renovation" | "modular" | "construction";
type SpaceId = "kitchen" | "bedroom" | "living" | "pooja" | "ceiling" | "study";

const HOME_TYPES: { id: HomeType; sub: string }[] = [
  { id: "1 BHK", sub: "Compact smart layout" },
  { id: "2 BHK", sub: "Most popular in Bengaluru" },
  { id: "3 BHK", sub: "Full family apartment" },
  { id: "4 BHK", sub: "Spacious luxury home" },
  { id: "Villa / Duplex", sub: "Multi-level custom build" },
];

const SCOPES: { id: ScopeType; title: string; desc: string; icon: React.ComponentType<{ className?: string }> }[] = [
  {
    id: "end-to-end",
    title: "End-to-End Interiors",
    desc: "Complete home interiors from workshop to handover",
    icon: Home,
  },
  {
    id: "renovation",
    title: "Renovation / Civil + Interiors",
    desc: "Masonry, electrical, plumbing & complete interior upgrade",
    icon: Wrench,
  },
  {
    id: "modular",
    title: "Modular Work Only",
    desc: "Kitchen, wardrobes, lofts & TV unit",
    icon: ChefHat,
  },
  {
    id: "construction",
    title: "Turnkey Construction",
    desc: "Full residential build with direct supervision by Nagaraj",
    icon: Building2,
  },
];

const SPACES: { id: SpaceId; label: string; icon: React.ComponentType<{ className?: string }>; addLakhs: number }[] = [
  { id: "kitchen", label: "Modular Kitchen", icon: ChefHat, addLakhs: 2.8 },
  { id: "bedroom", label: "Bedrooms & Wardrobes", icon: Home, addLakhs: 2.4 },
  { id: "living", label: "Living & TV Unit", icon: Sofa, addLakhs: 1.5 },
  { id: "pooja", label: "Pooja Room", icon: Flame, addLakhs: 0.65 },
  { id: "ceiling", label: "False Ceiling / POP", icon: LampCeiling, addLakhs: 1.2 },
  { id: "study", label: "Study / Space-Saver", icon: Laptop, addLakhs: 0.9 },
];

const BUDGETS = [
  "₹4 – 7 Lakhs",
  "₹7 – 10 Lakhs",
  "₹10 – 15 Lakhs",
  "₹15 – 20 Lakhs",
  "₹20 – 30 Lakhs",
  "₹30 Lakhs+",
];

const POSSESSION = ["Ready to move", "In 1–3 months", "3–6+ months"];

function WhatsAppSvg({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.82 14.12c-.24.68-1.42 1.3-1.96 1.38-.51.08-1.15.11-1.85-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.28-5.06-4.48-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.24.59.84 2.05.91 2.2.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.44.52-.15.15-.3.31-.13.6.17.3.77 1.27 1.65 2.06 1.13 1.01 2.09 1.32 2.38 1.47.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.39-.25.67-.15.27.1 1.73.82 2.03.96.3.15.49.22.57.35.07.12.07.72-.17 1.4z" />
    </svg>
  );
}

export function EstimateWizard({
  presetLook,
  presetBhk,
  presetBudget,
  onClearPreset,
}: {
  presetLook?: string;
  presetBhk?: string;
  presetBudget?: string;
  onClearPreset?: () => void;
}) {
  const [step, setStep] = useState(1); // 1..5
  const [homeType, setHomeType] = useState<HomeType>("3 BHK");
  const [scope, setScope] = useState<ScopeType>("end-to-end");
  const [spaces, setSpaces] = useState<SpaceId[]>(["kitchen", "bedroom", "living"]);
  const [budget, setBudget] = useState("₹10 – 15 Lakhs");
  const [possession, setPossession] = useState("Ready to move");

  // Contact info (Step 5)
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [society, setSociety] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  // Rolling estimate display on Step 5
  const [rollingLow, setRollingLow] = useState(0);
  const [rollingHigh, setRollingHigh] = useState(0);
  const [isCalculating, setIsCalculating] = useState(false);

  // Sync from 3D Studio / Live Cost Calculator
  useEffect(() => {
    if (presetBhk && HOME_TYPES.some((h) => h.id === presetBhk)) {
      setHomeType(presetBhk as HomeType);
    }
    if (presetBudget) {
      if (presetBudget.includes("3L")) setBudget("₹4 – 7 Lakhs");
      else if (presetBudget.includes("6L")) setBudget("₹7 – 10 Lakhs");
      else if (presetBudget.includes("10L")) setBudget("₹10 – 15 Lakhs");
      else if (presetBudget.includes("15L")) setBudget("₹15 – 20 Lakhs");
    }
  }, [presetBhk, presetBudget]);

  // Credible estimate calculation (Lakhs)
  const estimateRange = useMemo(() => {
    if (scope === "construction") {
      const mult: Record<HomeType, number> = {
        "1 BHK": 16,
        "2 BHK": 24,
        "3 BHK": 36,
        "4 BHK": 48,
        "Villa / Duplex": 65,
      };
      const base = mult[homeType];
      return { low: base, high: Math.round(base * 1.24 * 10) / 10 };
    }

    const roomSum = spaces.reduce((acc, id) => {
      const item = SPACES.find((s) => s.id === id);
      return acc + (item ? item.addLakhs : 0);
    }, 0);

    const bhkMult: Record<HomeType, number> = {
      "1 BHK": 0.78,
      "2 BHK": 1.0,
      "3 BHK": 1.28,
      "4 BHK": 1.62,
      "Villa / Duplex": 2.05,
    };

    const scopeMult: Record<ScopeType, number> = {
      modular: 0.88,
      "end-to-end": 1.08,
      renovation: 1.26,
      construction: 1.0,
    };

    const raw = Math.max(2.2, roomSum * bhkMult[homeType] * scopeMult[scope]);
    return {
      low: Math.round(raw * 0.92 * 10) / 10,
      high: Math.round(raw * 1.18 * 10) / 10,
    };
  }, [homeType, scope, spaces]);

  // Trigger smooth rolling counter when reaching Step 5
  useEffect(() => {
    if (step !== 5) return;
    setIsCalculating(true);
    const t = setTimeout(() => setIsCalculating(false), 620);

    const cLow = animate(0, estimateRange.low, {
      duration: 0.95,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setRollingLow(Math.round(v * 10) / 10),
    });
    const cHigh = animate(0, estimateRange.high, {
      duration: 1.05,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setRollingHigh(Math.round(v * 10) / 10),
    });

    return () => {
      clearTimeout(t);
      cLow.stop();
      cHigh.stop();
    };
  }, [step, estimateRange.low, estimateRange.high]);

  const toggleSpace = (id: SpaceId) => {
    setSpaces((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((s) => s !== id)
          : prev
        : [...prev, id]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10) {
      setPhoneError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }
    setPhoneError("");
    setSubmitted(true);
  };

  const scopeTitle = SCOPES.find((s) => s.id === scope)?.title ?? scope;
  const selectedSpaceNames = spaces
    .map((id) => SPACES.find((s) => s.id === id)?.label)
    .filter(Boolean)
    .join(", ");

  const waMessage = `Hi Nagaraj, I'm ${name || "interested"} looking for ${homeType} (${scopeTitle})${
    society ? ` at ${society}` : " in Bengaluru"
  }. Spaces: ${selectedSpaceNames}. Possession: ${possession}. Budget: ${budget}. Estimated range shown: ₹${estimateRange.low}L – ₹${estimateRange.high}L.${
    presetLook ? ` 3D selection: ${presetLook}.` : ""
  }`;

  const waUrl = `https://wa.me/91XXXXXXXXXX?text=${encodeURIComponent(waMessage)}`;

  const totalSteps = 5;
  const progressPct = (step / totalSteps) * 100;

  return (
    <div className="overflow-hidden rounded-3xl border border-[#1B365D]/12 bg-white shadow-[0_18px_46px_-24px_rgba(27,54,93,0.2)]">
      {/* Top Progress Bar + Step Header */}
      <div className="border-b border-[#EFEAE2] bg-[#FAF7F2]/80 px-6 pt-5 pb-4 sm:px-8">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-6 items-center rounded-full bg-[#1B365D] px-2.5 text-[11px] font-bold text-white">
              Step {step} of {totalSteps}
            </span>
            <span className="text-xs font-semibold text-[#475569]">
              {step === 1 && "Home Type"}
              {step === 2 && "Requirement"}
              {step === 3 && "Interior Spaces"}
              {step === 4 && "Budget & Timeline"}
              {step === 5 && "Your Estimate"}
            </span>
          </div>

          {step > 1 && !submitted && (
            <button
              type="button"
              onClick={() => setStep((s) => Math.max(1, s - 1))}
              className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold text-[#1B365D] transition hover:bg-[#1B365D]/8"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back
            </button>
          )}
        </div>

        {/* Continuous Navy Progress Track */}
        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#E6E0D6]">
          <motion.div
            animate={{ width: `${progressPct}%` }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="h-full rounded-full bg-[#1B365D]"
          />
        </div>

        {presetLook && (
          <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-[#C5A059]/35 bg-[#FFF9ED] px-3 py-1.5 text-xs">
            <span className="truncate font-semibold text-[#1B365D]">
              Attached: <span className="text-[#8C6239]">{presetLook}</span>
            </span>
            {onClearPreset && (
              <button
                type="button"
                onClick={onClearPreset}
                className="shrink-0 font-bold text-[#475569] hover:text-[#D63B2F]"
              >
                Remove
              </button>
            )}
          </div>
        )}
      </div>

      {/* Step Content Body */}
      <div className="p-6 sm:p-8">
        <AnimatePresence mode="wait">
          {/* STEP 1: Select Home Type */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ duration: 0.24, ease: "easeOut" }}
            >
              <h3 className="font-display text-xl font-extrabold text-[#1B365D]">
                Select Home Type
              </h3>
              <p className="mt-1 text-xs text-[#475569]">
                Pick the property configuration you&apos;re planning in Bengaluru.
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3">
                {HOME_TYPES.map((item) => {
                  const selected = homeType === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setHomeType(item.id)}
                      className={`flex items-center justify-between gap-2 rounded-2xl border p-4 text-left transition-all active:scale-[0.98] ${
                        selected
                          ? "border-[#1B365D] bg-[#1B365D]/[0.05] shadow-xs"
                          : "border-[#E4DDD2] bg-[#FAF7F2]/60 hover:border-[#1B365D]/40"
                      } ${item.id === "Villa / Duplex" ? "col-span-2" : ""}`}
                    >
                      <div>
                        <p className="text-sm font-bold text-[#1B365D]">{item.id}</p>
                        <p className="mt-0.5 text-[11px] text-[#475569]">{item.sub}</p>
                      </div>
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition ${
                          selected
                            ? "border-[#1B365D] bg-[#1B365D]"
                            : "border-[#C7BFB3] bg-white"
                        }`}
                      >
                        {selected && <span className="h-2 w-2 rounded-full bg-white" />}
                      </span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setStep(2)}
                className="group mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#1B365D] text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#11233E] active:scale-[0.98]"
              >
                Next
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </motion.div>
          )}

          {/* STEP 2: Choose Requirement */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ duration: 0.24, ease: "easeOut" }}
            >
              <h3 className="font-display text-xl font-extrabold text-[#1B365D]">
                Choose Your Requirement
              </h3>
              <p className="mt-1 text-xs text-[#475569]">
                Separate tracks for interiors, civil renovation, or turnkey construction.
              </p>

              <div className="mt-5 space-y-2.5">
                {SCOPES.map((item) => {
                  const Icon = item.icon;
                  const selected = scope === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setScope(item.id)}
                      className={`flex w-full items-center gap-3.5 rounded-2xl border p-4 text-left transition-all active:scale-[0.99] ${
                        selected
                          ? "border-[#1B365D] bg-[#1B365D]/[0.05] shadow-xs"
                          : "border-[#E4DDD2] bg-[#FAF7F2]/60 hover:border-[#1B365D]/40"
                      }`}
                    >
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                          selected
                            ? "border-[#1B365D] bg-[#1B365D] text-white"
                            : "border-[#E0D9CE] bg-white text-[#1B365D]"
                        }`}
                      >
                        <Icon className="h-4.5 w-4.5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold text-[#1B365D]">{item.title}</p>
                        <p className="mt-0.5 text-xs text-[#475569]">{item.desc}</p>
                      </div>
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                          selected
                            ? "border-[#1B365D] bg-[#1B365D]"
                            : "border-[#C7BFB3] bg-white"
                        }`}
                      >
                        {selected && <span className="h-2 w-2 rounded-full bg-white" />}
                      </span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setStep(3)}
                className="group mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#1B365D] text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#11233E] active:scale-[0.98]"
              >
                Next
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </motion.div>
          )}

          {/* STEP 3: Select Spaces (Multi-Select Icon Tiles) */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ duration: 0.24, ease: "easeOut" }}
            >
              <h3 className="font-display text-xl font-extrabold text-[#1B365D]">
                Select Interior Spaces
              </h3>
              <p className="mt-1 text-xs text-[#475569]">
                Pick all rooms you want included ({spaces.length} selected).
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {SPACES.map((item) => {
                  const Icon = item.icon;
                  const selected = spaces.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleSpace(item.id)}
                      className={`relative flex flex-col items-center justify-center gap-2 rounded-2xl border p-4 text-center transition-all active:scale-[0.97] ${
                        selected
                          ? "border-[#1B365D] bg-[#1B365D]/[0.06] text-[#1B365D] shadow-xs"
                          : "border-[#E4DDD2] bg-[#FAF7F2]/60 text-[#475569] hover:border-[#1B365D]/40"
                      }`}
                    >
                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
                          selected
                            ? "border-[#1B365D] bg-[#1B365D] text-white"
                            : "border-[#E0D9CE] bg-white text-[#C5A059]"
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="text-xs font-bold leading-tight">{item.label}</span>
                      {selected ? (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#D63B2F]">
                          <Check className="h-3 w-3" /> Selected
                        </span>
                      ) : (
                        <span className="text-[10px] text-[#64748B]">Tap to add</span>
                      )}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setStep(4)}
                className="group mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#1B365D] text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#11233E] active:scale-[0.98]"
              >
                Next
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </motion.div>
          )}

          {/* STEP 4: Budget & Possession Stage */}
          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ duration: 0.24, ease: "easeOut" }}
            >
              <h3 className="font-display text-xl font-extrabold text-[#1B365D]">
                Set Your Budget &amp; Timeline
              </h3>
              <p className="mt-1 text-xs text-[#475569]">
                Helps us suggest the right plywood, hardware, and finish tier.
              </p>

              <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {BUDGETS.map((b) => {
                  const active = budget === b;
                  return (
                    <button
                      key={b}
                      type="button"
                      onClick={() => setBudget(b)}
                      className={`rounded-2xl border px-3 py-3 text-center transition-all active:scale-[0.98] ${
                        active
                          ? "border-[#1B365D] bg-[#1B365D] text-white shadow-xs"
                          : "border-[#E4DDD2] bg-[#FAF7F2]/60 text-[#1B365D] hover:border-[#1B365D]/45"
                      }`}
                    >
                      <span
                        className={`block text-[10px] font-bold uppercase ${
                          active ? "text-[#F5D692]" : "text-[#C5A059]"
                        }`}
                      >
                        ₹ Budget
                      </span>
                      <span className="mt-0.5 block text-xs font-bold">{b}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5">
                <p className="text-xs font-bold text-[#1B365D]">Handover / Possession Stage</p>
                <div className="no-scrollbar mt-2 inline-flex w-fit max-w-full overflow-x-auto rounded-full border border-[#1B365D]/10 bg-[#F1ECE3] p-1">
                  {POSSESSION.map((p) => {
                    const active = possession === p;
                    return (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setPossession(p)}
                        className={`relative h-9 shrink-0 whitespace-nowrap rounded-full px-4 text-xs font-semibold transition ${
                          active ? "text-white" : "text-[#1B365D]/75 hover:text-[#1B365D]"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="wizardPossessionPill"
                            transition={{ type: "spring", stiffness: 420, damping: 34 }}
                            className="absolute inset-0 rounded-full bg-[#1B365D] shadow-xs"
                          />
                        )}
                        <span className="relative z-10">{p}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setStep(5)}
                className="group mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#1B365D] text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#11233E] active:scale-[0.98]"
              >
                <Sparkles className="h-4 w-4 text-[#F5D692]" />
                Generate My Estimate
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </motion.div>
          )}

          {/* STEP 5: Instant Rolling Estimate Range + WhatsApp BOQ Form */}
          {step === 5 && (
            <motion.div
              key="step5"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Crisp Navy Estimate Banner (High Contrast) */}
              <div className="rounded-2xl bg-[#1B365D] p-5 text-center text-white shadow-sm">
                <p className="text-[11px] font-bold tracking-wider text-[#F5D692] uppercase">
                  {isCalculating
                    ? "Calculating room-wise estimate..."
                    : `${homeType} · ${scopeTitle}`}
                </p>
                <p className="mt-1.5 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                  ₹{rollingLow.toFixed(1)}L – ₹{rollingHigh.toFixed(1)}L
                </p>
                <p className="mt-1 text-xs text-white/75">
                  Indicative Bengaluru range for {selectedSpaceNames}
                </p>
              </div>

              {submitted ? (
                <div className="py-6 text-center">
                  <CheckCircle2 className="mx-auto h-11 w-11 text-[#1F7A4D]" />
                  <h4 className="mt-3 font-display text-xl font-bold text-[#1B365D]">
                    Your BOQ summary is ready!
                  </h4>
                  <p className="mt-1.5 text-sm text-[#475569]">
                    Tap below to send these exact details to Nagaraj on WhatsApp for a room-wise quote.
                  </p>
                  <div className="mt-5 flex flex-wrap justify-center gap-3">
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center gap-2 rounded-full bg-[#25D366] px-6 text-sm font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#1B365D]"
                    >
                      <WhatsAppSvg className="h-4.5 w-4.5" />
                      Send on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="inline-flex h-11 items-center rounded-full border border-[#1B365D]/20 px-5 text-sm font-semibold text-[#1B365D]"
                    >
                      Edit Details
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
                  <p className="text-center text-xs font-semibold text-[#475569]">
                    Get the detailed room-wise BOQ &amp; 3D concepts directly on WhatsApp:
                  </p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name *"
                      className="w-full rounded-xl border border-[#D8D1C6] bg-[#FAF7F2] px-4 py-2.5 text-sm text-[#1B2028] placeholder:text-[#64748B] outline-none focus-visible:border-[#1B365D] focus-visible:ring-2 focus-visible:ring-[#1B365D]/30"
                    />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="WhatsApp / Mobile (10 digits) *"
                      className="w-full rounded-xl border border-[#D8D1C6] bg-[#FAF7F2] px-4 py-2.5 text-sm text-[#1B2028] placeholder:text-[#64748B] outline-none focus-visible:border-[#1B365D] focus-visible:ring-2 focus-visible:ring-[#1B365D]/30"
                    />
                  </div>
                  {phoneError && (
                    <p className="text-xs font-medium text-[#D63B2F]">{phoneError}</p>
                  )}
                  <input
                    type="text"
                    value={society}
                    onChange={(e) => setSociety(e.target.value)}
                    placeholder="Apartment / Locality (e.g. Brigade Seven Gardens, JP Nagar)"
                    className="w-full rounded-xl border border-[#D8D1C6] bg-[#FAF7F2] px-4 py-2.5 text-sm text-[#1B2028] placeholder:text-[#64748B] outline-none focus-visible:border-[#1B365D] focus-visible:ring-2 focus-visible:ring-[#1B365D]/30"
                  />

                  <button
                    type="submit"
                    className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#1B365D] px-6 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#11233E] active:scale-[0.98]"
                  >
                    <WhatsAppSvg className="h-4.5 w-4.5 text-[#25D366]" />
                    Get Room-Wise BOQ on WhatsApp
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>

                  <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 pt-2 text-[11px] font-semibold text-[#475569]">
                    <span className="inline-flex items-center gap-1">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#1B365D]" />
                      10-Yr Warranty
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Hammer className="h-3.5 w-3.5 text-[#1B365D]" />
                      Transparent BOQ
                    </span>
                    <span>Direct Supervision by Nagaraj</span>
                  </div>
                </form>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
