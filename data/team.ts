import type { TeamMember } from "@/types/content";
import { avatar } from "@/data/images";

export const team: TeamMember[] = [
  {
    id: "tm-1",
    name: "Camille Devereaux",
    title: "Founder & Creative Director",
    bio: "Fifteen years directing celebrations for Europe's great houses before founding Maison Éternel in Dubai. Camille still personally reviews every design concept that leaves the studio.",
    photo: avatar(47),
  },
  {
    id: "tm-2",
    name: "Rania Al Maktoum",
    title: "Director of Venues",
    bio: "Rania has walked every ballroom, garden and rooftop in our collection — most before breakfast. Her acceptance rate for new venues is eleven percent, and she is not sorry.",
    photo: avatar(45),
  },
  {
    id: "tm-3",
    name: "Marcus Chen",
    title: "Head of Production",
    bio: "A veteran of opera houses and fashion weeks, Marcus show-calls our grandest events from a broadcast console. His run sheets are studied by planners across the region.",
    photo: avatar(53),
  },
  {
    id: "tm-4",
    name: "Layla Haddad",
    title: "Concierge Director",
    bio: "Layla leads the team that answers within the hour and remembers your grandmother's favourite flowers. Hospitality, in her words, is memory plus anticipation.",
    photo: avatar(44),
  },
  {
    id: "tm-5",
    name: "Omar Farsi",
    title: "Vendor Partnerships",
    bio: "Omar auditions every photographer, florist and chef who applies to the platform — over a thousand to date, of whom 184 made the cut. He tastes the cakes personally. Someone must.",
    photo: avatar(59),
  },
  {
    id: "tm-6",
    name: "Isabelle Moreau",
    title: "Design Atelier Lead",
    bio: "Trained at the École Boulle in Paris, Isabelle translates each couple's story into palettes, textures and light. Her mood boards have made grooms emotional.",
    photo: avatar(49),
  },
];

export const pressQuotes = [
  { outlet: "Vogue Arabia", quote: "The region's most exacting curation of wedding craft." },
  { outlet: "Harper's Bazaar Bride", quote: "Maison Éternel has redefined what a celebration platform can be." },
  { outlet: "Condé Nast Traveller", quote: "Where the Gulf's most beautiful evenings begin." },
  { outlet: "Emirates Woman", quote: "The concierge service every engaged couple whispers about." },
];

export const partnerNames = [
  "Maison Lumière",
  "The Atlas Group",
  "Pearl Hotels",
  "Falcon Estates",
  "Riviera Collection",
  "Al Noor Hospitality",
  "Crown & Palm",
  "Meridian House",
];
