"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, MessageSquareText, Check } from "lucide-react";
import { PRODUCT_CATEGORIES, getWhatsAppUrl } from "@/data/site";
import { INDUSTRIAL_EASE, Reveal, SectionHeading } from "./MotionPrimitives";

export function ProductsSection() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const filterOptions = [
    "All",
    ...PRODUCT_CATEGORIES.map((item) => item.category),
  ];

  const visibleProducts =
    activeCategory === "All"
      ? PRODUCT_CATEGORIES
      : PRODUCT_CATEGORIES.filter((item) => item.category === activeCategory);

  return (
    <section
      id="products"
      className="relative py-24 lg:py-32 bg-steel-50 border-y border-steel-200/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <SectionHeading
            index="02"
            eyebrow="Our Products"
            title="Component Categories Engineered for Reliability"
            description="Explore our primary tractor and agricultural machinery component lines. Product specifications, part lists, and drawing-based requirements are confirmed directly on enquiry."
          />

          {/* Interactive category filter pills */}
          <Reveal delay={0.1} className="flex flex-wrap gap-2">
            {filterOptions.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-md text-xs sm:text-sm font-medium transition-all border ${
                    active
                      ? "bg-navy-900 text-white border-navy-900 shadow-sm"
                      : "bg-white text-steel-700 border-steel-200 hover:border-navy-700/40 hover:text-navy-900"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </Reveal>
        </div>

        {/* Product cards grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-8">
          {visibleProducts.map((product, idx) => (
            <motion.article
              key={product.id}
              layout
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.55,
                delay: idx * 0.06,
                ease: INDUSTRIAL_EASE,
              }}
              className="group flex flex-col rounded-xl bg-white border border-steel-200/90 overflow-hidden shadow-sm hover:shadow-card-hover transition-all duration-300"
            >
              {/* Image header */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy-950">
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-navy-950/20 to-transparent" />

                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold tracking-widest uppercase px-2.5 py-1 rounded bg-navy-950/80 text-steel-100 border border-steel-400/30 backdrop-blur-sm">
                    {product.code}
                  </span>
                  <span className="h-2.5 w-2.5 rounded-full bg-accent-500 ring-4 ring-navy-950/40" />
                </div>

                <div className="absolute bottom-4 left-5 right-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent-400 mb-1">
                    {product.category}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white">
                    {product.title}
                  </h3>
                </div>
              </div>

              {/* Card body */}
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <p className="text-sm sm:text-base text-steel-600 leading-relaxed">
                  {product.summary}
                </p>

                <div className="mt-5 pt-5 border-t border-steel-100">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-steel-500 mb-3">
                    Typical Scope (Editable)
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5">
                    {product.examples.map((ex) => (
                      <li
                        key={ex}
                        className="flex items-start gap-2 text-sm text-navy-900"
                      >
                        <Check className="h-4 w-4 text-accent-500 shrink-0 mt-0.5" />
                        <span>{ex}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-steel-100 mt-6">
                  <span className="text-xs text-steel-500 italic">
                    {product.note}
                  </span>

                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={getWhatsAppUrl(
                        `Hello SS Auto Industries, I would like to enquire about ${product.title}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs font-semibold text-navy-900 bg-steel-100 hover:bg-steel-200 transition-colors"
                    >
                      <MessageSquareText className="h-3.5 w-3.5 text-emerald-600" />
                      WhatsApp
                    </a>
                    <a
                      href="#enquiry"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md text-xs font-semibold text-white bg-navy-900 hover:bg-accent-500 transition-colors"
                    >
                      Enquire
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Custom drawing callout strip */}
        <Reveal delay={0.12} className="mt-12">
          <div className="rounded-xl bg-navy-900 text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 border border-navy-700/60 shadow-industrial">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent-400">
                Custom Requirements
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight mt-1">
                Need Specific Part Numbers or Drawing-Based Components?
              </h3>
              <p className="text-sm text-steel-300 mt-1.5 max-w-2xl">
                Share your sample details, component description, or required
                quantity and our team will discuss feasibility and quotation.
              </p>
            </div>
            <a
              href="#enquiry"
              className="shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-accent-500 hover:bg-accent-600 text-white font-semibold text-sm transition-colors shadow-glow-accent"
            >
              Request Quotation
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
