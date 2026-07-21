export interface Testimonial {
  id: string;
  coupleNames: string;
  location: string;
  date: string;
  avatar: string;
  rating: number;
  quote: string;
  weddingStyle: string;
  venueName?: string;
  vendorName?: string;
  type: "venue" | "vendor" | "platform";
  photoUrl?: string;
}

export type GalleryCategory =
  | "ceremonies"
  | "receptions"
  | "florals"
  | "tables"
  | "attire"
  | "venues"
  | "palettes"
  | "cakes"
  | "details";

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  image: string;
  description: string;
  palette?: string;
  aspect: "portrait" | "landscape" | "square";
}

export interface ColorPalette {
  id: string;
  name: string;
  swatches: string[];
  mood: string;
}

export interface TeamMember {
  id: string;
  name: string;
  title: string;
  bio: string;
  photo: string;
}
