"use client";

import { Factory, Store, Truck, Wheat } from "lucide-react";
import { INDUSTRIES_WE_SERVE, type IndustryItem } from "@/data/site";
import { Reveal, SectionHeading } from "./MotionPrimitives";

const ICON_MAP: Record<IndustryItem["icon"], typeof Factory> = {
  factory: Factory,
  wheat: Wheat,
  truck: Truck,
  store: Store,
};

export function IndustriesSection() {
  return (
    <section className="relative py-24 lg:py-28 bg-navy-900 text-white border-y border-steel-400/15 overflow-hidden">
      <div
        className="absolute inset-0 bg-grid-steel bg-grid opacity-20 pointer-events-none"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="05"
          eyebrow="Industries We Serve"
          title="Supporting the Tractor & Agri-Equipment Supply Chain"
          description="Built to work with B2B buyers across manufacturing, equipment building, regional distribution, and spare parts retail."
          theme="dark"
          align="center"
        />

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {INDUSTRIES_WE_SERVE.map((industry, idx) => {
            const Icon = ICON_MAP[industry.icon];
            return (
              <Reveal key={industry.id} delay={idx * 0.08}>
                <div className="group h-full flex flex-col rounded-xl bg-navy-950/60 border border-steel-400/20 p-6 hover:border-accent-500/60 transition-all duration-300">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-navy-800 border border-steel-400/25 group-hover:bg-accent-500 group-hover:border-accent-500 transition-colors">
                      <Icon className="h-5 w-5 text-accent-400 group-hover:text-white transition-colors" />
                    </div>
                    <span className="font-mono text-xs text-steel-400 tracking-widest">
                      {industry.code}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-white">
                    {industry.title}
                  </h3>
                  <p className="mt-3 text-sm text-steel-300 leading-relaxed">
                    {industry.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
