"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { sectionReveal } from "@/lib/animations";
import { cn } from "@/lib/utils";

/** Wraps any major section in the "Velvet Reveal" scroll entrance. */
export function SectionReveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      variants={sectionReveal}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.15 }}
      transition={{ delay }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
