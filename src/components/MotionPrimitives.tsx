"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

export const INDUSTRIAL_EASE = [0.22, 1, 0.36, 1] as const;

interface RevealProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
  ...rest
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.65, delay, ease: INDUSTRIAL_EASE }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  theme?: "light" | "dark";
  align?: "left" | "center";
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  theme = "light",
  align = "left",
}: SectionHeadingProps) {
  const isDark = theme === "dark";
  const isCenter = align === "center";

  return (
    <Reveal
      className={`max-w-3xl ${isCenter ? "mx-auto text-center" : ""}`}
      y={20}
    >
      <div
        className={`inline-flex items-center gap-3 mb-4 ${
          isCenter ? "justify-center" : ""
        }`}
      >
        <span className="font-mono text-xs font-semibold tracking-widest text-accent-500">
          {index}
        </span>
        <span
          className={`h-px w-10 ${isDark ? "bg-steel-400/50" : "bg-navy-900/25"}`}
        />
        <span
          className={`font-mono text-xs uppercase tracking-[0.2em] ${
            isDark ? "text-steel-300" : "text-steel-600"
          }`}
        >
          {eyebrow}
        </span>
      </div>
      <h2
        className={`font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold uppercase tracking-tight leading-[0.98] ${
          isDark ? "text-white" : "text-navy-900"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed max-w-2xl ${
            isCenter ? "mx-auto" : ""
          } ${isDark ? "text-steel-300" : "text-steel-600"}`}
        >
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
