"use client";

import {
  Briefcase,
  Crosshair,
  Headphones,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { WHY_CHOOSE_US, type WhyUsItem } from "@/data/site";
import { Reveal, SectionHeading } from "./MotionPrimitives";

const ICON_MAP: Record<WhyUsItem["icon"], typeof Crosshair> = {
  crosshair: Crosshair,
  shield: ShieldCheck,
  layers: Layers,
  headset: Headphones,
  briefcase: Briefcase,
};

export function WhyChooseUsSection() {
  return (
    <section
      id="why-us"
      className="relative py-24 lg:py-32 bg-white overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left sticky intro column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <SectionHeading
              index="04"
              eyebrow="Why Choose Us"
              title="A Dependable Partner for Serious Trade Buyers"
              description="We focus on the fundamentals that matter most to OEM buyers, dealers, and agricultural machinery businesses: accurate work, durable parts, clear communication, and reliable execution."
            />

            <Reveal delay={0.14} className="mt-8">
              <div className="rounded-xl bg-navy-900 text-white p-6 border border-navy-800 shadow-industrial">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-400">
                  Our Commitment
                </p>
                <p className="mt-2 text-sm sm:text-base text-steel-200 leading-relaxed">
                  Every enquiry is handled directly with clear expectations on
                  component specifications, batch readiness, and dispatch
                  coordination from Ludhiana.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right structured pillar list */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {WHY_CHOOSE_US.map((item, idx) => {
              const Icon = ICON_MAP[item.icon];
              const isFullSpan = idx === WHY_CHOOSE_US.length - 1;
              return (
                <Reveal
                  key={item.id}
                  delay={idx * 0.06}
                  className={isFullSpan ? "sm:col-span-2" : ""}
                >
                  <div className="group h-full rounded-xl border border-steel-200 bg-steel-50/70 hover:bg-white p-6 sm:p-7 transition-all duration-300 hover:shadow-card-hover hover:border-navy-700/30">
                    <div className="flex items-center justify-between mb-5">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-navy-900 text-white group-hover:bg-accent-500 transition-colors">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-mono text-xs font-semibold text-steel-400">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-navy-900">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-base text-steel-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
