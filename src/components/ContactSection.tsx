"use client";

import {
  Clock,
  MapPin,
  MessageSquareText,
  Navigation,
  Phone,
} from "lucide-react";
import { COMPANY, getWhatsAppUrl } from "@/data/site";
import { Reveal, SectionHeading } from "./MotionPrimitives";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative py-24 lg:py-32 bg-white overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="08"
          eyebrow="Contact & Location"
          title="Visit or Connect with SS Auto Industries"
          description="Located in Ludhiana’s industrial corridor at Industrial Area C, Dhandari Kalan. Reach out directly by phone, WhatsApp, or visit our unit."
        />

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Contact Details Card */}
          <Reveal className="lg:col-span-5 flex flex-col">
            <div className="flex-1 flex flex-col justify-between rounded-2xl bg-navy-900 text-white p-7 sm:p-9 border border-navy-800 shadow-industrial">
              <div className="space-y-7">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent-500/20 border border-accent-500/40">
                    <MapPin className="h-5 w-5 text-accent-400" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-steel-400">
                      Factory Address
                    </p>
                    <p className="mt-1.5 text-base sm:text-lg font-medium text-white leading-snug">
                      {COMPANY.addressLine1}
                      <br />
                      {COMPANY.addressLine2}
                    </p>
                  </div>
                </div>

                <div className="h-px bg-steel-400/15" />

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent-500/20 border border-accent-500/40">
                    <Phone className="h-5 w-5 text-accent-400" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-steel-400">
                      Phone Number
                    </p>
                    <a
                      href={`tel:${COMPANY.phoneRaw}`}
                      className="mt-1.5 inline-block font-display text-3xl font-bold tracking-wide text-white hover:text-accent-400 transition-colors"
                    >
                      {COMPANY.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="h-px bg-steel-400/15" />

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-navy-800 border border-steel-400/25">
                    <Clock className="h-5 w-5 text-steel-200" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-steel-400">
                      Enquiries
                    </p>
                    <p className="mt-1.5 text-sm text-steel-200">
                      {COMPANY.businessHours}
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-10 space-y-3">
                <a
                  href={`tel:${COMPANY.phoneRaw}`}
                  className="flex w-full items-center justify-center gap-2.5 px-5 py-3.5 rounded-md bg-accent-500 hover:bg-accent-600 text-white font-semibold text-sm transition-colors shadow-glow-accent"
                >
                  <Phone className="h-4 w-4" />
                  Call Now
                </a>

                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2.5 px-5 py-3.5 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition-colors"
                >
                  <MessageSquareText className="h-4 w-4" />
                  WhatsApp Enquiry
                </a>

                <a
                  href={COMPANY.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2.5 px-5 py-3.5 rounded-md bg-navy-800 hover:bg-navy-700 border border-steel-400/25 text-white font-semibold text-sm transition-colors"
                >
                  <Navigation className="h-4 w-4 text-accent-400" />
                  Google Maps Directions
                </a>
              </div>
            </div>
          </Reveal>

          {/* Interactive Map Embed */}
          <Reveal delay={0.12} className="lg:col-span-7 flex">
            <div className="w-full min-h-[380px] rounded-2xl overflow-hidden border border-steel-200 shadow-sm bg-steel-100 relative">
              <iframe
                title="SS Auto Industries location map - Industrial Area C, Dhandari Kalan, Ludhiana"
                src={COMPANY.googleMapsEmbedUrl}
                className="w-full h-full min-h-[380px] border-0 grayscale-[20%] contrast-[1.05]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
