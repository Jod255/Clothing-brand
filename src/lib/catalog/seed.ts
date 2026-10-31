import type { Drop, Product } from "../types";

/**
 * Local catalogue used when Supabase isn't configured, so the site runs with no keys.
 * Mirrors supabase/seed.sql. Price, weight and specs are placeholders.
 */

export const SEED_DROP: Drop = {
  id: "seed-drop-001",
  slug: "drop-001",
  name: "Drop 001 — First Form",
  description: "One piece to start: the Heavyweight Hoodie in charcoal. Undecorated, built to be worn often.",
  startsAt: "2026-12-04T19:00:00Z",
};

const SIZES: [string, number][] = [
  ["S", 20],
  ["M", 40],
  ["L", 40],
  ["XL", 25],
  ["XXL", 12],
];

const SLUG = "heavyweight-hoodie-charcoal";

export const SEED_PRODUCTS: Product[] = [
  {
    id: `seed-${SLUG}`,
    slug: SLUG,
    name: "Heavyweight Hoodie",
    colour: "Charcoal",
    category: "hoodies",
    description: "A plain hoodie made heavy. Double-layer hood, ribbed cuffs and hem, no branding on the front.",
    pricePence: 9000,
    gsm: 450,
    fabric: "100% cotton loopback fleece, brushed inside. Garment dyed.",
    fit: "Boxy with a dropped shoulder. Take your usual size, or size down for a closer fit.",
    care: "Wash cold, inside out. Dry flat. Do not tumble dry.",
    images: [],
    silhouette: "hoodie",
    status: "coming_soon",
    drop: SEED_DROP,
    restockedAt: null,
    featured: true,
    variants: SIZES.map(([size, stock]) => ({ id: `seed-${SLUG}-${size}`, size, stock })),
  },
];
