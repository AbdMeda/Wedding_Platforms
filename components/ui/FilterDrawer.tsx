"use client";

import type { ReactNode } from "react";
import { SlidersHorizontal } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";

interface FilterDrawerProps {
  open: boolean;
  onClose: () => void;
  onClear: () => void;
  resultCount: number;
  children: ReactNode;
}

/** Mobile bottom-sheet wrapper around any filter panel. */
export function FilterDrawer({ open, onClose, onClear, resultCount, children }: FilterDrawerProps) {
  return (
    <Modal open={open} onClose={onClose} variant="sheet-bottom" label="Filters">
      <div className="p-6 pb-8">
        <div className="mb-6 flex items-center gap-2 text-charcoal">
          <SlidersHorizontal size={16} className="text-champagne-600" aria-hidden />
          <h2 className="font-display text-2xl font-medium">Refine</h2>
        </div>
        <div className="max-h-[55dvh] overflow-y-auto pr-2">{children}</div>
        <div className="mt-6 flex gap-3 border-t border-ivory-300 pt-5">
          <Button variant="ghost" onClick={onClear}>
            Clear All
          </Button>
          <Button className="flex-1" onClick={onClose}>
            Show {resultCount} Result{resultCount === 1 ? "" : "s"}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
