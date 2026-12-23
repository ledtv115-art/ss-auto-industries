"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X, ArrowUpRight } from "lucide-react";
import { COMPANY, NAV_LINKS } from "@/data/site";
import { BrandLogo } from "./BrandLogo";
import { INDUSTRIAL_EASE } from "./MotionPrimitives";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? "nav-glass border-b border-steel-400/15 py-3 shadow-lg"
            : "bg-gradient-to-b from-navy-950/90 via-navy-950/55 to-transparent py-5"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <a href="#top" aria-label="SS Auto Industries home" className="shrink-0">
            <BrandLogo variant="dark" />
          </a>

          {/* Desktop nav */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative text-sm font-medium text-steel-200 hover:text-white transition-colors py-1 group"
              >
                {link.label}
                <span className="absolute left-0 bottom-0 h-[2px] w-0 bg-accent-500 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Desktop actions */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={`tel:${COMPANY.phoneRaw}`}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-mono font-medium text-steel-200 hover:text-white border border-steel-400/25 hover:border-steel-300/50 rounded-md transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-accent-400" />
              {COMPANY.phoneDisplay}
            </a>
            <a
              href="#enquiry"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-white bg-accent-500 hover:bg-accent-600 rounded-md transition-all shadow-glow-accent"
            >
              Get a Quote
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          {/* Mobile toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href={`tel:${COMPANY.phoneRaw}`}
              aria-label="Call SS Auto Industries"
              className="inline-flex items-center justify-center h-10 w-10 rounded-md bg-accent-500 text-white"
            >
              <Phone className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="inline-flex items-center justify-center h-10 w-10 rounded-md border border-steel-400/30 text-white bg-navy-900/70"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 lg:hidden bg-navy-950/95 backdrop-blur-lg pt-24 px-6 pb-8 flex flex-col justify-between"
          >
            <nav className="flex flex-col divide-y divide-steel-400/15">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05, ease: INDUSTRIAL_EASE }}
                  className="py-4 font-display text-3xl font-bold uppercase tracking-wide text-white hover:text-accent-400 transition-colors flex items-center justify-between"
                >
                  {link.label}
                  <ArrowUpRight className="h-5 w-5 text-steel-400" />
                </motion.a>
              ))}
            </nav>

            <div className="space-y-3 pt-6 border-t border-steel-400/20">
              <p className="font-mono text-xs uppercase tracking-widest text-steel-400">
                {COMPANY.addressLine1}, {COMPANY.addressLine2}
              </p>
              <a
                href={`tel:${COMPANY.phoneRaw}`}
                className="flex w-full items-center justify-center gap-2 py-3.5 rounded-md border border-steel-300/30 text-white font-semibold"
              >
                <Phone className="h-4 w-4 text-accent-400" />
                Call {COMPANY.phoneDisplay}
              </a>
              <a
                href="#enquiry"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 py-3.5 rounded-md bg-accent-500 hover:bg-accent-600 text-white font-semibold"
              >
                Get a Quote
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
