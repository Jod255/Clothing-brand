import type { Category } from "./types";

const BRAND_NAME = "SEIRI & SEITON";

export const SITE = {
  name: BRAND_NAME,
  tagline: "Quiet design. Heavyweight form.",
  description:
    `${BRAND_NAME} makes heavyweight essentials with nothing extra. The first collection is coming soon.`,
  // TODO: replace with the brand's real inbox and social handles.
  contactEmail: "hello@example.com",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/" },
    { label: "TikTok", href: "https://www.tiktok.com/" },
  ],
} as const;

export const CURRENCY = "gbp";
export const LOCALE = "en-GB";
export const TIME_ZONE = "Europe/London";

// TODO: confirm shipping prices and destinations before launch.
export const SHIPPING = {
  countries: ["GB"] as const,
  standardPence: 495,
  freeOverPence: 15000,
  label: "UK Standard (2–4 working days)",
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
