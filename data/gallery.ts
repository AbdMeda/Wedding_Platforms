import type { GalleryItem, ColorPalette, GalleryCategory } from "@/types/content";
import { IMG } from "@/data/images";
import { unsplash } from "@/lib/utils";

const aspects = ["portrait", "landscape", "square"] as const;

const CATEGORY_SOURCES: { category: GalleryCategory; ids: readonly string[]; titles: string[]; palette?: string }[] = [
  {
    category: "ceremonies",
    ids: IMG.wedding.slice(0, 6),
    titles: [
      "Vows at Golden Hour",
      "The Overwater Aisle",
      "A Garden Procession",
      "First Look, Palm Jumeirah",
      "Candlelit I-Do's",
      "The Long Walk",
    ],
    palette: "ivory-gold",
  },
  {
    category: "receptions",
    ids: IMG.ballroom,
    titles: [
      "Chandeliers Over Dinner",
      "The Mirror Ballroom",
      "A Thousand Candles",
      "Tables by the Sea",
      "Garden Reception at Dusk",
      "The Grand Entrance",
    ],
    palette: "ivory-gold",
  },
  {
    category: "florals",
    ids: IMG.florals,
    titles: ["Peony Cascade", "The Rose Arch", "Bud Vases & Linen", "Suspended Garden"],
    palette: "blush-sage",
  },
  {
    category: "tables",
    ids: [IMG.ballroom[2], IMG.ballroom[4], IMG.dining[0], IMG.dining[4]],
    titles: ["Gold Rimmed Place Settings", "The Single Long Table", "Crystal & Candlelight", "Modern Minimal Tablescape"],
    palette: "ivory-gold",
  },
  {
    category: "attire",
    ids: [IMG.wedding[5], IMG.wedding[7], IMG.wedding[8], IMG.wedding[6]],
    titles: ["The Cathedral Veil", "Bride in Motion", "Winter Elegance", "Detail: The Rings"],
    palette: "champagne-pearl",
  },
  {
    category: "venues",
    ids: IMG.estate.slice(0, 6),
    titles: [
      "Villa at Blue Hour",
      "The Infinity Terrace",
      "Poolside Pavilions",
      "The Resort Colonnade",
      "A Suite With a View",
      "Palm Courtyard",
    ],
  },
  {
    category: "cakes",
    ids: [IMG.dining[5], IMG.dining[6], IMG.dining[1], IMG.dining[2]],
    titles: ["Five Tiers of Ivory", "The Chocolate Atelier", "Sugar Peonies", "The Dessert Table"],
    palette: "blush-sage",
  },
  {
    category: "details",
    ids: [IMG.details[0], IMG.wedding[6], IMG.florals[3], IMG.dining[3]],
    titles: ["Hand-Inked Invitations", "Something Old", "Candlelight Study", "The Toast"],
    palette: "champagne-pearl",
  },
];

export const galleryItems: GalleryItem[] = CATEGORY_SOURCES.flatMap((src, ci) =>
  src.ids.map((id, i) => ({
    id: `g-${src.category}-${i}`,
    title: src.titles[i] ?? `${src.category} ${i + 1}`,
    category: src.category,
    image: unsplash(id, 1200),
    description:
      "From a Maison Éternel celebration — captured by our partner studios and styled by our design ateliers.",
    palette: src.palette,
    aspect: aspects[(ci + i) % 3],
  }))
);

export const GALLERY_TABS: { value: GalleryCategory | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "ceremonies", label: "Ceremonies" },
  { value: "receptions", label: "Receptions" },
  { value: "florals", label: "Florals" },
  { value: "tables", label: "Tables & Décor" },
  { value: "attire", label: "Gowns & Attire" },
  { value: "venues", label: "Venues" },
  { value: "cakes", label: "Cakes" },
  { value: "details", label: "Details" },
];

export const colorPalettes: ColorPalette[] = [
  { id: "ivory-gold", name: "Ivory & Gold", swatches: ["#FDFCF8", "#F5F1E8", "#D4B483", "#B08E55", "#1A1714"], mood: "Timeless, candlelit, grand" },
  { id: "blush-sage", name: "Blush & Sage", swatches: ["#FDF5F5", "#F0CECE", "#E4AEAE", "#CDDAC5", "#7A9E7E"], mood: "Romantic, botanical, soft" },
  { id: "champagne-pearl", name: "Champagne & Pearl", swatches: ["#F8F5EE", "#EDE8DC", "#DFC79A", "#C4A46E", "#8B847C"], mood: "Refined, luminous, quiet" },
  { id: "navy-rosegold", name: "Navy & Rose Gold", swatches: ["#1B2438", "#37415C", "#D48888", "#DFC79A", "#FDFCF8"], mood: "Evening, jewel-toned, modern" },
  { id: "terracotta-cream", name: "Terracotta & Cream", swatches: ["#B0674A", "#D49B7C", "#EDE0CE", "#FAF6EE", "#5C4632"], mood: "Desert, warm, bohemian" },
  { id: "emerald-brass", name: "Emerald & Brass", swatches: ["#1F3B2C", "#3E6B4F", "#C4A46E", "#EFE8D8", "#12100D"], mood: "Lush, dramatic, heritage" },
  { id: "lavender-dove", name: "Lavender & Dove", swatches: ["#E8E3F0", "#C6BADB", "#9E92B8", "#EFEDEA", "#8B847C"], mood: "Dreamy, twilight, tender" },
  { id: "noir-ivory", name: "Noir & Ivory", swatches: ["#1A1714", "#2D2926", "#FDFCF8", "#C8C0B0", "#C4A46E"], mood: "Black-tie, editorial, bold" },
];
