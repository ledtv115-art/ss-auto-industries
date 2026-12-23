"use client";

import Image from "next/image";
import { ArrowRight, CheckCircle2, MapPin } from "lucide-react";
import { COMPANY } from "@/data/site";
import { Reveal, SectionHeading } from "./MotionPrimitives";

const ABOUT_POINTS = [
  "Dedicated focus on precision tractor and agricultural machinery parts",
  "Durable metalworking practices tailored for demanding field usage",
  "Structured quality-first approach from raw material to dispatch",
  "Located in Ludhiana’s established Industrial Area C manufacturing belt",
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative py-24 lg:py-32 bg-white overflow-hidden"
    >
      {/* Subtle architectural grid background on right side */}
      <div
        className="absolute inset-y-0 right-0 w-1/2 bg-grid-dark bg-grid opacity-60 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left visual collage */}
          <div className="lg:col-span-6 relative">
            <Reveal className="relative">
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-industrial border border-steel-200">
                <Image
                  src="/images/factory-steel.jpg"
                  alt="Industrial steel manufacturing facility"
                  fill
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent" />
              </div>

              {/* Overlapping secondary image */}
              <div className="hidden sm:block absolute -bottom-8 -right-6 w-56 lg:w-64 rounded-lg overflow-hidden border-4 border-white shadow-industrial bg-navy-950">
                <div className="relative aspect-[4/3]">
                  <Image
                    src="/images/gears-machine.jpg"
                    alt="Close-up of precision interlocking steel gears"
                    fill
                    sizes="260px"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Subtle location stamp card */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:top-5 sm:-left-5 rounded-lg bg-navy-900 text-white px-4 py-3 shadow-industrial border border-steel-400/20 flex items-center gap-3 max-w-xs">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-accent-500/20 border border-accent-500/40">
                  <MapPin className="h-4 w-4 text-accent-400" />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-steel-300">
                    Manufacturing Base
                  </p>
                  <p className="text-sm font-semibold text-white">
                    Dhandari Kalan, Ludhiana
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right editorial narrative */}
          <div className="lg:col-span-6 lg:pl-4">
            <SectionHeading
              index="01"
              eyebrow="About SS Auto Industries"
              title="Built on Precision, Durability & Engineering Discipline"
              description="Based in Industrial Area C, Dhandari Kalan, Ludhiana — India’s industrial hub for automotive and agricultural engineering — SS Auto Industries manufactures tractor parts designed for dependable fitment and long-term performance."
            />

            <Reveal delay={0.12}>
              <p className="mt-5 text-base text-steel-600 leading-relaxed">
                We understand that every tractor component carries real work in
                the field. Our manufacturing approach emphasises consistent
                machining accuracy, sturdy material selection, careful stage-wise
                inspection, and dependable B2B coordination for manufacturers,
                dealers, and spare parts distributors.
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <ul className="mt-7 space-y-3.5">
                {ABOUT_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-accent-500 shrink-0 mt-0.5" />
                    <span className="text-sm sm:text-base text-navy-900 font-medium">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal
              delay={0.24}
              className="mt-9 pt-7 border-t border-steel-200 flex flex-wrap items-center gap-6"
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-steel-500">
                  Core Focus
                </p>
                <p className="font-display text-xl font-bold uppercase text-navy-900 mt-0.5">
                  {COMPANY.industry}
                </p>
              </div>
              <div className="hidden sm:block h-10 w-px bg-steel-200" />
              <a
                href="#capabilities"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-navy-900 hover:text-accent-600 transition-colors"
              >
                Explore Our Capabilities
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
