import type { Category } from "./types";

const BRAND_NAME = "SEIRI & SEITON";

export const SITE = {
  name: BRAND_NAME,
  tagline: "Quiet design. Heavyweight form.",
  description:
    `${BRAND_NAME} is a UK clothing label making oversized, heavyweight hoodies, guided by the Japanese principles of sorting and setting in order. The Founders Collection is open for pre-order.`,
  contactEmail: "seiriandseiton@gmail.com",
  // Shown on the terms, privacy, returns and contact pages. UK law requires online shops to publish these.
  legalName: "Jod Bahadur Sunny",
  address: "167-169 Great Portland Street, London, England, W1W 5PF",
  socials: [
    { label: "Instagram", handle: "@seiriandseiton_", href: "https://www.instagram.com/seiriandseiton_/" },
    { label: "TikTok", handle: "@SeiriandSeiton", href: "https://www.tiktok.com/@seiriandseiton" },
  ],
} as const;

// Banner across the top of the home page. It hides itself after endsAt.
export const SALE_BANNER = { text: "January sale on now", endsAt: "2027-02-01T00:00:00Z" };

export const CURRENCY = "gbp";
export const LOCALE = "en-GB";
export const TIME_ZONE = "Europe/London";

// UK only for now.
export const SHIPPING = {
  countries: ["GB"] as const,
  standardPence: 495,
  freeOverPence: 6000,
  label: "UK Standard (2 to 4 working days after dispatch)",
};

export const CATEGORIES: { slug: Category; label: string }[] = [
  { slug: "hoodies", label: "Hoodies" },
  { slug: "t-shirts", label: "T-shirts" },
  { slug: "long-sleeves", label: "Long sleeves" },
  { slug: "bottoms", label: "Bottoms" },
];

export const MAX_CART_QUANTITY = 5;

export function categoryLabel(slug: Category) {
  return CATEGORIES.find((c) => c.slug === slug)?.label ?? slug;
}
