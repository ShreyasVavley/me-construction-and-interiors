"use client";

import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { InstagramIcon } from "@/components/SocialIcons";
import { SITE_CONFIG } from "@/lib/siteData";

export function ProcessView() {
  return (
    <div className="w-full">
      <section className="arch-grid w-full border-b border-[#E5D6C4] bg-[#F3EFE8] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="max-w-2xl">
          <span className="inline-flex h-7 items-center rounded-full bg-white px-3 text-[11px] font-bold tracking-wide text-[#91472E] uppercase border border-[#E5D6C4]">
            Process
          </span>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#061E49] sm:text-4xl">
            How we work.
          </h1>
          <p className="mt-2.5 text-base leading-relaxed text-[#53647A]">
            Straightforward steps from first site visit to handover—no vague timelines.
          </p>
        </div>

        <ProcessTimeline />
      </section>

      {/* Led by Nagaraj — Direct Supervision */}
      <section className="w-full px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-8 rounded-3xl border border-[#E5D6C4] bg-white p-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:p-10">
          <div>
            <span className="inline-flex h-7 items-center gap-1.5 rounded-full bg-[#061E49]/8 px-3 text-[11px] font-bold tracking-wide text-[#061E49] uppercase">
              <ShieldCheck className="h-3.5 w-3.5 text-[#91472E]" />
              Direct Supervision
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-[#061E49]">
              Led by {SITE_CONFIG.founder}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#334155]">
              Known to clients through{" "}
              <strong className="font-bold text-[#061E49]">#Interiorsbynagaraj</strong>,
              ME Construction &amp; Interiors stays hands-on from the first measurement
              visit to the final handover across Bengaluru apartments—no middlemen, no
              shifting contractors mid-project.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/quote"
                className="group inline-flex h-11 items-center gap-2 rounded-full bg-[#061E49] px-6 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#041432]"
              >
                Book a Site Visit
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/reviews"
                className="inline-flex h-11 items-center rounded-full border border-[#061E49]/25 px-6 text-sm font-semibold text-[#061E49] hover:border-[#061E49]"
              >
                Read Client Reviews
              </Link>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-[#061E49]/10 bg-[#FEFAF7] p-6">
            <BrandLogo variant="badge" height={58} />
            <div>
              <p className="font-display text-base font-bold text-[#061E49]">
                {SITE_CONFIG.brandName}
              </p>
              <p className="mt-0.5 text-xs text-[#53647A]">
                South Bengaluru · Pin 560016
              </p>
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-[#91472E] hover:underline"
              >
                <InstagramIcon className="h-3.5 w-3.5" />
                {SITE_CONFIG.instagramHandle}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
