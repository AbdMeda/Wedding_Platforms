"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { pageVariants } from "@/lib/animations";

/** Every public page enters with a staggered velvet reveal — never a hard cut. */
export function PageTransitionWrapper({ children }: { children: ReactNode }) {
  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate">
      {children}
    </motion.div>
  );
}
