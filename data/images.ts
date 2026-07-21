import { unsplash } from "@/lib/utils";

/**
 * Curated Unsplash imagery pools — one source of truth so the whole
 * platform draws from the same editorial photo language.
 */

export const IMG = {
  // Grand interiors, ballrooms, receptions
  ballroom: [
    "photo-1519167758481-83f550bb49b3",
    "photo-1464366400600-7168b8af9bc3",
    "photo-1511795409834-ef04bbd61622",
    "photo-1465495976277-4387d4b0b4c6",
    "photo-1519225421980-715cb0215aed",
    "photo-1469371670807-013ccf25f16a",
  ],
  // Luxury properties, villas, resorts
  estate: [
    "photo-1600585154340-be6161a56a0c",
    "photo-1613490493576-7fde63acd811",
    "photo-1582719478250-c89cae4dc85b",
    "photo-1566073771259-6a8506099945",
    "photo-1571896349842-33c89424de2d",
    "photo-1445019980597-93fa8acb246c",
    "photo-1520250497591-112f2f40a3f4",
    "photo-1551882547-ff40c63fe5fa",
  ],
  // Couples, ceremonies, celebration moments
  wedding: [
    "photo-1519741497674-611481863552",
    "photo-1511285560929-80b456fea0bc",
    "photo-1606800052052-a08af7148866",
    "photo-1583939003579-730e3918a45a",
    "photo-1529636798458-92182e662485",
    "photo-1520854221256-17451cc331bf",
    "photo-1522673607200-164d1b6ce486",
    "photo-1460978812857-470ed1c77af0",
    "photo-1478146896981-b80fe463b330",
    "photo-1515934751635-c81c6bc9a2d8",
    "photo-1505236858219-8359eb29e329",
    "photo-1492684223066-81342ee5ff30",
  ],
  // Food, catering, patisserie
  dining: [
    "photo-1414235077428-338989a2e8c0",
    "photo-1467003909585-2f8a72700288",
    "photo-1555244162-803834f70033",
    "photo-1470337458703-46ad1756a187",
    "photo-1514362545857-3bc16c4c7d1b",
    "photo-1578985545062-69928b1d9587",
    "photo-1464349095431-e9a21285b5f3",
  ],
  // Florals & botanicals
  florals: [
    "photo-1490723186985-6d7672633c86",
    "photo-1465146344425-f00d5f5c8f07",
    "photo-1510076857177-7470076d4098",
    "photo-1591604466107-ec97de577aff",
  ],
  // Beauty, makeup, atelier
  beauty: [
    "photo-1487412947147-5cebf100ffc2",
    "photo-1522337660859-02fbefca4702",
    "photo-1560066984-138dadb4c035",
    "photo-1544161515-4ab6ce6db874",
  ],
  // Music & entertainment
  music: [
    "photo-1465847899084-d164df4dedc6",
    "photo-1507838153414-b4b713384a76",
  ],
  // Stationery & details
  details: [
    "photo-1455390582262-044cdead277a",
    "photo-1519225421980-715cb0215aed",
  ],
  // Cars & transport
  transport: ["photo-1503376780353-7e6692767b70", "photo-1502877338535-766e1452684a"],
} as const;

type Pool = keyof typeof IMG;

export function img(pool: Pool, index: number, w = 1600): string {
  const arr = IMG[pool];
  return unsplash(arr[index % arr.length], w);
}

/** Build a 6-image venue gallery mixing interiors, estate and moments. */
export function venueGallery(seed: number): string[] {
  return [
    img("ballroom", seed),
    img("estate", seed + 1),
    img("wedding", seed + 2),
    img("ballroom", seed + 3),
    img("estate", seed + 4),
    img("wedding", seed + 5),
  ];
}

export function avatar(n: number): string {
  return `https://i.pravatar.cc/160?img=${(n % 70) + 1}`;
}
