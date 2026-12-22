"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import { ArrowRight, Menu, Phone, X } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { InstagramIcon, WhatsAppIcon } from "@/components/SocialIcons";
import { SITE_CONFIG } from "@/lib/siteData";

const NAV_LINKS = [
  { label: "3D Studio", href: "/3d-studio" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "How We Work", href: "/process" },
  { label: "Reviews", href: "/reviews" },
];

const WA_DEFAULT_URL =
  "https://wa.me/91XXXXXXXXXX?text=Hi%20Nagaraj%2C%20I%27d%20like%20an%20estimate%20for%20my%20home%20interiors.";

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B365D]/30 focus-visible:ring-offset-2";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen w-full flex-col overflow-x-clip bg-[#FAF7F2] pb-20 text-[#1B2028] md:pb-0">
        {/* Shared Sticky Header */}
        <header className="sticky top-0 z-50 w-full border-b border-[#E7E1D8]/90 bg-[#FAF7F2]/95 backdrop-blur-md">
          <div className="flex w-full items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
            <Link href="/" className={`flex shrink-0 items-center gap-3 rounded-lg ${FOCUS_RING}`}>
              <BrandLogo size={42} />
              <div className="leading-tight">
                <span className="block font-display text-sm font-extrabold tracking-tight text-[#1B365D] sm:text-base">
                  ME CONSTRUCTION
                </span>
                <span className="block text-[11px] font-semibold tracking-wider text-[#475569] uppercase">
                  &amp; INTERIORS · BENGALURU
                </span>
              </div>
            </Link>

            <nav className="hidden items-center gap-6 lg:flex">
              {NAV_LINKS.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative whitespace-nowrap rounded-md px-1.5 py-1 text-sm font-semibold transition-colors ${FOCUS_RING} ${
                      active
                        ? "text-[#1B365D]"
                        : "text-[#475569] hover:text-[#1B365D]"
                    }`}
                  >
                    {item.label}
                    {active && (
                      <motion.span
                        layoutId="headerActiveNav"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        className="absolute right-1.5 -bottom-0.5 left-1.5 h-[2px] rounded-full bg-[#D63B2F]"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="hidden items-center gap-3 md:flex">
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D8D1C6] bg-white text-[#1B365D] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1B365D] active:scale-[0.97] ${FOCUS_RING}`}
                aria-label="Instagram"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <Link
                href="/quote"
                className={`group inline-flex h-10 whitespace-nowrap items-center gap-2 rounded-full bg-[#1B365D] px-5 text-sm font-semibold text-white shadow-[0_8px_20px_-10px_rgba(27,54,93,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#11233E] active:scale-[0.98] ${FOCUS_RING}`}
              >
                Get a Free Quote
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#D8D1C6] bg-white text-[#1B365D] transition active:scale-[0.97] md:hidden ${FOCUS_RING}`}
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="border-t border-[#E7E1D8] bg-white px-6 py-4 md:hidden">
              <div className="flex flex-col gap-1.5">
                {[
                  { label: "Home", href: "/" },
                  ...NAV_LINKS,
                  { label: "Get a Free Quote", href: "/quote" },
                ].map((item) => {
                  const active = isActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`rounded-xl px-3.5 py-2.5 text-sm font-semibold ${
                        active
                          ? "bg-[#1B365D] text-white"
                          : "text-[#1B365D] hover:bg-[#FAF7F2]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </header>

        {/* Page Content */}
        <main className="flex-1 w-full">{children}</main>

        {/* Shared 4-Column Professional Footer */}
        <footer className="w-full border-t border-[#1B365D]/10 bg-[#F4EFE6]">
          <div className="w-full px-4 py-14 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <Link href="/" className={`inline-flex items-center gap-3 rounded-lg ${FOCUS_RING}`}>
                  <BrandLogo size={46} />
                  <div className="leading-tight">
                    <span className="block font-display text-base font-extrabold tracking-tight text-[#1B365D]">
                      ME Construction &amp; Interiors
                    </span>
                    <span className="block text-[11px] font-semibold tracking-wider text-[#475569] uppercase">
                      Bengaluru
                    </span>
                  </div>
                </Link>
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
                    href={WA_DEFAULT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#25D366]/30 bg-[#25D366] text-white transition-all hover:-translate-y-0.5 hover:border-[#1B365D] hover:bg-[#1B365D] ${FOCUS_RING}`}
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-2">
                <h3 className="font-display text-xs font-extrabold tracking-wider text-[#1B365D] uppercase">
                  Explore
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm font-medium text-[#475569]">
                  {NAV_LINKS.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className={`transition-colors hover:text-[#1B365D] ${FOCUS_RING}`}>
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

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
                      <Link href="/services" className={`transition-colors hover:text-[#1B365D] ${FOCUS_RING}`}>
                        {item}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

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
                    href={WA_DEFAULT_URL}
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
                  <Link
                    href="/quote"
                    className={`group inline-flex items-center gap-1.5 text-sm font-bold text-[#1B365D] transition-colors hover:text-[#D63B2F] ${FOCUS_RING}`}
                  >
                    Get a Free Quote
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-[#1B365D]/10 pt-6 text-xs text-[#1B365D]/60 sm:flex-row">
              <span>© 2026 ME Construction &amp; Interiors. All rights reserved.</span>
              <span>Bengaluru, Karnataka · Pin 560016</span>
            </div>
          </div>
        </footer>

        {/* Desktop Persistent Official Circular Floating WhatsApp Button */}
        <div className="fixed right-6 bottom-6 z-50 hidden md:block">
          <a
            href={WA_DEFAULT_URL}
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
            href={WA_DEFAULT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[11px] font-bold text-[#1F7A4D] active:bg-[#1F7A4D]/10"
          >
            <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
            WhatsApp
          </a>
          <Link
            href="/quote"
            className="flex flex-col items-center justify-center gap-0.5 rounded-xl bg-[#1B365D] py-1.5 text-[11px] font-bold text-white active:bg-[#11233E]"
          >
            <ArrowRight className="h-4 w-4" />
            Get Quote
          </Link>
        </div>
      </div>
    </MotionConfig>
  );
}
