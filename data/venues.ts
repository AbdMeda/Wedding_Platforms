import type { Venue, VenueCategory } from "@/types/venue";
import { venueGallery, img } from "@/data/images";
import { slugify } from "@/lib/utils";

/* ————— Shared building blocks ————— */

const BASE_AMENITIES = [
  "In-house catering kitchen",
  "Bridal preparation suite",
  "Groom's lounge",
  "Concert-grade sound system",
  "Intelligent stage lighting",
  "LED projection walls",
  "Valet parking service",
  "Dedicated events coordinator",
  "Prayer rooms",
  "Wheelchair accessibility",
  "Climate-controlled halls",
  "Backup power generators",
  "Security personnel",
  "Cold-spark & effects licence",
  "Guest cloakroom",
  "Champagne reception foyer",
];

const BASE_SERVICES = [
  "Dedicated wedding concierge",
  "Floor plan & seating design",
  "Standard floral centrepieces",
  "Guest reception & ushering team",
  "Sound & lighting technician",
  "Complimentary menu tasting for four",
  "Bridal suite on the day",
  "Post-event cleaning service",
];

const AMENITY_CATEGORIES = [
  {
    category: "Catering",
    items: ["In-house catering kitchen", "Live cooking stations", "Menu tasting sessions", "Licensed beverage service"],
  },
  {
    category: "Audio / Visual",
    items: ["Concert-grade sound system", "Intelligent stage lighting", "LED projection walls", "Livestream-ready connectivity"],
  },
  {
    category: "Décor",
    items: ["Preferred florist programme", "Custom staging & backdrops", "Cold-spark & effects licence", "Dance floor options"],
  },
  {
    category: "Accessibility",
    items: ["Wheelchair accessibility", "Valet parking service", "Elevator access to all levels", "Family & prayer rooms"],
  },
  {
    category: "Accommodation",
    items: ["Bridal preparation suite", "Groom's lounge", "Guest room blocks nearby", "VIP majlis lounge"],
  },
];

const DEFAULT_FAQ = (name: string) => [
  {
    question: "How far in advance should we reserve?",
    answer: `Peak-season dates (October through March) at ${name} are typically reserved 9–14 months ahead. Our concierge holds a courtesy option on your preferred date for 14 days while you decide.`,
  },
  {
    question: "Can we bring our own vendors?",
    answer: "Yes. We work beautifully alongside outside photographers, planners and entertainers. Catering and beverage service remain in-house to guarantee our standard of service.",
  },
  {
    question: "Is there a wet-weather plan for outdoor spaces?",
    answer: "Every outdoor celebration is paired with a reserved indoor contingency of equal capacity, confirmed 48 hours before your date at no additional charge.",
  },
  {
    question: "What is included in the starting price?",
    answer: "Exclusive use of the venue, full setup and teardown, standard lighting and sound, event coordination, and security. Catering is quoted per guest and tailored to your menu.",
  },
  {
    question: "How do payments work?",
    answer: "A 25% reservation fee secures your date, 50% is due 90 days before the celebration, and the balance is settled 14 days prior. All major cards and bank transfers are accepted.",
  },
  {
    question: "Can the venue accommodate cultural ceremonies?",
    answer: "Absolutely. Our team has choreographed zaffa processions, aisle traditions, henna evenings and multi-day programmes. Tell us your traditions — we will build the evening around them.",
  },
];

interface VenueSeed {
  name: string;
  tagline: string;
  city: string;
  country: string;
  area: string;
  category: VenueCategory;
  style: string[];
  price: number;
  capacityMax: number;
  capacityMin: number;
  rating: number;
  reviews: number;
  tags: string[];
  indoor: boolean;
  outdoor: boolean;
  accommodation?: boolean;
  description: string;
  short: string;
  featured?: boolean;
  badge?: Venue["badge"];
  availability?: Venue["availability"]["status"];
  nextAvailable?: string;
  seed: number;
}

function makeVenue(s: VenueSeed, index: number, all: string[]): Venue {
  const slug = slugify(s.name);
  const seated = Math.round(s.capacityMax * 0.85);
  const cocktail = Math.round(s.capacityMax * 1.2);
  return {
    id: `venue-${index + 1}`,
    slug,
    name: s.name,
    tagline: s.tagline,
    location: {
      city: s.city,
      country: s.country,
      area: s.area,
      coordinates: { lat: 25.2 + index * 0.11, lng: 55.27 + index * 0.09 },
      mapEmbedUrl: `https://maps.google.com/?q=${encodeURIComponent(`${s.name} ${s.city}`)}`,
    },
    category: s.category,
    style: s.style,
    images: venueGallery(s.seed),
    thumbnailImage: img(s.category === "ballroom" || s.category === "palace" ? "ballroom" : "estate", s.seed, 1200),
    rating: s.rating,
    reviewCount: s.reviews,
    capacity: { min: s.capacityMin, max: s.capacityMax, seated, cocktail },
    pricing: {
      startingFrom: s.price,
      currency: "USD",
      per: "event",
      packages: [
        {
          name: "Signature Evening",
          price: s.price,
          per: "event",
          includes: ["Exclusive venue hire (8 hours)", "Standard lighting & sound", "Event coordination team", "Security & valet"],
        },
        {
          name: "Grand Occasion",
          price: Math.round(s.price * 1.45),
          per: "event",
          includes: ["Everything in Signature", "Premium floral programme", "Extended hire (12 hours)", "Cold-spark entrance moment", "VIP majlis lounge"],
        },
        {
          name: "Maison Curated",
          price: Math.round(s.price * 2.1),
          per: "event",
          includes: ["Everything in Grand", "Full design concept & staging", "Multi-course bespoke menu", "Live entertainment coordination", "Weekend access for rehearsal"],
        },
      ],
    },
    amenities: BASE_AMENITIES,
    amenityCategories: AMENITY_CATEGORIES,
    includedServices: BASE_SERVICES,
    features: [
      { icon: "Users", label: "Capacity", value: `${s.capacityMin}–${s.capacityMax} guests` },
      { icon: "Landmark", label: "Style", value: s.style[0] },
      { icon: "MapPin", label: "Location", value: `${s.area}, ${s.city}` },
      { icon: "Clock", label: "Hire", value: "8–12 hour events" },
    ],
    availability: {
      status: s.availability ?? "available",
      nextAvailable: s.nextAvailable ?? "Accepting bookings",
      blackoutDates: [],
    },
    tags: s.tags,
    indoor: s.indoor,
    outdoor: s.outdoor,
    hasParking: true,
    hasAccommodation: s.accommodation ?? false,
    description: s.description,
    shortDescription: s.short,
    testimonials: [
      {
        coupleNames: "Layla & Omar",
        quote: `From the first walkthrough to the final dance, ${s.name} felt like it had been waiting for us. The team anticipated details we hadn't even thought to ask for.`,
        date: "March 2026",
        rating: 5,
      },
      {
        coupleNames: "Sophie & Khalid",
        quote: "Our guests still talk about the evening. The lighting, the pacing of dinner, the way the room glowed — everything was orchestrated to perfection.",
        date: "January 2026",
        rating: 5,
      },
    ],
    faq: DEFAULT_FAQ(s.name),
    similarVenueIds: all.filter((id) => id !== `venue-${index + 1}`).slice(index % 4, (index % 4) + 3),
    featured: s.featured ?? false,
    badge: s.badge,
  };
}

/* ————— The collection ————— */

const SEEDS: VenueSeed[] = [
  {
    name: "Château des Lumières",
    tagline: "Where timeless romance meets modern grandeur",
    city: "Dubai", country: "UAE", area: "Palm Jumeirah",
    category: "ballroom", style: ["Royal", "Classic", "Grand"],
    price: 45000, capacityMin: 150, capacityMax: 500,
    rating: 4.9, reviews: 127,
    tags: ["Crystal Ballroom", "Private Gardens", "Sea View Terrace"],
    indoor: true, outdoor: true, accommodation: true,
    featured: true, badge: "Editor's Choice",
    short: "A palatial ballroom on the Palm where crystal chandeliers meet Gulf horizons. The address that defines celebration in Dubai.",
    description:
      "Rising from the crescent of Palm Jumeirah, Château des Lumières is a study in light itself. Twelve crystal chandeliers — each hand-assembled in Bohemia — hover above a marble floor polished to a candlelit sheen, while floor-to-ceiling arched windows frame the Gulf in gold at dusk. The ballroom seats five hundred without ever feeling crowded; its proportions were drawn for processions, first dances and the kind of entrances guests describe for years. Beyond the hall, a private garden terrace hosts champagne hours beneath the palms, and a dedicated bridal wing offers preparation suites styled like Parisian apartments. Service here is choreography: a team of forty moves through the evening unseen, so every course arrives warm and every moment lands on time.",
    seed: 0,
  },
  {
    name: "The Jasmine Garden Estate",
    tagline: "An evening among ten thousand blossoms",
    city: "Abu Dhabi", country: "UAE", area: "Al Bateen",
    category: "garden", style: ["Romantic", "Botanical", "Intimate"],
    price: 18000, capacityMin: 50, capacityMax: 200,
    rating: 4.8, reviews: 89,
    tags: ["Jasmine Walk", "Reflecting Pool", "Villa Suites"],
    indoor: true, outdoor: true, accommodation: true,
    featured: true,
    short: "A private walled garden villa in Al Bateen, scented with jasmine and lit by lanterns. Abu Dhabi's most romantic address for intimate celebrations.",
    description:
      "Behind high whitewashed walls in Al Bateen lies a garden that has been thirty years in the making. Jasmine climbs the colonnades, a reflecting pool doubles the lantern light, and mature frangipani trees canopy a lawn made for vows at golden hour. The Jasmine Garden Estate hosts one celebration at a time — yours — with the villa's six suites reserved for your closest family. Dinner is served al fresco along a single grand table or across scattered lounges, and as night settles, the garden transforms: a thousand candles, a string quartet by the water, dessert beneath the stars. For couples who measure luxury in intimacy rather than scale, there is nowhere quite like it.",
    seed: 2,
  },
  {
    name: "Skyline Terrace by the Gulf",
    tagline: "The city at your feet, the stars within reach",
    city: "Doha", country: "Qatar", area: "West Bay",
    category: "rooftop", style: ["Modern", "Panoramic", "Chic"],
    price: 22000, capacityMin: 60, capacityMax: 150,
    rating: 4.7, reviews: 64,
    tags: ["360° Skyline", "Infinity Edge", "Sunset Ceremonies"],
    indoor: true, outdoor: true,
    short: "Forty-two floors above West Bay, an infinity-edged terrace where ceremonies unfold against Doha's glittering skyline.",
    description:
      "Forty-two floors above West Bay, Skyline Terrace is where Doha comes to celebrate against its own reflection. The terrace wraps the tower's crown in a full circle: exchange vows facing the sunset over the Gulf, then dine as the city switches on behind you, tower by tower. A glass-walled salon shelters the evening if the breeze picks up, its retractable roof opening the dance floor to the stars by midnight. The venue's culinary team — led by a two-Michelin-starred consultant — composes menus that move course by course around the terrace, so dinner itself becomes a journey around the skyline. For 150 guests or fewer, it is simply the most dramatic room in Qatar, and it has no walls at all.",
    seed: 4,
  },
  {
    name: "The Royal Pavilion",
    tagline: "Ceremony on the scale of history",
    city: "Riyadh", country: "Saudi Arabia", area: "Diplomatic Quarter",
    category: "palace", style: ["Royal", "Majestic", "Traditional"],
    price: 85000, capacityMin: 300, capacityMax: 800,
    rating: 5.0, reviews: 143,
    tags: ["Throne Hall", "Zaffa Courtyard", "Royal Majlis"],
    indoor: true, outdoor: true, accommodation: true,
    featured: true, badge: "Exclusive",
    short: "A palace built for state occasions, now opened for a select number of private celebrations each year. Riyadh's most coveted invitation.",
    description:
      "The Royal Pavilion was built to receive kings, and it has lost none of that bearing. Guests arrive through a courtyard of two hundred date palms to a hall where twelve-metre ceilings carry hand-gilded muqarnas, and a procession aisle of Carrara marble runs sixty metres from door to dais. This is a venue engineered for ceremony at its grandest — zaffa drummers echo magnificently here, and the mezzanine galleries let eight hundred guests witness every moment. Separate men's and ladies' halls can run mirrored programmes with synchronised service, a rarity even in the Kingdom. Only a handful of private dates are released each season; securing one is itself a statement.",
    seed: 6,
  },
  {
    name: "Coral Bay Beach Club",
    tagline: "Vows written in the sand, sealed by the sea",
    city: "Dubai", country: "UAE", area: "Jumeirah Bay",
    category: "beachfront", style: ["Coastal", "Relaxed Luxury", "Barefoot Elegant"],
    price: 32000, capacityMin: 80, capacityMax: 300,
    rating: 4.8, reviews: 98,
    tags: ["Private Beach", "Overwater Deck", "Bonfire Lounge"],
    indoor: true, outdoor: true,
    featured: true, badge: "Most Popular",
    short: "Three hundred metres of private white sand on Jumeirah Bay, with an overwater ceremony deck and a beach house of quiet, sun-washed luxury.",
    description:
      "Coral Bay keeps three hundred metres of Jumeirah Bay entirely private, and it uses every metre well. Ceremonies unfold on an overwater deck that reaches into the shallows — vows here are backed by nothing but horizon — before guests drift up the sand to a beach house of limewashed timber and linen. Dinner might be a single long table at the waterline or a constellation of lounges around fire bowls; either way, shoes are optional and champagne is not. As the evening deepens, the bonfire lounge takes over: blankets, oud and acoustic sets, dessert passed on silver trays under the stars. It is the rare beach venue that feels genuinely five-star and genuinely barefoot at once.",
    seed: 8,
  },
  {
    name: "The Heritage Courtyard",
    tagline: "Four centuries of stone, one unforgettable evening",
    city: "Muscat", country: "Oman", area: "Old Muttrah",
    category: "heritage", style: ["Arabesque", "Historic", "Atmospheric"],
    price: 15000, capacityMin: 60, capacityMax: 250,
    rating: 4.7, reviews: 52,
    tags: ["Lantern Courtyard", "Carved Arcades", "Rooftop Majlis"],
    indoor: true, outdoor: true,
    short: "A restored merchant house in Old Muttrah whose lantern-lit courtyard hosts celebrations steeped in Omani heritage.",
    description:
      "The Heritage Courtyard began life four hundred years ago as the house of a Muttrah pearl merchant, and its restoration has kept every scar and every grace note. Celebrations centre on the great courtyard, where carved arcades rise on three sides and several hundred brass lanterns are lit by hand each evening. Frankincense drifts from the corners — this is Oman, after all — while long tables dress in indigo linens and copperware beneath strings of low-hung bulbs. The rooftop majlis, cushioned and canopied, looks across the harbour to the old Portuguese forts. Couples choose the Courtyard for a wedding that feels rooted: in stone, in tradition, in a city that has been welcoming travellers for a thousand years.",
    seed: 10,
  },
  {
    name: "Ivory & Gold Ballroom",
    tagline: "The gilded heart of Kuwait's grand occasions",
    city: "Kuwait City", country: "Kuwait", area: "Sharq",
    category: "ballroom", style: ["Opulent", "Gilded", "Formal"],
    price: 55000, capacityMin: 200, capacityMax: 600,
    rating: 4.9, reviews: 116,
    tags: ["Gold Leaf Ceiling", "Grand Staircase", "LED Galaxy Ceiling"],
    indoor: true, outdoor: false,
    badge: "Most Popular",
    short: "Kuwait City's definitive grand ballroom — a gold-leafed ceiling, a sweeping staircase entrance, and service tuned over three hundred weddings.",
    description:
      "Some ballrooms host weddings; the Ivory & Gold has been shaped by them. Over three hundred celebrations have refined every detail here, from the sweep of the grand staircase — engineered for entrances, its curve calculated so the gown reads perfectly from every table — to the ceiling of 24-carat gold leaf that warms every photograph without a single filter. The room converts from ceremony to dinner to dance floor in eleven minutes, screens rising and tables gliding on silent tracks while guests enjoy the champagne foyer. An LED galaxy ceiling can dim the gold to starlight for the first dance. This is maximal, unapologetic glamour, executed with Swiss precision.",
    seed: 1,
  },
  {
    name: "The Greenhouse at Sunset",
    tagline: "A glasshouse dinner as golden hour falls",
    city: "Dubai", country: "UAE", area: "Al Barari",
    category: "garden", style: ["Botanical", "Contemporary", "Intimate"],
    price: 12000, capacityMin: 30, capacityMax: 120,
    rating: 4.8, reviews: 71,
    tags: ["Glass Pavilion", "Botanical Gardens", "Chef's Table"],
    indoor: true, outdoor: true,
    badge: "New",
    short: "A crystal glasshouse set in Al Barari's botanical gardens, made for golden-hour dinners of a hundred guests or fewer.",
    description:
      "The Greenhouse sits at the centre of Al Barari's seventeen acres of cultivated wilderness like a jewel in leaves. Its steel-and-glass pavilion — part Victorian conservatory, part contemporary sculpture — is oriented precisely west, so dinner begins as golden hour pours through the glazing and ends beneath a ceiling of stars and hanging gardens. Menus come from a chef's table philosophy: one seasonal menu, perfected, served to every guest as if each were the only table. Ceremonies take place on the lily pond lawn; portraits wander the orchid walk. For couples who would rather have one hundred guests enchanted than five hundred impressed, The Greenhouse is Dubai's most quietly coveted booking.",
    seed: 3,
  },
  {
    name: "Le Ciel Rooftop Venue",
    tagline: "Minimalism, elevated — literally",
    city: "Abu Dhabi", country: "UAE", area: "Al Maryah Island",
    category: "rooftop", style: ["Minimalist", "Architectural", "Modern"],
    price: 28000, capacityMin: 70, capacityMax: 180,
    rating: 4.6, reviews: 58,
    tags: ["Cantilevered Deck", "Reflecting Pool", "City Views"],
    indoor: true, outdoor: true,
    short: "A pared-back architectural rooftop on Al Maryah Island — white stone, still water, and the Abu Dhabi skyline as the only décor.",
    description:
      "Le Ciel is what happens when a venue trusts its view. The rooftop is a single plane of pale travertine interrupted only by a knife-edge reflecting pool and a cantilevered ceremony deck that appears to float over Al Maryah Island. There are no chandeliers and no drapery; the design brief was silence, so that a white gown, a line of olive trees and the glass towers beyond do all the talking. By night the pool becomes a mirror for the skyline and the dance floor glows from beneath. The venue's minimalism is deceptive — beneath it runs serious infrastructure, from wind-adaptive canopies to a kitchen that plates for 180 in under nine minutes. Architects get married here. That says everything.",
    seed: 5,
  },
  {
    name: "The Grand Meridian Hall",
    tagline: "Twelve hundred guests. Zero compromises.",
    city: "Riyadh", country: "Saudi Arabia", area: "King Abdullah Financial District",
    category: "ballroom", style: ["Monumental", "Contemporary", "Grand"],
    price: 95000, capacityMin: 500, capacityMax: 1200,
    rating: 4.9, reviews: 87,
    tags: ["Arena Scale", "Broadcast Suite", "Twin Ballrooms"],
    indoor: true, outdoor: false, accommodation: true,
    badge: "Exclusive",
    short: "The largest luxury wedding hall in the Kingdom — arena scale with couture detailing, for celebrations of up to 1,200 guests.",
    description:
      "There are larger halls in the world, but none that treat twelve hundred guests to detailing this fine. The Grand Meridian was engineered like a concert arena and finished like a couture house: a nine-metre ceiling grid carries any production a designer can dream, while the tables below dress in hand-embroidered linens and Christofle silver. Twin ballrooms run simultaneous men's and ladies' programmes with mirrored show-calling from a broadcast-grade control suite — entrances, courses and fireworks land at the same second in both rooms. A private tunnel brings the bridal party from suite to stage unseen. For royal-scale families and celebrations that double as state occasions, the Meridian is the only room in Riyadh drawn to this scale.",
    seed: 7,
  },
  {
    name: "Villas del Mar",
    tagline: "A private village by the sea, yours for the weekend",
    city: "Manama", country: "Bahrain", area: "Amwaj Islands",
    category: "villa", style: ["Mediterranean", "Coastal", "Residential"],
    price: 40000, capacityMin: 100, capacityMax: 350,
    rating: 4.7, reviews: 45,
    tags: ["Nine Villas", "Private Marina", "Weekend Takeover"],
    indoor: true, outdoor: true, accommodation: true,
    short: "Nine whitewashed villas around a private cove on the Amwaj Islands — a full-weekend celebration village for 350 guests.",
    description:
      "Villas del Mar is not hired by the evening but by the weekend, and that changes everything. Nine whitewashed villas gather around a private cove on the Amwaj Islands, housing sixty of your closest guests from Thursday to Sunday. The celebration unspools at its own pace: a welcome feast on the marina deck, a beach ceremony at Friday golden hour, a long lunch that fades into siesta, one last breakfast nobody wants to end. The estate's staff of forty runs the village invisibly — boats appear for sunset cruises, musicians materialise at dusk. Couples describe it less as a venue than as borrowing the life they wish they lived, for one perfect weekend by the sea.",
    seed: 9,
  },
  {
    name: "The Marble Atrium",
    tagline: "Architecture as the guest of honour",
    city: "Dubai", country: "UAE", area: "DIFC",
    category: "modern", style: ["Architectural", "Gallery", "Sculptural"],
    price: 48000, capacityMin: 120, capacityMax: 400,
    rating: 4.8, reviews: 66,
    tags: ["30m Light Well", "Gallery Walls", "Chef Residency"],
    indoor: true, outdoor: false,
    short: "A gallery-grade atrium in DIFC where a thirty-metre light well pours daylight — then moonlight — onto celebrations of sculptural modernity.",
    description:
      "The Marble Atrium was a museum before it was a venue, and it never stopped being one. A thirty-metre light well drops through the building's core, washing the Statuario walls with daylight that shifts hour by hour — ceremonies here are timed to the light the way sailors time tides. Gallery rails carry whatever the couple dreams: suspended florals, video art, a canopy of ten thousand paper cranes. The in-house culinary programme runs as a chef residency, with a rotating guest chef composing each season's menu. Evening turns the atrium lunar, the well framing a column of night sky above the dance floor. For creative couples, there is no more inspiring canvas between London and Singapore.",
    seed: 11,
  },
  {
    name: "Rose Garden Palace",
    tagline: "Jeddah's garden of ten thousand roses",
    city: "Jeddah", country: "Saudi Arabia", area: "Al Hamra",
    category: "palace", style: ["Classical", "Romantic", "Grand"],
    price: 72000, capacityMin: 250, capacityMax: 700,
    rating: 4.9, reviews: 104,
    tags: ["Rose Gardens", "Mirror Hall", "Fountain Courtyard"],
    indoor: true, outdoor: true, accommodation: true,
    short: "A classical palace in Al Hamra ringed by ten thousand rose bushes, with a mirror hall that turns candlelight into constellations.",
    description:
      "The Rose Garden Palace grows ten thousand rose bushes in the gardens that ring it, and from October to April the whole estate breathes their scent. Arrivals wind through the fountain courtyard — its central jet reaching twelve metres — to the Mirror Hall, where Venetian glass panels multiply two thousand candles into constellations. The palace was built by a shipping family in the classical Hijazi manner and restored with obsessive fidelity: coral-stone walls, teak mashrabiya, ceilings painted by artisans brought from Marrakech. Ladies' celebrations here are legendary, the hall's acoustics tuned for live tarab orchestras. When the evening calls for tradition at full splendour, Jeddah looks to the Rose Garden.",
    seed: 12,
  },
  {
    name: "The Sapphire Ballroom",
    tagline: "Five-star polish in the heart of Doha",
    city: "Doha", country: "Qatar", area: "The Pearl",
    category: "ballroom", style: ["Hotel Luxury", "Elegant", "Versatile"],
    price: 38000, capacityMin: 150, capacityMax: 450,
    rating: 4.7, reviews: 93,
    tags: ["Hotel Suites", "Pre-function Foyer", "In-house Patisserie"],
    indoor: true, outdoor: false, accommodation: true,
    short: "The Pearl's flagship hotel ballroom — flawless five-star logistics, 450 guests, and an in-house patisserie of rare talent.",
    description:
      "The Sapphire is the ballroom Doha's hoteliers measure themselves against. Part of a five-star house on The Pearl, it offers what only a great hotel can: two hundred guest rooms an elevator ride from the dance floor, a banqueting kitchen that has served heads of state, and a concierge desk that treats your guest list as its own. The room itself is a cool, poised elegance — sapphire silk panels, silver-leafed columns, a pre-function foyer built for grand cocktail hours. The in-house patisserie deserves its own mention; its five-tier showpieces have their own following on the Doha social circuit. For families who want certainty as much as beauty, the Sapphire simply does not miss.",
    seed: 13,
  },
  {
    name: "Dunes & Stars Desert Venue",
    tagline: "An empty quarter of sky, reserved for you",
    city: "Dubai", country: "UAE", area: "Al Marmoom Desert Reserve",
    category: "desert", style: ["Desert", "Bohemian", "Cinematic"],
    price: 25000, capacityMin: 50, capacityMax: 200,
    rating: 4.8, reviews: 61,
    tags: ["Private Dunes", "Bedouin Camp", "Astronomy Dinner"],
    indoor: false, outdoor: true,
    badge: "New",
    short: "A private fold of the Al Marmoom dunes transformed into a candlelit Bedouin camp — cinema-scale romance under desert stars.",
    description:
      "An hour from the city and a century from it, Dunes & Stars reserves a private fold of the Al Marmoom reserve where the only lights after sunset are yours and the Milky Way's. The camp rises for each celebration and vanishes after: hand-woven Bedouin tents, Persian rugs rolled across the sand, brass lanterns staked up the dune crests in constellations of flame. Ceremonies are timed to the last light; dinner — slow-roasted lamb, saffron rice, bread pulled from buried ovens — is served as the stars switch on. An astronomer joins after dessert with telescopes trained on Saturn's rings. Guests arrive by vintage Land Rover convoy and leave changed. No venue in the region photographs like it, because no venue in the region is like it.",
    seed: 14,
  },
];

const ALL_IDS = SEEDS.map((_, i) => `venue-${i + 1}`);

export const venues: Venue[] = SEEDS.map((s, i) => makeVenue(s, i, ALL_IDS));

export const featuredVenues = venues.filter((v) => v.featured);

export function getVenueBySlug(slug: string): Venue | undefined {
  return venues.find((v) => v.slug === slug);
}

export function getSimilarVenues(venue: Venue): Venue[] {
  return venue.similarVenueIds
    .map((id) => venues.find((v) => v.id === id))
    .filter((v): v is Venue => Boolean(v));
}

export const VENUE_CATEGORIES: { value: string; label: string }[] = [
  { value: "ballroom", label: "Ballroom" },
  { value: "garden", label: "Garden" },
  { value: "rooftop", label: "Rooftop" },
  { value: "beachfront", label: "Beachfront" },
  { value: "palace", label: "Palace" },
  { value: "villa", label: "Villa" },
  { value: "heritage", label: "Heritage" },
  { value: "modern", label: "Modern" },
  { value: "desert", label: "Desert" },
];
