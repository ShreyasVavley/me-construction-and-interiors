"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import { ArrowRight, Menu, Phone, X } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { ScrollProgressRuler } from "@/components/ScrollProgressRuler";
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

const GMAIL_COMPOSE_URL =
  "https://mail.google.com/mail/?view=cm&fs=1&to=meconstructionandinteriors@gmail.com";

const footerGridVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const footerColVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#061E49]/30 focus-visible:ring-offset-2";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen w-full flex-col overflow-x-clip bg-[#FEFAF7] pb-20 text-[#1B2028] md:pb-0">
        {/* Global Architectural Scroll Progress Ruler */}
        <ScrollProgressRuler />

        {/* Shared Sticky Header */}
        <header className="sticky top-0 z-50 w-full border-b border-[#E5D6C4]/90 bg-[#FEFAF7]/95 backdrop-blur-md">
          <div className="flex w-full items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
            <Link href="/" className={`flex shrink-0 items-center rounded-lg py-0.5 ${FOCUS_RING}`} aria-label="ME Construction & Interiors — Home">
              {/* Mobile: official 'me' wordmark (min 48px wide per brand guide); Desktop: full logo */}
              <BrandLogo variant="mark" theme="navy" height={28} className="sm:hidden" />
              <BrandLogo variant="full" theme="navy" height={48} className="hidden sm:block" />
            </Link>

            <nav className="hidden items-center gap-6 lg:flex">
              {NAV_LINKS.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative whitespace-nowrap rounded-md px-1.5 py-1 text-[15px] font-medium transition-colors ${FOCUS_RING} ${
                      active
                        ? "text-[#061E49]"
                        : "text-[#53647A] hover:text-[#061E49]"
                    }`}
                  >
                    {item.label}
                    {active && (
                      <motion.span
                        layoutId="headerActiveNav"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        className="absolute right-1.5 -bottom-0.5 left-1.5 h-[2px] rounded-full bg-[#91472E]"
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
                className={`inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D8D1C6] bg-white text-[#061E49] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#061E49] active:scale-[0.97] ${FOCUS_RING}`}
                aria-label="Instagram"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <Link
                href="/quote"
                className={`group inline-flex h-10 whitespace-nowrap items-center gap-2 rounded-full bg-[#061E49] px-5 text-sm font-semibold text-white shadow-[0_8px_20px_-10px_rgba(27,54,93,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#041432] active:scale-[0.98] ${FOCUS_RING}`}
              >
                Get a Free Quote
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#D8D1C6] bg-white text-[#061E49] transition active:scale-[0.97] md:hidden ${FOCUS_RING}`}
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="border-t border-[#E5D6C4] bg-white px-6 py-4 md:hidden">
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
                          ? "bg-[#061E49] text-white"
                          : "text-[#061E49] hover:bg-[#FEFAF7]"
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

        {/* Shared 4-Column Professional Footer with Architectural Motion */}
        <footer className="relative w-full bg-[#F4EFE6]">
          {/* Animated left-to-right top divider line */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "left" }}
            className="h-[1px] w-full bg-[#061E49]/15"
          />

          <div className="w-full px-4 py-14 sm:px-6 lg:px-8">
            <motion.div
              variants={footerGridVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12"
            >
              {/* Column 1: Brand */}
              <motion.div variants={footerColVariants} className="lg:col-span-4">
                <Link href="/" className={`inline-flex items-center rounded-lg ${FOCUS_RING}`} aria-label="ME Construction & Interiors">
                  <BrandLogo variant="full" theme="navy" height={58} />
                </Link>
                <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#53647A]">
                  Civil work, modular kitchens, and complete home interiors across Bengaluru. Supervised directly on-site by Nagaraj.
                </p>
                <div className="mt-5 flex items-center gap-3">
                  <motion.a
                    whileHover={{ y: -2, scale: 1.06 }}
                    transition={{ type: "spring", stiffness: 420, damping: 24 }}
                    href={SITE_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#061E49]/15 bg-white text-[#061E49] transition-colors hover:border-[#061E49] hover:bg-[#061E49] hover:text-white ${FOCUS_RING}`}
                  >
                    <InstagramIcon className="h-4 w-4" />
                  </motion.a>
                  <motion.a
                    whileHover={{ y: -2, scale: 1.06 }}
                    transition={{ type: "spring", stiffness: 420, damping: 24 }}
                    href={WA_DEFAULT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#25D366]/30 bg-[#25D366] text-white transition-colors hover:border-[#061E49] hover:bg-[#061E49] ${FOCUS_RING}`}
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                  </motion.a>
                </div>
              </motion.div>

              {/* Column 2: Explore */}
              <motion.div variants={footerColVariants} className="lg:col-span-2">
                <h3 className="font-display text-xs font-extrabold tracking-wider text-[#061E49] uppercase">
                  Explore
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm font-medium text-[#53647A]">
                  {NAV_LINKS.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={`inline-block transition-all duration-200 hover:translate-x-1 hover:text-[#061E49] ${FOCUS_RING}`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Column 3: Services */}
              <motion.div variants={footerColVariants} className="lg:col-span-2">
                <h3 className="font-display text-xs font-extrabold tracking-wider text-[#061E49] uppercase">
                  Services
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm font-medium text-[#53647A]">
                  {[
                    "Modular Kitchens",
                    "Wardrobes & Lofts",
                    "TV & Entertainment Units",
                    "False Ceilings & POP",
                    "Civil & Prep Work",
                  ].map((item) => (
                    <li key={item}>
                      <Link
                        href="/services"
                        className={`inline-block transition-all duration-200 hover:translate-x-1 hover:text-[#061E49] ${FOCUS_RING}`}
                      >
                        {item}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Column 4: Contact & Areas (wider so Gmail fits on one crisp line) */}
              <motion.div variants={footerColVariants} className="lg:col-span-4">
                <h3 className="font-display text-xs font-extrabold tracking-wider text-[#061E49] uppercase">
                  Contact &amp; Areas
                </h3>
                <div className="mt-4 space-y-2.5 text-sm font-medium text-[#53647A]">
                  <a
                    href={SITE_CONFIG.buildTelUrl()}
                    className={`flex items-center gap-2 transition-colors hover:text-[#061E49] ${FOCUS_RING}`}
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#061E49]" />
                    <span>{SITE_CONFIG.phoneDisplay}</span>
                  </a>
                  <a
                    href={WA_DEFAULT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-2 font-semibold text-[#1F7A4D] transition-colors hover:text-[#061E49] ${FOCUS_RING}`}
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#25D366]" />
                    <span>Chat on WhatsApp</span>
                  </a>
                  <a
                    href={GMAIL_COMPOSE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-block whitespace-nowrap text-[13px] transition-colors hover:text-[#061E49] hover:underline ${FOCUS_RING}`}
                  >
                    {SITE_CONFIG.emailDisplay}
                  </a>
                  <p className="pt-1 text-xs leading-relaxed text-[#53647A]">
                    South Bengaluru — Kanakapura Road, Banashankari, JP Nagar, Whitefield, Vijayanagar &amp; nearby areas.
                  </p>
                </div>

                <div className="mt-5 border-t border-[#061E49]/10 pt-4">
                  <Link
                    href="/quote"
                    className={`group inline-flex items-center gap-1.5 text-sm font-bold text-[#061E49] transition-colors hover:text-[#91472E] ${FOCUS_RING}`}
                  >
                    Get a Free Quote
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.div>
            </motion.div>

            {/* Bottom Bar — Copyright Left Only */}
            <div className="mt-10 flex items-center justify-start border-t border-[#061E49]/10 pt-6 text-xs text-[#061E49]/65 md:pr-20">
              <span>© 2026 ME Construction &amp; Interiors. All rights reserved.</span>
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
            className={`group relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-all duration-200 hover:scale-105 hover:bg-[#061E49] active:scale-[0.97] ${FOCUS_RING}`}
          >
            <WhatsAppIcon className="h-7 w-7" />
            <span className="pointer-events-none absolute right-full mr-3 w-max rounded-lg bg-[#061E49] px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100">
              Share floor plan on WhatsApp
            </span>
          </a>
        </div>

        {/* Mobile Sticky Bottom CTA Bar (< md) */}
        <div className="fixed right-0 bottom-0 left-0 z-50 grid grid-cols-3 border-t border-[#061E49]/10 bg-[#FEFAF7]/95 px-2 py-2 backdrop-blur-md md:hidden">
          <a
            href={SITE_CONFIG.buildTelUrl()}
            className="flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[11px] font-bold text-[#061E49] active:bg-[#061E49]/5"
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
            className="flex flex-col items-center justify-center gap-0.5 rounded-xl bg-[#061E49] py-1.5 text-[11px] font-bold text-white active:bg-[#041432]"
          >
            <ArrowRight className="h-4 w-4" />
            Get Quote
          </Link>
        </div>
      </div>
    </MotionConfig>
  );
}
