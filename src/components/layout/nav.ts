import type { Category } from "@/lib/types";

export type NavCategory = { slug: Category; label: string };

// The desktop bar has room for about three category links alongside the wordmark.
const MAX_HEADER_CATEGORIES = 3;

export function primaryNav(categories: NavCategory[]) {
  return [
    { href: "/shop", label: "Shop collection" },
    ...categories.slice(0, MAX_HEADER_CATEGORIES).map((c) => ({
      href: `/collections/${c.slug}`,
      label: c.label,
    })),
    { href: "/#about", label: "About" },
  ];
}
