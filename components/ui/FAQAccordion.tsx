"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { EASE_SMOOTH } from "@/lib/animations";

interface FAQItem {
  question: string;
  answer: string;
}

export function FAQAccordion({ items, className }: { items: FAQItem[]; className?: string }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className={cn("divide-y divide-ivory-400/60 border-y border-ivory-400/60", className)}>
      {items.map((item, i) => {
        const open = openIndex === i;
        return (
          <div key={i}>
            <button
              onClick={() => setOpenIndex(open ? null : i)}
              aria-expanded={open}
              className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-champagne-700"
            >
              <span className="font-display text-lg font-medium text-soft-black md:text-xl">
                {item.question}
              </span>
              <motion.span
                animate={{ rotate: open ? 45 : 0 }}
                transition={{ duration: 0.3, ease: EASE_SMOOTH }}
                className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors",
                  open
                    ? "border-champagne-500 bg-champagne-500 text-ivory-50"
                    : "border-ivory-400 text-champagne-600"
                )}
                aria-hidden
              >
                <Plus size={15} />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1, transition: { duration: 0.4, ease: EASE_SMOOTH } }}
                  exit={{ height: 0, opacity: 0, transition: { duration: 0.25 } }}
                  className="overflow-hidden"
                >
                  <p className="max-w-prose pb-6 text-base font-light text-warm-gray">{item.answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
