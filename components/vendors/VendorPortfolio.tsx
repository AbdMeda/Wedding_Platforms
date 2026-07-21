"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Lightbox } from "@/components/ui/ImageCarousel";
import { staggerContainer, staggerItem } from "@/lib/animations";
import { cn } from "@/lib/utils";

export function VendorPortfolio({ images, name }: { images: string[]; name: string }) {
  const [lightbox, setLightbox] = useState<{ open: boolean; index: number }>({ open: false, index: 0 });

  return (
    <>
      <motion.div
        variants={staggerContainer}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.1 }}
        className="grid grid-cols-2 gap-3 md:grid-cols-4"
      >
        {images.map((src, i) => (
          <motion.button
            key={src + i}
            variants={staggerItem}
            onClick={() => setLightbox({ open: true, index: i })}
            className={cn(
              "group relative overflow-hidden rounded-lg",
              i % 5 === 0 ? "col-span-2 row-span-2 aspect-square md:aspect-[4/3]" : "aspect-square"
            )}
            aria-label={`View portfolio image ${i + 1}`}
            data-cursor="view"
          >
            <Image
              src={src}
              alt={`${name} portfolio — image ${i + 1}`}
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover transition-transform duration-slower ease-luxury group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-soft-black/0 transition-colors duration-slow group-hover:bg-soft-black/20" aria-hidden />
          </motion.button>
        ))}
      </motion.div>

      <Lightbox
        images={images}
        open={lightbox.open}
        initialIndex={lightbox.index}
        onClose={() => setLightbox({ open: false, index: 0 })}
        title={`${name} portfolio`}
      />
    </>
  );
}
