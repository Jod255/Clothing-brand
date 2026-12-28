export type Category = "hoodies" | "t-shirts" | "long-sleeves" | "bottoms";

export type SilhouetteKind = "hoodie" | "zip-hoodie" | "tee" | "long-sleeve" | "jogger";

/**
 * coming_soon: visible but not purchasable.
 * live: purchasable once its drop (if any) has started and it has stock.
 * archived: hidden from the store.
 */
export type ProductStatus = "coming_soon" | "live" | "archived";

export interface Variant {
  id: string;
  size: string;
  stock: number;
}

export interface Drop {
  id: string;
  slug: string;
  name: string;
  description: string;
  startsAt: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  colour: string;
  category: Category;
  description: string;
  pricePence: number;
  /** The price it moves to at full release. Null when there's no introductory saving. */
  fullPricePence: number | null;
  /** Sold before it ships. */
  preorder: boolean;
  /** Customer-facing dispatch estimate for a pre-order, e.g. "early February 2027". Null = to be confirmed. */
  dispatchEstimate: string | null;
  gsm: number | null;
  fabric: string;
  fit: string;
  care: string;
  images: string[];
  silhouette: SilhouetteKind;
  status: ProductStatus;
  drop: Drop | null;
  restockedAt: string | null;
  featured: boolean;
  variants: Variant[];
}

export interface Order {
  id: string;
  createdAt: string;
  amountTotal: number;
  currency: string;
  status: string;
  items: { productName: string; size: string; quantity: number; unitAmount: number }[];
}
