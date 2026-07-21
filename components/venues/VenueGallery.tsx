"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Images } from "lucide-react";
import { Lightbox } from "@/components/ui/ImageCarousel";
import { EASE_SMOOTH } from "@/lib/animations";

export function VenueGallery({ images, name }: { images: string[]; name: string }) {
  const [lightbox, setLightbox] = useState<{ open: boolean; index: number }>({ open: false, index: 0 });

  return (
    <section aria-label={`${name} photo gallery`}>
      {/* Hero image */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { duration: 0.8, ease: EASE_SMOOTH } }}
        onClick={() => setLightbox({ open: true, index: 0 })}
        className="relative block h-[55vh] w-full overflow-hidden md:h-[70vh]"
        data-cursor="view"
        aria-label="Open photo gallery"
      >
        <motion.div
          initial={{ scale: 1.08 }}
          animate={{ scale: 1, transition: { duration: 1.6, ease: EASE_SMOOTH } }}
          className="absolute inset-0"
        >
          <Image src={images[0]} alt={`${name} — main view`} fill priority sizes="100vw" className="object-cover" />
        </motion.div>
        <span className="absolute inset-0 bg-gradient-to-t from-soft-black/40 via-transparent to-soft-black/20" aria-hidden />
        <span className="glass-dark absolute bottom-6 right-6 flex items-center gap-2 rounded-full px-4 py-2 text-sm text-ivory-100">
          <Images size={14} aria-hidden /> View All {images.length} Photos
        </span>
      </motion.button>

      {/* Thumbnail strip */}
      <div className="container-luxe -mt-10 relative z-10 hidden grid-cols-4 gap-4 md:grid">
        {images.slice(1, 5).map((src, i) => (
          <motion.button
            key={src + i}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.2 + i * 0.08, ease: EASE_SMOOTH } }}
            onClick={() => setLightbox({ open: true, index: i + 1 })}
            className="group relative aspect-[4/3] overflow-hidden rounded-lg shadow-warm-md"
            aria-label={`View photo ${i + 2}`}
            data-cursor="view"
          >
            <Image
              src={src}
              alt={`${name} — photo ${i + 2}`}
              fill
              sizes="25vw"
              className="object-cover transition-transform duration-slower group-hover:scale-105"
            />
          </motion.button>
        ))}
      </div>

      <Lightbox
        images={images}
        open={lightbox.open}
        initialIndex={lightbox.index}
        onClose={() => setLightbox({ open: false, index: 0 })}
        title={name}
      />
    </section>
  );
}
