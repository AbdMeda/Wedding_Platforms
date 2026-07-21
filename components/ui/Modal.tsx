"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { backdropVariants, modalVariants, drawerRight, drawerBottom } from "@/lib/animations";
import { cn } from "@/lib/utils";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  variant?: "center" | "drawer-right" | "sheet-bottom";
  className?: string;
  label: string;
}

/**
 * Accessible modal shell: focus trap, Escape to close, scroll lock,
 * spring-based enter/exit. Drawer + sheet variants share the same API.
 */
export function Modal({ open, onClose, children, variant = "center", className, label }: ModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    // Move focus into the dialog
    requestAnimationFrame(() => {
      panelRef.current?.querySelector<HTMLElement>("button, a, input, [tabindex]")?.focus();
    });

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      previouslyFocused?.focus();
    };
  }, [open, onClose]);

  const variants =
    variant === "drawer-right" ? drawerRight : variant === "sheet-bottom" ? drawerBottom : modalVariants;

  const positioning =
    variant === "drawer-right"
      ? "inset-y-0 right-0 h-full w-full max-w-lg"
      : variant === "sheet-bottom"
        ? "inset-x-0 bottom-0 max-h-[92dvh] rounded-t-2xl"
        : "left-1/2 top-1/2 w-[min(560px,calc(100vw-2rem))] -translate-x-1/2 -translate-y-1/2 rounded-xl";

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[90]" role="dialog" aria-modal="true" aria-label={label}>
          <motion.button
            variants={backdropVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="absolute inset-0 h-full w-full cursor-default bg-soft-black/60 backdrop-blur-sm"
            onClick={onClose}
            aria-label="Close dialog"
            tabIndex={-1}
          />
          <motion.div
            ref={panelRef}
            variants={variants}
            initial="initial"
            animate="animate"
            exit="exit"
            className={cn(
              "absolute overflow-y-auto bg-ivory-50 shadow-warm-xl",
              positioning,
              className
            )}
          >
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-ivory-200 text-warm-gray transition-colors hover:bg-ivory-300 hover:text-soft-black"
            >
              <X size={16} aria-hidden />
            </button>
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
