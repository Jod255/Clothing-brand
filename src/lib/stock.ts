import type { Product } from "./types";

export const LOW_STOCK_THRESHOLD = 10;
export const RESTOCK_BADGE_DAYS = 14;

export type Availability =
  | { kind: "coming_soon" }
  | { kind: "upcoming_drop"; startsAt: string }
  | { kind: "sold_out" }
  | { kind: "available"; badge: "preorder" | "restocked" | "low_stock" | null };

export function totalStock(product: Product) {
  return product.variants.reduce((sum, v) => sum + v.stock, 0);
}

/**
 * Single source of truth for what a product shows and whether it can be bought.
 * Used by badges, the product page and the checkout API, so they never disagree.
 */
export function getAvailability(product: Product, now: Date = new Date()): Availability {
  if (product.drop && new Date(product.drop.startsAt) > now) {
    return { kind: "upcoming_drop", startsAt: product.drop.startsAt };
  }
  if (product.status !== "live") return { kind: "coming_soon" };

  const stock = totalStock(product);
  if (stock <= 0) return { kind: "sold_out" };
  if (product.preorder) return { kind: "available", badge: "preorder" };

  if (product.restockedAt) {
    const ageMs = now.getTime() - new Date(product.restockedAt).getTime();
    if (ageMs >= 0 && ageMs < RESTOCK_BADGE_DAYS * 86_400_000) {
      return { kind: "available", badge: "restocked" };
    }
  }
  if (stock <= LOW_STOCK_THRESHOLD) return { kind: "available", badge: "low_stock" };
  return { kind: "available", badge: null };
}

export function isPurchasable(product: Product, now?: Date) {
  return getAvailability(product, now).kind === "available";
}
