"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { MapPin, Phone } from "lucide-react";
import { EstimateWizard } from "@/components/EstimateWizard";
import { InstagramIcon, WhatsAppIcon } from "@/components/SocialIcons";
import { SITE_CONFIG } from "@/lib/siteData";

export function QuoteView() {
  const searchParams = useSearchParams();
  const initialConfig = searchParams.get("config") ?? searchParams.get("tier") ?? "";
  const initialBhk = searchParams.get("bhk") ?? "";
  const initialBudget = searchParams.get("budget") ?? "";

  const [presetLook, setPresetLook] = useState(initialConfig);

  return (
    <section className="w-full px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <span className="inline-flex h-7 items-center gap-1.5 rounded-full bg-[#1B365D]/8 px-3 text-[11px] font-bold tracking-wide text-[#D63B2F] uppercase">
            Get Your Quote
          </span>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#1B365D] sm:text-4xl">
            Planning a 2, 3, or 4 BHK in Bengaluru?
          </h1>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-[#475569]">
            Share your floor plan or apartment details. We&apos;ll walk through your requirements and send a straightforward room-wise estimate—no pushy sales calls.
          </p>

          <div className="mt-8 space-y-4 rounded-3xl border border-[#E7E1D8] bg-white p-6">
            <h2 className="font-display text-base font-bold text-[#1B365D]">
              Direct Contact &amp; Service Areas
            </h2>
            <div className="space-y-3 text-sm text-[#475569]">
              <a
                href={SITE_CONFIG.buildTelUrl()}
                className="flex items-center gap-2.5 font-semibold text-[#1B365D] hover:underline"
              >
                <Phone className="h-4 w-4 text-[#D63B2F]" />
                {SITE_CONFIG.phoneDisplay}
              </a>
              <a
                href="https://wa.me/91XXXXXXXXXX?text=Hi%20Nagaraj%2C%20I%27d%20like%20an%20estimate%20for%20my%20home%20interiors."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 font-semibold text-[#1F7A4D] hover:underline"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                Chat directly on WhatsApp
              </a>
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 font-semibold text-[#1B365D] hover:text-[#D63B2F]"
              >
                <InstagramIcon className="h-4 w-4" />
                {SITE_CONFIG.instagramHandle}
              </a>
              <p className="flex items-start gap-2.5 pt-2 border-t border-[#EFEAE2] text-xs leading-relaxed">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D63B2F]" />
                <span>
                  South Bengaluru — Kanakapura Road, Banashankari, JP Nagar, Whitefield, Vijayanagar &amp; nearby areas (Pin 560016).
                </span>
              </p>
            </div>
          </div>
        </div>

        <EstimateWizard
          presetLook={presetLook}
          presetBhk={initialBhk}
          presetBudget={initialBudget}
          onClearPreset={() => setPresetLook("")}
        />
      </div>
    </section>
  );
}
