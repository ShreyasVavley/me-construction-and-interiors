"use client";

import Link from "next/link";
import { ArrowRight, ExternalLink, Play, Quote } from "lucide-react";
import { SITE_CONFIG, TESTIMONIALS } from "@/lib/siteData";

const WALKTHROUGH_REELS = [
  {
    code: "DgKNGA9yv3v",
    title: "Client Appreciation & #Interiorsbynagaraj",
    meta: "836 views · Nov 2026",
  },
  {
    code: "Ddg_l6lyNIH",
    title: "Homeowner Review & Walkthrough",
    meta: "616 views · Sep 2026",
  },
  {
    code: "Dc2d-ytsehi",
    title: "Brigade Seven Gardens Full Tour",
    meta: "895 views · Sep 2026",
  },
  {
    code: "DbLsJrBsYSw",
    title: "Top-Viewed 2 BHK Interior Tour",
    meta: "2,433 views · Jul 2026",
  },
];

export function ReviewsView() {
  return (
    <section className="w-full px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="max-w-2xl">
        <span className="inline-flex h-7 items-center rounded-full bg-[#1B365D]/8 px-3 text-[11px] font-bold tracking-wide text-[#D63B2F] uppercase">
          Client Reviews
        </span>
        <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#1B365D] sm:text-4xl">
          What Bengaluru homeowners say.
        </h1>
        <p className="mt-2.5 text-base leading-relaxed text-[#475569]">
          Verified feedback and recorded walkthrough reels from apartments across South Bengaluru.
        </p>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {TESTIMONIALS.map((t) => (
          <article
            key={t.author}
            className="flex flex-col justify-between rounded-3xl border border-[#E7E1D8] bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1B365D]/35 hover:shadow-md"
          >
            <div>
              <div className="flex items-start justify-between gap-4">
                <Quote className="h-6 w-6 text-[#C5A059]" />
                <span className="rounded-full bg-[#FAF7F2] px-3 py-1 text-[10px] font-bold text-[#1B365D]">
                  {t.type} · {t.date}
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#1B2028]">{t.quote}</p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-[#E7E1D8] pt-4">
              <div>
                <p className="text-sm font-bold text-[#1B365D]">{t.author}</p>
                <p className="text-xs text-[#475569]">{t.project}</p>
              </div>
              {t.postCode && (
                <a
                  href={`https://www.instagram.com/p/${t.postCode}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#D63B2F] hover:underline"
                >
                  Watch Reel
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

      {/* Walkthrough Reels Grid */}
      <div className="mt-14">
        <h2 className="font-display text-2xl font-extrabold text-[#1B365D]">
          Instagram Walkthrough Reels
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WALKTHROUGH_REELS.map((reel) => (
            <a
              key={reel.code}
              href={`https://www.instagram.com/reel/${reel.code}/`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-2xl border border-[#E7E1D8] bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-[#1B365D]/40 hover:shadow-sm"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1B365D]/8 text-[#1B365D] transition group-hover:bg-[#1B365D] group-hover:text-white">
                <Play className="h-4 w-4 fill-current" />
              </div>
              <div className="mt-4">
                <p className="text-sm font-bold text-[#1B365D]">{reel.title}</p>
                <p className="mt-1 text-xs text-[#475569]">{reel.meta}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#D63B2F]">
                Watch on Instagram
                <ExternalLink className="h-3 w-3" />
              </span>
            </a>
          ))}
        </div>
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[#1B365D]/12 bg-[#FAF7F2] p-7">
        <div>
          <h3 className="font-display text-xl font-bold text-[#1B365D]">
            Ready to start your home interiors?
          </h3>
          <p className="mt-1 text-sm text-[#475569]">
            Follow {SITE_CONFIG.instagramHandle} or request your free estimate.
          </p>
        </div>
        <Link
          href="/quote"
          className="group inline-flex h-11 items-center gap-2 rounded-full bg-[#1B365D] px-6 text-sm font-semibold text-white transition hover:bg-[#11233E]"
        >
          Get a Free Quote
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  );
}
