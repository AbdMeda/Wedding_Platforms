"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Maximize2 } from "lucide-react";
import { galleryItems, GALLERY_TABS, colorPalettes } from "@/data/gallery";
import type { GalleryCategory, GalleryItem } from "@/types/content";
import { Lightbox } from "@/components/ui/ImageCarousel";
import { useToast } from "@/components/ui/Toaster";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/lib/utils";

const ASPECTS = { portrait: "aspect-[3/4]", landscape: "aspect-[4/3]", square: "aspect-square" };

export function MasonryGrid() {
  const toast = useToast();
  const [tab, setTab] = useState<GalleryCategory | "all">("all");
  const [palette, setPalette] = useState<string | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [saved, setSaved] = useState<Set<string>>(new Set());

  const filtered = useMemo(() => {
    let out = galleryItems;
    if (tab !== "all") out = out.filter((g) => g.category === tab);
    if (palette) out = out.filter((g) => g.palette === palette);
    return out;
  }, [tab, palette]);

  const toggleSave = (item: GalleryItem) => {
    setSaved((prev) => {
      const next = new Set(prev);
      if (next.has(item.id)) {
        next.delete(item.id);
      } else {
        next.add(item.id);
        toast("success", `"${item.title}" saved to your inspiration board.`);
      }
      return next;
    });
  };

  return (
    <div className="container-luxe section-padding !pt-12">
      {/* Tabs */}
      <div
        className="-mx-4 mb-10 flex gap-2 overflow-x-auto px-4 pb-2 no-scrollbar sm:-mx-6 sm:px-6 lg:mx-0 lg:justify-center lg:px-0"
        role="tablist"
        aria-label="Gallery categories"
      >
        {GALLERY_TABS.map((t) => (
          <button
            key={t.value}
            role="tab"
            aria-selected={tab === t.value}
            onClick={() => {
              setTab(t.value);
              setPalette(null);
            }}
            className={cn(
              "shrink-0 rounded-full border px-4 py-2 text-sm transition-all duration-normal",
              tab === t.value
                ? "border-champagne-500 bg-champagne-500 text-ivory-50 shadow-gold"
                : "border-ivory-400 text-warm-gray hover:border-champagne-400 hover:text-champagne-700"
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Masonry via CSS columns */}
      <motion.div layout className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
        <AnimatePresence mode="popLayout">
          {filtered.map((item, i) => (
            <motion.figure
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1, transition: { duration: 0.45, delay: Math.min(i * 0.04, 0.4) } }}
              exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
              className="group relative break-inside-avoid overflow-hidden rounded-lg"
            >
              <div className={cn("relative w-full", ASPECTS[item.aspect])}>
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-cinematic ease-luxury group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 flex flex-col justify-between bg-gradient-overlay p-4 opacity-0 transition-opacity duration-slow group-hover:opacity-100 focus-within:opacity-100">
                <span className="glass-dark self-start rounded-full px-3 py-1 text-xs capitalize tracking-caps text-ivory-100">
                  {item.category}
                </span>
                <div className="flex items-end justify-between gap-3">
                  <figcaption className="font-display text-lg italic text-ivory-50">{item.title}</figcaption>
                  <div className="flex shrink-0 gap-2">
                    <button
                      onClick={() => toggleSave(item)}
                      aria-label={saved.has(item.id) ? `Remove ${item.title} from saved` : `Save ${item.title}`}
                      className={cn(
                        "flex h-9 w-9 items-center justify-center rounded-full backdrop-blur transition-colors",
                        saved.has(item.id) ? "bg-champagne-500 text-ivory-50" : "bg-ivory-50/20 text-ivory-50 hover:bg-champagne-500"
                      )}
                    >
                      <Heart size={14} className={saved.has(item.id) ? "fill-current" : ""} aria-hidden />
                    </button>
                    <button
                      onClick={() => setLightboxIndex(filtered.indexOf(item))}
                      aria-label={`Expand ${item.title}`}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-ivory-50/20 text-ivory-50 backdrop-blur transition-colors hover:bg-champagne-500"
                    >
                      <Maximize2 size={14} aria-hidden />
                    </button>
                  </div>
                </div>
              </div>
            </motion.figure>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Color palettes */}
      <div className="mt-24">
        <SectionHeader
          eyebrow="Begin With a Palette"
          title="Colours That Set the Mood"
          subtitle="Select a palette to see celebrations styled in its spirit."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {colorPalettes.map((p) => (
            <button
              key={p.id}
              onClick={() => {
                setPalette(palette === p.id ? null : p.id);
                setTab("all");
                window.scrollTo({ top: 300, behavior: "smooth" });
              }}
              aria-pressed={palette === p.id}
              className={cn(
                "rounded-xl bg-pearl p-5 text-left shadow-warm-sm transition-all duration-normal hover:-translate-y-1 hover:shadow-warm-md",
                palette === p.id && "ring-2 ring-champagne-500"
              )}
            >
              <div className="flex h-10 overflow-hidden rounded-md" aria-hidden>
                {p.swatches.map((c) => (
                  <span key={c} className="flex-1" style={{ background: c }} />
                ))}
              </div>
              <p className="mt-3 font-display text-lg font-semibold text-soft-black">{p.name}</p>
              <p className="text-xs text-warm-gray">{p.mood}</p>
            </button>
          ))}
        </div>
      </div>

      <Lightbox
        images={filtered.map((f) => f.image)}
        open={lightboxIndex !== null}
        initialIndex={lightboxIndex ?? 0}
        onClose={() => setLightboxIndex(null)}
        title="Inspiration gallery"
      />
    </div>
  );
}
