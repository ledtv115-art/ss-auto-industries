"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { GALLERY_ITEMS, type GalleryFilter } from "@/data/site";
import { INDUSTRIAL_EASE, Reveal, SectionHeading } from "./MotionPrimitives";

const FILTERS: GalleryFilter[] = ["All", "Components", "Machining", "Facility"];

export function GallerySection() {
  const [filter, setFilter] = useState<GalleryFilter>("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const items =
    filter === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  const handleClose = useCallback(() => setSelectedIndex(null), []);
  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + items.length) % items.length
    );
  }, [items.length]);
  const handleNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % items.length
    );
  }, [items.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [selectedIndex, handleClose, handlePrev, handleNext]);

  const activeItem = selectedIndex !== null ? items[selectedIndex] : null;

  return (
    <section
      id="gallery"
      className="relative py-24 lg:py-32 bg-steel-50 border-b border-steel-200/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <SectionHeading
            index="06"
            eyebrow="Product & Facility Gallery"
            title="Inside Tractor Parts & Industrial Engineering"
            description="Representative photography showcasing precision machining, steel components, metalwork processes, and industrial facilities."
          />

          <Reveal delay={0.1} className="flex flex-wrap gap-2">
            {FILTERS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setFilter(cat);
                    setSelectedIndex(null);
                  }}
                  className={`px-4 py-2 rounded-md text-xs sm:text-sm font-medium transition-all border ${
                    active
                      ? "bg-accent-500 text-white border-accent-500 shadow-sm"
                      : "bg-white text-steel-700 border-steel-200 hover:border-navy-700/40 hover:text-navy-900"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </Reveal>
        </div>

        {/* Balanced architectural mosaic grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((item, idx) => {
            const isWide = filter === "All" && item.span === "wide";
            return (
              <motion.button
                key={item.id}
                type="button"
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.5,
                  delay: (idx % 3) * 0.06,
                  ease: INDUSTRIAL_EASE,
                }}
                onClick={() => setSelectedIndex(idx)}
                className={`group relative text-left rounded-xl overflow-hidden bg-navy-950 border border-steel-200 shadow-sm hover:shadow-card-hover focus:outline-none focus:ring-2 focus:ring-accent-500 ${
                  isWide
                    ? "sm:col-span-2 aspect-[16/9] sm:aspect-[2/1]"
                    : "aspect-[4/3]"
                }`}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes={
                    isWide
                      ? "(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 66vw"
                      : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  }
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

                <div className="absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-md bg-navy-950/75 text-white border border-steel-400/25 opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm">
                  <Expand className="h-4 w-4" />
                </div>

                <div className="absolute bottom-4 left-5 right-5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent-400">
                    {item.category}
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-tight text-white mt-0.5">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-steel-200/90 mt-1 line-clamp-1 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    {item.caption}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleClose}
            className="fixed inset-0 z-[70] bg-navy-950/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close gallery viewer"
              className="absolute top-5 right-5 h-11 w-11 rounded-full bg-navy-900 border border-steel-400/30 text-white hover:bg-accent-500 transition-colors flex items-center justify-center"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              aria-label="Previous image"
              className="absolute left-3 sm:left-6 h-11 w-11 rounded-full bg-navy-900/90 border border-steel-400/30 text-white hover:bg-accent-500 transition-colors flex items-center justify-center z-10"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              aria-label="Next image"
              className="absolute right-3 sm:right-6 h-11 w-11 rounded-full bg-navy-900/90 border border-steel-400/30 text-white hover:bg-accent-500 transition-colors flex items-center justify-center z-10"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25, ease: INDUSTRIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl"
            >
              <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-steel-400/20 shadow-2xl bg-navy-900">
                <Image
                  src={activeItem.image}
                  alt={activeItem.title}
                  fill
                  sizes="90vw"
                  className="object-contain bg-navy-950"
                />
              </div>
              <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-white px-1">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent-400">
                    {activeItem.category} · {selectedIndex + 1} / {items.length}
                  </span>
                  <h3 className="font-display text-2xl font-bold uppercase">
                    {activeItem.title}
                  </h3>
                  <p className="text-sm text-steel-300 mt-0.5">
                    {activeItem.caption}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
