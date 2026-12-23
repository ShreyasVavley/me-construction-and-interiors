"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { MapPin, Phone } from "lucide-react";
import { EstimateWizard } from "@/components/EstimateWizard";
import { InstagramIcon, WhatsAppIcon } from "@/components/SocialIcons";
import { SITE_CONFIG } from "@/lib/siteData";

export function QuoteView() {
  const searchParams = useSearchParams();
  const initialConfig = searchParams.get("config") ?? "";
  const initialBhk = searchParams.get("bhk") ?? "";

  const [presetLook, setPresetLook] = useState(initialConfig);

  return (
    <section className="w-full px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <span className="inline-flex h-7 items-center gap-1.5 rounded-full bg-[#061E49]/8 px-3 text-[11px] font-bold tracking-wide text-[#91472E] uppercase">
            Get Your Quote
          </span>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#061E49] sm:text-4xl">
            Planning a 2, 3, or 4 BHK in Bengaluru?
          </h1>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-[#53647A]">
            Share your floor plan or apartment details. We&apos;ll walk through your requirements and send a custom room-wise quote on WhatsApp—no pushy sales calls.
          </p>

          <div className="mt-8 space-y-4 rounded-3xl border border-[#E5D6C4] bg-white p-6">
            <h2 className="font-display text-base font-bold text-[#061E49]">
              Direct Contact &amp; Service Areas
            </h2>
            <div className="space-y-3 text-sm text-[#53647A]">
              <a
                href={SITE_CONFIG.buildTelUrl()}
                className="flex items-center gap-2.5 font-semibold text-[#061E49] hover:underline"
              >
                <Phone className="h-4 w-4 text-[#91472E]" />
                {SITE_CONFIG.phoneDisplay}
              </a>
              <a
                href="https://wa.me/91XXXXXXXXXX?text=Hi%20Nagaraj%2C%20I%27d%20like%20a%20custom%20quote%20for%20my%20home%20interiors."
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
                className="flex items-center gap-2.5 font-semibold text-[#061E49] hover:text-[#91472E]"
              >
                <InstagramIcon className="h-4 w-4" />
                {SITE_CONFIG.instagramHandle}
              </a>
              <p className="flex items-start gap-2.5 border-t border-[#EFEAE2] pt-2 text-xs leading-relaxed">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#91472E]" />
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
          onClearPreset={() => setPresetLook("")}
        />
      </div>
    </section>
  );
}
