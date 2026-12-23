"use client";

import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { MANUFACTURING_CAPABILITIES } from "@/data/site";
import { Reveal, SectionHeading } from "./MotionPrimitives";

export function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      className="relative py-24 lg:py-32 bg-navy-950 text-white overflow-hidden"
    >
      {/* Blueprint grid background */}
      <div
        className="absolute inset-0 bg-grid-steel bg-grid opacity-25 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-steel-400/30 to-transparent"
        aria-hidden="true"
      />
      <div
        className="absolute -top-40 right-0 h-96 w-96 rounded-full bg-accent-500/10 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            index="03"
            eyebrow="Manufacturing Capabilities"
            title="Structured Processes from Raw Stock to Dispatch"
            description="An editable overview of our machining, metalworking, quality inspection, and order fulfilment workflows designed for consistent B2B production."
            theme="dark"
          />
          <Reveal delay={0.1} className="shrink-0">
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-md border border-steel-400/25 bg-navy-900/70">
              <span className="h-2 w-2 rounded-full bg-accent-500" />
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-steel-200">
                Order-Based &amp; Batch Production
              </span>
            </div>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          {MANUFACTURING_CAPABILITIES.map((cap, idx) => (
            <Reveal key={cap.id} delay={idx * 0.08}>
              <div className="group h-full flex flex-col rounded-xl border border-steel-400/20 bg-navy-900/70 backdrop-blur-sm overflow-hidden hover:border-accent-500/50 transition-all duration-300">
                {/* Image strip */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-navy-950">
                  <Image
                    src={cap.image}
                    alt={cap.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-90 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/25 to-transparent" />
                  <span className="absolute top-4 left-4 font-mono text-xs font-semibold tracking-widest px-2.5 py-1 rounded bg-navy-950/85 border border-accent-500/40 text-accent-400">
                    STAGE {cap.step}
                  </span>
                </div>

                {/* Details */}
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="font-display text-2xl sm:text-[1.75rem] font-bold uppercase tracking-tight text-white">
                    {cap.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-steel-300 leading-relaxed">
                    {cap.description}
                  </p>

                  <ul className="mt-5 pt-5 border-t border-steel-400/15 space-y-2.5">
                    {cap.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-sm text-steel-100"
                      >
                        <CheckCircle2 className="h-4 w-4 text-accent-400 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
