"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { EASE_SMOOTH } from "@/lib/animations";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
}

/**
 * The canonical section opener: gold line draw → eyebrow slide →
 * title cascade → subtitle fade. Used above every major section.
 */
export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "center",
  dark = false,
  className,
}: SectionHeaderProps) {
  const words = title.split(" ");
  const centered = align === "center";

  return (
    <motion.div
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.4 }}
      className={cn("mb-12 md:mb-16", centered ? "text-center" : "text-left", className)}
    >
      <div className={cn("flex items-center gap-3", centered && "justify-center")}>
        <motion.span
          variants={{
            initial: { scaleX: 0 },
            animate: { scaleX: 1, transition: { duration: 0.9, ease: EASE_SMOOTH } },
          }}
          style={{ originX: 0 }}
          className="gold-line"
          aria-hidden
        />
        <motion.span
          variants={{
            initial: { opacity: 0, x: -12 },
            animate: { opacity: 1, x: 0, transition: { duration: 0.7, ease: EASE_SMOOTH, delay: 0.15 } },
          }}
          className="eyebrow"
        >
          {eyebrow}
        </motion.span>
        {centered && <span className="gold-line" aria-hidden />}
      </div>

      <h2
        className={cn(
          "mt-5 font-display text-4xl font-medium tracking-display text-balance md:text-5xl",
          dark ? "text-ivory-50" : "text-soft-black"
        )}
      >
        {words.map((word, i) => (
          <motion.span
            key={`${word}-${i}`}
            className="inline-block whitespace-pre"
            variants={{
              initial: { opacity: 0, y: 28 },
              animate: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.7, ease: EASE_SMOOTH, delay: 0.2 + i * 0.05 },
              },
            }}
          >
            {word}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        ))}
      </h2>

      {subtitle && (
        <motion.p
          variants={{
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_SMOOTH, delay: 0.45 } },
          }}
          className={cn(
            "mt-5 max-w-2xl text-lg font-light",
            centered && "mx-auto",
            dark ? "text-ivory-400" : "text-warm-gray"
          )}
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}
