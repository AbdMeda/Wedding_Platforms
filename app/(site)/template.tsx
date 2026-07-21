"use client";

import { PageTransitionWrapper } from "@/components/layout/PageTransitionWrapper";

/** App Router template — re-mounts per navigation so each page gets its entry animation. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <PageTransitionWrapper>{children}</PageTransitionWrapper>;
}
