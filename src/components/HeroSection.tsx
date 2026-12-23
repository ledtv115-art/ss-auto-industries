"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Phone, ShieldCheck, Wrench, Layers } from "lucide-react";
import { COMPANY } from "@/data/site";
import { INDUSTRIAL_EASE } from "./MotionPrimitives";

const HERO_PILLARS = [
  {
    icon: ShieldCheck,
    label: "Quality Focus",
    value: "Stage-wise inspection",
  },
  {
    icon: Wrench,
    label: "Core Scope",
    value: "Tractor & Agri Parts",
  },
  {
    icon: Layers,
    label: "Supply Model",
    value: "OEM · Dealers · Bulk",
  },
];

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] flex flex-col justify-between bg-navy-950 text-white overflow-hidden pt-28 pb-10"
    >
      {/* Full-bleed background CNC manufacturing photograph */}
      <motion.div
        initial={{ scale: 1.07, opacity: 0.7 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.25, ease: INDUSTRIAL_EASE }}
        className="absolute inset-0"
      >
        <Image
          src="/images/cnc-hero.jpg"
          alt="Precision CNC machining of a steel tractor component at SS Auto Industries"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* Directional navy gradient overlays for crisp legibility */}
      <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-950/80 to-navy-950/45" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-navy-950/55" />

      {/* Subtle blueprint grid overlay */}
      <div
        className="absolute inset-0 bg-grid-steel bg-grid opacity-30 pointer-events-none"
        aria-hidden="true"
      />

      {/* Decorative orange vertical rail */}
      <div
        className="hidden lg:block absolute left-0 top-1/4 h-44 w-1 bg-gradient-to-b from-transparent via-accent-500 to-transparent"
        aria-hidden="true"
      />

      {/* Main hero content */}
      <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 my-auto py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left column: Headline & CTAs */}
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: INDUSTRIAL_EASE }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-navy-900/80 border border-steel-400/30 backdrop-blur-sm mb-6"
            >
              <span className="h-2 w-2 rounded-full bg-accent-500 animate-pulse" />
              <span className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em] text-steel-200">
                {COMPANY.name} · Industrial Area C, Ludhiana
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.1, ease: INDUSTRIAL_EASE }}
              className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-extrabold uppercase tracking-tight leading-[0.94] text-white"
            >
              Precision Tractor Parts.{" "}
              <span className="block metallic-text mt-1">
                Trusted Engineering.
              </span>
            </motion.h1>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.3, ease: INDUSTRIAL_EASE }}
              className="h-[2px] w-36 industrial-divider mt-7 mb-6 origin-left"
            />

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.25, ease: INDUSTRIAL_EASE }}
              className="text-base sm:text-lg lg:text-xl text-steel-200 max-w-2xl leading-relaxed"
            >
              {COMPANY.heroSubheadline}
            </motion.p>

            {/* Primary CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.35, ease: INDUSTRIAL_EASE }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href="#enquiry"
                className="group inline-flex items-center gap-2.5 px-7 py-4 rounded-md bg-accent-500 hover:bg-accent-600 text-white font-semibold text-sm sm:text-base tracking-wide transition-all shadow-glow-accent"
              >
                Get a Quote
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href={`tel:${COMPANY.phoneRaw}`}
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-md bg-navy-900/75 hover:bg-navy-800 border border-steel-300/35 hover:border-white/60 text-white font-semibold text-sm sm:text-base tracking-wide backdrop-blur-sm transition-all"
              >
                <Phone className="h-4 w-4 text-accent-400" />
                Call Now
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-6 flex items-center gap-2 text-xs sm:text-sm text-steel-300"
            >
              <MapPin className="h-4 w-4 text-accent-400 shrink-0" />
              <span>{COMPANY.fullAddress}</span>
            </motion.div>
          </div>

          {/* Right column: Floating industrial component inset card */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.35, ease: INDUSTRIAL_EASE }}
            className="hidden lg:block lg:col-span-4"
          >
            <div className="relative rounded-xl border border-steel-300/20 bg-navy-900/70 p-3 backdrop-blur-md shadow-industrial">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg">
                <Image
                  src="/images/gears-assorted.jpg"
                  alt="Precision machined steel tractor transmission gears"
                  fill
                  sizes="(max-width: 1024px) 100vw, 400px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent-400">
                      Manufacturing Hub
                    </p>
                    <p className="font-display text-lg font-bold uppercase tracking-wide text-white">
                      Engineered Components
                    </p>
                  </div>
                  <span className="h-2 w-2 rounded-full bg-accent-500" />
                </div>
              </div>
              <div className="mt-3 px-2 pb-1 flex items-center justify-between text-xs text-steel-300 font-mono">
                <span>Dhandari Kalan, Ludhiana</span>
                <span className="text-steel-100">B2B Supply</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom anchored industrial highlight strip */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.5, ease: INDUSTRIAL_EASE }}
        className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-steel-400/20 rounded-lg border border-steel-400/20 bg-navy-900/75 backdrop-blur-md">
          {HERO_PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-center gap-4 px-5 py-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-navy-800 border border-accent-500/30">
                  <Icon className="h-5 w-5 text-accent-400" />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-steel-400">
                    {item.label}
                  </p>
                  <p className="text-sm font-semibold text-white">
                    {item.value}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
