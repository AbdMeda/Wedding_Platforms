import type { Vendor, VendorCategory } from "@/types/vendor";
import { img, avatar } from "@/data/images";
import { slugify } from "@/lib/utils";

type Pool = "wedding" | "dining" | "florals" | "beauty" | "music" | "details" | "transport" | "ballroom" | "estate";

const CATEGORY_POOL: Record<VendorCategory, Pool> = {
  photography: "wedding",
  videography: "wedding",
  decoration: "ballroom",
  catering: "dining",
  music: "music",
  makeup: "beauty",
  flowers: "florals",
  transport: "transport",
  invitations: "details",
  cake: "dining",
  lighting: "ballroom",
  planning: "estate",
};

interface VendorSeed {
  name: string;
  tagline: string;
  category: VendorCategory;
  subcategory?: string;
  city: string;
  country: string;
  price: number;
  priceUnit?: string;
  rating: number;
  reviews: number;
  years: number;
  events: number;
  tags: string[];
  specializations: string[];
  about: string;
  awards?: string[];
  featured?: boolean;
  availability?: Vendor["availability"];
  seed: number;
}

function makeVendor(s: VendorSeed, index: number, allIds: string[]): Vendor {
  const pool = CATEGORY_POOL[s.category];
  const id = `vendor-${index + 1}`;
  return {
    id,
    slug: slugify(s.name),
    name: s.name,
    tagline: s.tagline,
    category: s.category,
    subcategory: s.subcategory,
    logo: avatar(s.seed + 20),
    coverImage: img(pool, s.seed, 1600),
    portfolioImages: Array.from({ length: 8 }, (_, i) => img(pool, s.seed + i, 1000)),
    rating: s.rating,
    reviewCount: s.reviews,
    yearsExperience: s.years,
    eventsCompleted: s.events,
    location: { city: s.city, country: s.country, servesRegion: ["UAE", "Saudi Arabia", "Qatar"] },
    startingPrice: s.price,
    priceUnit: s.priceUnit,
    pricing: {
      currency: "USD",
      packages: [
        { name: "Essential", price: s.price, unit: s.priceUnit, includes: ["Core service coverage", "One senior specialist", "Standard delivery timeline"] },
        { name: "Signature", price: Math.round(s.price * 1.7), unit: s.priceUnit, includes: ["Extended coverage", "Lead + assistant team", "Priority delivery", "Planning consultation"] },
        { name: "Couture", price: Math.round(s.price * 2.8), unit: s.priceUnit, includes: ["Full-day dedication", "Full senior team", "Bespoke creative direction", "Rush delivery", "Rehearsal presence"] },
      ],
    },
    availability: s.availability ?? "available",
    tags: s.tags,
    specializations: s.specializations,
    languages: ["English", "Arabic", "French"].slice(0, 2 + (s.seed % 2)),
    about: s.about,
    services: s.specializations,
    awards: s.awards,
    featured: s.featured ?? false,
    verified: true,
    reviews: [
      {
        author: "Nour & Faisal",
        date: "April 2026",
        rating: 5,
        quote: `Working with ${s.name} was the single best decision of our planning. Professional, calm, and the result exceeded every reference photo we brought them.`,
      },
      {
        author: "Emma & Tariq",
        date: "February 2026",
        rating: 5,
        quote: "They understood our vision from the first call and elevated it beyond what we imagined. Worth every dirham.",
      },
    ],
    relatedVendorIds: allIds.filter((v) => v !== id).slice(index % 5, (index % 5) + 3),
  };
}

const SEEDS: VendorSeed[] = [
  {
    name: "Éclat Photography Studio", tagline: "Light, caught forever",
    category: "photography", subcategory: "Editorial & Fine Art", city: "Dubai", country: "UAE",
    price: 3500, rating: 4.9, reviews: 214, years: 12, events: 640,
    tags: ["Editorial", "Film & Digital", "Same-day Previews"],
    specializations: ["Editorial bridal portraits", "Documentary ceremony coverage", "Fine-art albums", "Engagement sessions"],
    about: "Founded by a former Vogue Arabia contributor, Éclat photographs weddings the way magazines shoot couture — with intention, patience, and an obsession with light. The studio limits itself to forty weddings a year so every couple receives the principal photographer, and every album is sequenced like an editorial spread.",
    awards: ["WPJA Top 10 Middle East", "Harper's Bazaar Wedding Issue 2025"],
    featured: true, seed: 0,
  },
  {
    name: "Golden Hour Videography", tagline: "Your day, scored like cinema",
    category: "videography", subcategory: "Cinematic Film", city: "Dubai", country: "UAE",
    price: 4200, rating: 4.8, reviews: 156, years: 9, events: 420,
    tags: ["4K Cinema", "Drone Certified", "Licensed Scores"],
    specializations: ["Feature-length wedding films", "Drone cinematography", "Same-week teaser edits", "Documentary interviews"],
    about: "Golden Hour's founders cut their teeth on commercial film sets before turning their lenses to weddings, and it shows: anamorphic glass, licensed orchestral scores, and edits with the pacing of a festival short. Their eight-minute films routinely make parents cry at the first viewing — they consider this a KPI.",
    featured: true, seed: 2,
  },
  {
    name: "Lumière Décor", tagline: "Rooms transformed into worlds",
    category: "decoration", city: "Kuwait City", country: "Kuwait",
    price: 8000, rating: 4.9, reviews: 178, years: 15, events: 510,
    tags: ["Full Staging", "Custom Fabrication", "Floral Architecture"],
    specializations: ["Concept design & rendering", "Custom stage fabrication", "Ceiling installations", "Dance floor wraps"],
    about: "Lumière begins every project with a 3D render and ends it with a room guests refuse to leave. Their in-house workshop fabricates everything from mirrored stages to suspended gardens, meaning no design is off the table. Fifteen years and five hundred ballrooms in, they remain the region's reference for transformation at scale.",
    awards: ["Middle East Event Awards — Best Design 2024"],
    featured: true, seed: 4,
  },
  {
    name: "Chef Laurent & Co.", tagline: "The dinner they'll compare all others to",
    category: "catering", subcategory: "Fine Dining", city: "Abu Dhabi", country: "UAE",
    price: 85, priceUnit: "per guest", rating: 4.9, reviews: 132, years: 18, events: 380,
    tags: ["Michelin Heritage", "Live Stations", "Bespoke Menus"],
    specializations: ["Multi-course plated dinners", "Live cooking theatres", "Dietary-inclusive menus", "Late-night lounges"],
    about: "Laurent Deschamps ran two-starred kitchens in Lyon and Paris before building the Gulf's most decorated wedding kitchen. His brigade plates for six hundred with the finesse of a chef's table for six, and his menu tastings — three hours, twelve courses, one long conversation — are the part of planning couples say they'd repeat.",
    featured: true, seed: 1,
  },
  {
    name: "The String Collective", tagline: "From first note to last dance",
    category: "music", subcategory: "Live Ensemble", city: "Doha", country: "Qatar",
    price: 5500, rating: 4.8, reviews: 94, years: 10, events: 300,
    tags: ["Quartet to Orchestra", "Arabic & Western", "DJ Hybrid Sets"],
    specializations: ["Ceremony string quartets", "Tarab & oud ensembles", "Big-band receptions", "DJ + live hybrid sets"],
    about: "The String Collective scales from a ceremony quartet to a twenty-two-piece orchestra without losing its soul. Their arrangers move fluently between Fairuz and film scores, Umm Kulthum and Coldplay — often inside the same set — and their hybrid DJ-plus-strings format has become the signature sound of Doha's grandest receptions.",
    seed: 0,
  },
  {
    name: "Beauté Atelier", tagline: "You, at your most luminous",
    category: "makeup", subcategory: "Bridal Beauty", city: "Dubai", country: "UAE",
    price: 1200, rating: 4.9, reviews: 261, years: 11, events: 780,
    tags: ["Airbrush", "Trial Included", "On-location Team"],
    specializations: ["Bridal makeup & trials", "Hair styling & veils", "Henna-night looks", "Mother-of-the-bride styling"],
    about: "Beauté Atelier's founder trained under Charlotte Tilbury's team in London before opening her Dubai studio, and her philosophy has never wavered: brides should look like themselves on the best day of their lives, not like someone else. Every booking includes a full trial, skin-prep consultation, and a touch-up artist through the ceremony.",
    featured: true, seed: 0,
  },
  {
    name: "Maison de Fleurs", tagline: "Flowers that speak in whispers and thunder",
    category: "flowers", city: "Riyadh", country: "Saudi Arabia",
    price: 2800, rating: 4.8, reviews: 143, years: 13, events: 460,
    tags: ["Imported Blooms", "Installations", "Preservation"],
    specializations: ["Bridal bouquets", "Ceremony arches & aisles", "Suspended installations", "Bouquet preservation"],
    about: "Maison de Fleurs flies its roses from Ecuador, its peonies from Holland, and its sweet peas from a single farm in Kent — then arranges them with a restraint that lets each stem breathe. From a whispered bud-vase tablescape to a thunderous ten-metre arch, their work is recognisable across Riyadh by its softness alone.",
    seed: 0,
  },
  {
    name: "Rolls & Ribbons Transport", tagline: "Arrivals worthy of the aisle",
    category: "transport", city: "Dubai", country: "UAE",
    price: 800, rating: 4.7, reviews: 88, years: 8, events: 520,
    tags: ["Rolls-Royce Fleet", "Vintage Cars", "Guest Shuttles"],
    specializations: ["Bridal car & chauffeur", "Vintage convertible hire", "VIP guest fleets", "Coach shuttle logistics"],
    about: "A Phantom for the bride, a vintage Corniche for the portraits, and a fleet of S-Classes moving VIPs with airline precision — Rolls & Ribbons treats wedding logistics like a diplomatic motorcade. Every car arrives detailed, ribboned to your palette, with a chauffeur trained in gown-and-veil door protocol.",
    seed: 0,
  },
  {
    name: "Calligraphy & Co.", tagline: "The first impression, hand-inked",
    category: "invitations", city: "Riyadh", country: "Saudi Arabia",
    price: 1800, rating: 4.8, reviews: 76, years: 7, events: 340,
    tags: ["Arabic Calligraphy", "Letterpress", "Wax Seals"],
    specializations: ["Bilingual invitation suites", "Hand calligraphy", "Letterpress & foil", "Day-of stationery"],
    about: "Calligraphy & Co. pairs a master Arabic calligrapher with a letterpress studio running a restored 1962 Heidelberg, producing invitation suites that guests keep framed. Their bilingual layouts are minor works of typographic diplomacy, giving Arabic and Latin scripts equal grace on a single page.",
    seed: 0,
  },
  {
    name: "Pâtisserie Royale", tagline: "The centrepiece you can taste",
    category: "cake", city: "Dubai", country: "UAE",
    price: 1500, rating: 4.9, reviews: 118, years: 14, events: 600,
    tags: ["Sugar Florals", "Five Tiers+", "Tasting Box"],
    specializations: ["Multi-tier showpieces", "Hand-piped sugar florals", "Dessert tables", "Groom's cakes"],
    about: "Pâtisserie Royale's founder apprenticed at Ladurée and it shows in every petal: her sugar peonies are routinely mistaken for the florist's work. Beneath the artistry the cake itself is the point — pistachio-rose, Valrhona chocolate, saffron-honey — delivered via a tasting box couples describe as the best afternoon of their engagement.",
    featured: true, seed: 5,
  },
  {
    name: "Aurora Light Design", tagline: "The room, painted in light",
    category: "lighting", city: "Doha", country: "Qatar",
    price: 3200, rating: 4.7, reviews: 67, years: 9, events: 280,
    tags: ["Pixel Mapping", "Follow Spots", "Candlescapes"],
    specializations: ["Architectural uplighting", "Pixel-mapped dance floors", "First-dance follow spots", "Candle & lantern design"],
    about: "Aurora's designers came from theatre, and they light weddings like third acts: warm washes through dinner, a held breath of darkness before the entrance, then a first dance in a single moving beam. Their candlescape work — thousands of real flames, insured and choreographed — has become a signature across Doha and Dubai.",
    seed: 3,
  },
  {
    name: "Atelier Noor Planning", tagline: "Every detail, already handled",
    category: "planning", subcategory: "Full-Service Planning", city: "Dubai", country: "UAE",
    price: 12000, rating: 5.0, reviews: 89, years: 16, events: 240,
    tags: ["Full Planning", "Destination", "Multi-day"],
    specializations: ["Full wedding planning", "Destination logistics", "Multi-day programmes", "Budget stewardship"],
    about: "Atelier Noor takes on twenty weddings a year and declines the rest — a discipline that lets its planners answer messages in minutes and know every contract by heart. Sixteen years in, the studio's black book opens doors that don't officially exist, and its production binders are passed around the industry like folklore.",
    awards: ["Condé Nast Top Planners 2025"],
    featured: true, seed: 6,
  },
  {
    name: "Silver Halide Films", tagline: "Documentary honesty, wedding warmth",
    category: "videography", city: "Riyadh", country: "Saudi Arabia",
    price: 3600, rating: 4.7, reviews: 71, years: 6, events: 190,
    tags: ["Documentary", "Super 8", "Audio Vows"],
    specializations: ["Documentary films", "Super 8 film add-ons", "Vow audio capture", "Ten-year re-edit archive"],
    about: "Silver Halide shoots weddings like documentaries — no staged laughs, no drone clichés — then cuts them with the warmth of a home movie. Their Super 8 add-on develops real film for a texture no LUT can fake, and their ten-year archive promise means your footage can be re-edited for every anniversary that matters.",
    seed: 6,
  },
  {
    name: "Petal & Stem Studio", tagline: "Garden-style florals, city addresses",
    category: "flowers", city: "Abu Dhabi", country: "UAE",
    price: 2200, rating: 4.6, reviews: 82, years: 5, events: 210,
    tags: ["Garden Style", "Seasonal", "Sustainable"],
    specializations: ["Garden-style arrangements", "Seasonal sourcing", "Foam-free installations", "Flower donation programme"],
    about: "Petal & Stem arranges the way English gardens grow — loose, seasonal, a little wild — and does it sustainably: foam-free mechanics, locally grown stems where the climate allows, and every arrangement donated to care homes the morning after. Beauty with a conscience, and Abu Dhabi has noticed.",
    availability: "limited", seed: 1,
  },
  {
    name: "Oud & Ivory Ensemble", tagline: "Where tarab meets the ballroom",
    category: "music", city: "Riyadh", country: "Saudi Arabia",
    price: 4800, rating: 4.8, reviews: 58, years: 12, events: 260,
    tags: ["Tarab", "Zaffa", "Ladies' Ensembles"],
    specializations: ["Classical tarab sets", "Zaffa processions", "All-female ensembles", "Qanun & ney soloists"],
    about: "Led by a qanun virtuoso from the Cairo Conservatory, Oud & Ivory keeps the great Arabic songbook alive on the wedding stage. Their zaffa is thunder and joy; their dinner sets are silk. For ladies' halls, the ensemble fields an acclaimed all-female lineup — a rarity delivered at the highest musical standard.",
    seed: 1,
  },
  {
    name: "Studio Mirage Photography", tagline: "Desert light, editorial eyes",
    category: "photography", city: "Doha", country: "Qatar",
    price: 2900, rating: 4.7, reviews: 96, years: 8, events: 310,
    tags: ["Golden Hour", "Couples Sessions", "Albums"],
    specializations: ["Golden-hour portraiture", "Pre-wedding desert sessions", "Handmade Italian albums", "Family formals systems"],
    about: "Studio Mirage chases the twenty minutes of light the desert does better than anywhere on earth. Their pre-wedding dune sessions have a waiting list of their own, and their family-formals system — gently militarised, ninety frames in fifteen minutes — gives couples their cocktail hour back.",
    seed: 4,
  },
  {
    name: "Velvet Rope Events", tagline: "Décor with a downtown pulse",
    category: "decoration", city: "Dubai", country: "UAE",
    price: 6500, rating: 4.6, reviews: 54, years: 6, events: 170,
    tags: ["Contemporary", "Neon & Lucite", "After-parties"],
    specializations: ["Contemporary staging", "After-party transformations", "Neon & acrylic fabrication", "Photo moments"],
    about: "Velvet Rope designs for couples whose mood board says Vogue afterparty rather than palace ballroom: lucite dance floors, custom neon vows, midnight room-flips that swap roses for disco balls between dessert and the DJ. Young, precise, and very hard to book in Dubai's winter season.",
    availability: "busy", seed: 2,
  },
  {
    name: "Saffron Table Catering", tagline: "The Gulf's table, told in courses",
    category: "catering", city: "Kuwait City", country: "Kuwait",
    price: 65, priceUnit: "per guest", rating: 4.7, reviews: 87, years: 11, events: 350,
    tags: ["Khaleeji Heritage", "Live Ouzi", "Dessert Majlis"],
    specializations: ["Heritage Khaleeji menus", "Live ouzi carving", "Arabic dessert majlis", "Gahwa & date service"],
    about: "Saffron Table cooks the Gulf's own celebration food at its most refined: machboos laid on silver, ouzi carved live under copper domes, gahwa poured by white-gloved servers from dallahs polished like mirrors. For families who want the wedding to taste like home — elevated to occasion — there is no finer kitchen in Kuwait.",
    seed: 3,
  },
  {
    name: "Ivory Ink Stationery", tagline: "Modern suites, timeless manners",
    category: "invitations", city: "Dubai", country: "UAE",
    price: 1200, rating: 4.6, reviews: 49, years: 4, events: 160,
    tags: ["Minimalist", "Digital + Print", "QR RSVP"],
    specializations: ["Minimalist print suites", "Digital invitation apps", "QR RSVP management", "Envelope calligraphy"],
    about: "Ivory Ink bridges tradition and the group chat: heirloom-quality printed suites for the mantelpiece, paired with elegantly designed digital versions and QR-driven RSVP dashboards that spare couples three hundred WhatsApp threads. Proof that etiquette and technology can share an envelope.",
    seed: 1,
  },
  {
    name: "Grande Allure Beauty", tagline: "A runway finish for the aisle",
    category: "makeup", city: "Jeddah", country: "Saudi Arabia",
    price: 950, rating: 4.7, reviews: 104, years: 9, events: 430,
    tags: ["Editorial Glam", "Bridal Parties", "Lash & Brow"],
    specializations: ["Editorial bridal glam", "Full bridal-party packages", "Lash & brow artistry", "Groom grooming"],
    about: "Grande Allure brings runway technique to Jeddah's bridal suites — sculpted, camera-proof glam that lasts from first look to last dance in Red Sea humidity. Their bridal-party packages move eight women through hair and makeup with a backstage director's timing, and the bride never waits for a chair.",
    seed: 2,
  },
];

const ALL_IDS = SEEDS.map((_, i) => `vendor-${i + 1}`);

export const vendors: Vendor[] = SEEDS.map((s, i) => makeVendor(s, i, ALL_IDS));

export const featuredVendors = vendors.filter((v) => v.featured);

export function getVendorBySlug(slug: string): Vendor | undefined {
  return vendors.find((v) => v.slug === slug);
}

export function getRelatedVendors(vendor: Vendor): Vendor[] {
  return vendor.relatedVendorIds
    .map((id) => vendors.find((v) => v.id === id))
    .filter((v): v is Vendor => Boolean(v));
}
