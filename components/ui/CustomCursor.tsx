"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

/**
 * Lerped custom cursor for fine pointers on the public site.
 * 8px champagne dot → 24px ring on interactive elements → 48px "View"
 * disc over images. Disabled on admin routes, touch and reduced motion.
 */
export function CustomCursor() {
  const pathname = usePathname();
  const dotRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"default" | "link" | "view">("default");
  const [enabled, setEnabled] = useState(false);

  const isAdmin = pathname?.startsWith("/admin");

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const active = fine && !reduced && !isAdmin;
    setEnabled(active);
    document.body.classList.toggle("custom-cursor-active", active);
    return () => document.body.classList.remove("custom-cursor-active");
  }, [isAdmin]);

  useEffect(() => {
    if (!enabled) return;
    let raf = 0;
    const pos = { x: -100, y: -100 };
    const target = { x: -100, y: -100 };

    const onMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      const el = e.target as HTMLElement;
      if (el.closest("[data-cursor='view']")) setMode("view");
      else if (el.closest("a, button, [role='button'], input, select, textarea, label")) setMode("link");
      else setMode("default");
    };

    const loop = () => {
      pos.x += (target.x - pos.x) * 0.18;
      pos.y += (target.y - pos.y) * 0.18;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${pos.x}px, ${pos.y}px) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [enabled]);

  if (!enabled) return null;

  const size = mode === "view" ? 48 : mode === "link" ? 24 : 8;

  return (
    <div
      ref={dotRef}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[120] flex items-center justify-center rounded-full bg-champagne-500 mix-blend-difference transition-[width,height,opacity] duration-200 ease-spring"
      style={{ width: size, height: size, opacity: mode === "link" ? 0.6 : 1 }}
    >
      {mode === "view" && (
        <span className="text-[9px] font-medium uppercase tracking-caps text-ivory-50">View</span>
      )}
    </div>
  );
}
