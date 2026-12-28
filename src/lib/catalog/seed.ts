import type { Drop, Product } from "../types";

/**
 * Local catalogue used when Supabase isn't configured, so the site runs with no keys.
 * Mirrors supabase/seed.sql. The fabric description is still to come.
 */

export const SEED_DROP: Drop = {
  id: "seed-drop-001",
  slug: "drop-001",
  name: "Drop 001: Founders Collection",
  description: "One piece to start: the BLCK ORIGIN Hoodie in washed charcoal grey.",
  startsAt: "2026-12-04T19:00:00Z",
};

const SIZES: [string, number][] = [
  ["S", 20],
  ["M", 40],
  ["L", 40],
  ["XL", 25],
  ["XXL", 12],
];

const SLUG = "blck-origin-hoodie";

export const SEED_PRODUCTS: Product[] = [
  {
    id: `seed-${SLUG}`,
    slug: SLUG,
    name: "BLCK ORIGIN Hoodie",
    colour: "Washed Charcoal Grey",
    category: "hoodies",
    description: "The first piece from the Founders Collection. An oversized hoodie with dropped shoulders, a double-layer hood, and ribbed cuffs and hem, finished in washed charcoal grey.",
    pricePence: 5000,
    fullPricePence: 7000,
    preorder: true,
    dispatchEstimate: "early February 2027",
    gsm: 425,
    fabric: "",
    fit: "Oversized, with dropped shoulders and a relaxed structure. Take your usual size, or size down for a closer fit.",
    care: "Wash cold, inside out. Dry flat. Do not tumble dry.",
    images: ["/products/blck-origin-hoodie-front.webp", "/products/blck-origin-hoodie-back.webp"],
    silhouette: "hoodie",
    status: "live",
    drop: SEED_DROP,
    restockedAt: null,
    featured: true,
    variants: SIZES.map(([size, stock]) => ({ id: `seed-${SLUG}-${size}`, size, stock })),
  },
];
