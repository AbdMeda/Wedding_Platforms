"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";

interface EmptyStateProps {
  headline: string;
  subtext: string;
  primaryAction?: { label: string; onClick: () => void };
  secondaryAction?: { label: string; onClick: () => void };
}

/** Empty chairs in an empty hall — a considered "no results" moment. */
export function EmptyState({ headline, subtext, primaryAction, secondaryAction }: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mx-auto max-w-md py-20 text-center"
    >
      <svg
        viewBox="0 0 200 120"
        className="mx-auto mb-8 h-28 w-auto text-ivory-500"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        aria-hidden
      >
        {/* Empty banquet chairs beneath a chandelier */}
        <circle cx="100" cy="18" r="6" stroke="#C4A46E" />
        <path d="M100 24v8M88 38h24M92 32l-4 6M108 32l4 6" stroke="#C4A46E" />
        {[40, 85, 130].map((x) => (
          <g key={x}>
            <rect x={x} y="62" width="30" height="4" rx="2" />
            <path d={`M${x + 2} 66v34M${x + 28} 66v34M${x + 2} 84h26`} />
            <path d={`M${x + 4} 62V46c0-3 2-5 5-5h12c3 0 5 2 5 5v16`} />
          </g>
        ))}
        <path d="M20 110h160" stroke="#DDD7C9" />
      </svg>
      <h3 className="font-display text-2xl font-medium text-soft-black">{headline}</h3>
      <p className="mt-3 text-base font-light text-warm-gray">{subtext}</p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        {primaryAction && (
          <Button variant="primary" size="md" onClick={primaryAction.onClick}>
            {primaryAction.label}
          </Button>
        )}
        {secondaryAction && (
          <Button variant="ghost" size="md" onClick={secondaryAction.onClick}>
            {secondaryAction.label}
          </Button>
        )}
      </div>
    </motion.div>
  );
}
