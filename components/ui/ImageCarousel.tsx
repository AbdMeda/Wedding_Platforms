"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { cn } from "@/lib/utils";

interface LightboxProps {
  images: string[];
  open: boolean;
  initialIndex?: number;
  onClose: () => void;
  title?: string;
}

/** Full-screen lightbox with keyboard + swipe navigation and crossfade. */
export function Lightbox({ images, open, initialIndex = 0, onClose, title }: LightboxProps) {
  const [index, setIndex] = useState(initialIndex);

  useEffect(() => {
    if (open) setIndex(initialIndex);
  }, [open, initialIndex]);

  const prev = useCallback(() => setIndex((i) => (i - 1 + images.length) % images.length), [images.length]);
  const next = useCallback(() => setIndex((i) => (i + 1) % images.length), [images.length]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, prev, next]);

  return (
    <Modal
      open={open}
      onClose={onClose}
      label={title ?? "Image gallery"}
      className="!left-0 !top-0 h-full w-full !max-w-none !translate-x-0 !translate-y-0 !rounded-none !bg-soft-black/95"
    >
      <div className="flex h-full flex-col items-center justify-center p-4 md:p-12">
        <div
          className="relative h-[70dvh] w-full max-w-5xl"
          onTouchStart={(e) => {
            const startX = e.touches[0].clientX;
            const onEnd = (ev: TouchEvent) => {
              const dx = ev.changedTouches[0].clientX - startX;
              if (dx > 50) prev();
              if (dx < -50) next();
              window.removeEventListener("touchend", onEnd);
            };
            window.addEventListener("touchend", onEnd);
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { duration: 0.35 } }}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
              className="absolute inset-0"
            >
              <Image
                src={images[index]}
                alt={`${title ?? "Gallery"} — photo ${index + 1} of ${images.length}`}
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-6 flex items-center gap-6">
          <button
            onClick={prev}
            aria-label="Previous image"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory-50/20 text-ivory-100 transition-colors hover:border-champagne-400 hover:text-champagne-400"
          >
            <ChevronLeft size={20} aria-hidden />
          </button>
          <span className="font-mono text-sm text-ivory-400 tabular-nums">
            {index + 1} / {images.length}
          </span>
          <button
            onClick={next}
            aria-label="Next image"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory-50/20 text-ivory-100 transition-colors hover:border-champagne-400 hover:text-champagne-400"
          >
            <ChevronRight size={20} aria-hidden />
          </button>
        </div>
      </div>
    </Modal>
  );
}

interface ImageCarouselProps {
  images: string[];
  alt: string;
  className?: string;
  aspect?: string;
}

/** Simple inline carousel with dots — used for card image strips. */
export function ImageCarousel({ images, alt, className, aspect = "aspect-[4/3]" }: ImageCarouselProps) {
  const [index, setIndex] = useState(0);
  return (
    <div className={cn("group relative overflow-hidden", aspect, className)}>
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1, transition: { duration: 0.5 } }}
          exit={{ opacity: 0, transition: { duration: 0.25 } }}
          className="absolute inset-0"
        >
          <Image src={images[index]} alt={`${alt} — ${index + 1}`} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
        </motion.div>
      </AnimatePresence>
      {images.length > 1 && (
        <>
          <button
            onClick={() => setIndex((i) => (i - 1 + images.length) % images.length)}
            aria-label="Previous"
            className="absolute left-3 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-soft-black/40 text-ivory-50 opacity-0 backdrop-blur transition-opacity group-hover:opacity-100"
          >
            <ChevronLeft size={15} aria-hidden />
          </button>
          <button
            onClick={() => setIndex((i) => (i + 1) % images.length)}
            aria-label="Next"
            className="absolute right-3 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-soft-black/40 text-ivory-50 opacity-0 backdrop-blur transition-opacity group-hover:opacity-100"
          >
            <ChevronRight size={15} aria-hidden />
          </button>
          <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 gap-1.5">
            {images.map((_, i) => (
              <span
                key={i}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300",
                  i === index ? "w-5 bg-champagne-400" : "w-1.5 bg-ivory-50/60"
                )}
                aria-hidden
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
