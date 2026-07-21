"use client";

import { useCallback, useState } from "react";

/**
 * Simulates an async admin action (approve, reject, save) with an
 * artificial 800ms latency so loading states can be experienced.
 */
export function useMockAction(delay = 800) {
  const [pendingId, setPendingId] = useState<string | null>(null);

  const run = useCallback(
    (id: string, onDone: () => void) => {
      setPendingId(id);
      window.setTimeout(() => {
        setPendingId(null);
        onDone();
      }, delay);
    },
    [delay]
  );

  return { pendingId, run };
}
