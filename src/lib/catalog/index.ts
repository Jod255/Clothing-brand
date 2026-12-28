import { CATEGORIES } from "../config";
import { isSupabaseConfigured } from "../env";
import { createPublicClient } from "../supabase/public";
import type { Category, Drop, Product, ProductStatus, SilhouetteKind } from "../types";
import { SEED_DROP, SEED_PRODUCTS } from "./seed";

/**
 * Catalogue reads. Uses Supabase when it's configured, otherwise the local seed data.
 * Pages and the checkout API go through these functions only, so the data source can change in one place.
 */

interface DropRow {
  id: string;
  slug: string;
  name: string;
  description: string;
  starts_at: string;
}

interface ProductRow {
  id: string;
  slug: string;
  name: string;
  colour: string;
  category: Category;
  description: string;
  price_pence: number;
  // Added in migration 0002; missing until it has been run.
  full_price_pence?: number | null;
  preorder?: boolean;
  dispatch_estimate?: string | null;
  gsm: number | null;
  fabric: string;
  fit: string;
  care: string;
  images: string[];
  silhouette: SilhouetteKind;
  status: ProductStatus;
  restocked_at: string | null;
  featured: boolean;
  drop: DropRow | null;
  variants: { id: string; size: string; stock: number; sort_order: number }[];
}

const PRODUCT_SELECT = "*, drop:drops(*), variants(id, size, stock, sort_order)";

function toDrop(row: DropRow): Drop {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    description: row.description,
    startsAt: row.starts_at,
  };
}

function toProduct(row: ProductRow): Product {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    colour: row.colour,
    category: row.category,
    description: row.description,
    pricePence: row.price_pence,
    fullPricePence: row.full_price_pence ?? null,
    preorder: row.preorder ?? false,
    dispatchEstimate: row.dispatch_estimate ?? null,
    gsm: row.gsm,
    fabric: row.fabric,
    fit: row.fit,
    care: row.care,
    images: row.images ?? [],
    silhouette: row.silhouette,
    status: row.status,
    drop: row.drop ? toDrop(row.drop) : null,
    restockedAt: row.restocked_at,
    featured: row.featured,
    variants: [...(row.variants ?? [])]
      .sort((a, b) => a.sort_order - b.sort_order)
      .map(({ id, size, stock }) => ({ id, size, stock })),
  };
}

export async function getProducts(filter: { category?: Category; featured?: boolean } = {}) {
  if (!isSupabaseConfigured) {
    return SEED_PRODUCTS.filter(
      (p) =>
        (!filter.category || p.category === filter.category) &&
        (filter.featured === undefined || p.featured === filter.featured),
    );
  }

  let query = createPublicClient()
    .from("products")
    .select(PRODUCT_SELECT)
    .neq("status", "archived")
    .order("sort_order")
    .order("created_at");
  if (filter.category) query = query.eq("category", filter.category);
  if (filter.featured !== undefined) query = query.eq("featured", filter.featured);

  const { data, error } = await query;
  if (error) throw new Error(`Failed to load products: ${error.message}`);
  return (data as ProductRow[]).map(toProduct);
}

export async function getProduct(slug: string): Promise<Product | null> {
  if (!isSupabaseConfigured) return SEED_PRODUCTS.find((p) => p.slug === slug) ?? null;

  const { data, error } = await createPublicClient()
    .from("products")
    .select(PRODUCT_SELECT)
    .eq("slug", slug)
    .neq("status", "archived")
    .maybeSingle();
  if (error) throw new Error(`Failed to load product ${slug}: ${error.message}`);
  return data ? toProduct(data as ProductRow) : null;
}

/** Categories that currently have at least one visible product, in menu order. Navigation only links to these. */
export async function getActiveCategories() {
  const products = await getProducts();
  const present = new Set(products.map((p) => p.category));
  return CATEGORIES.filter((c) => present.has(c.slug));
}

/** The soonest drop that hasn't started yet, for the announcement bar and home page. */
export async function getUpcomingDrop(now: Date = new Date()): Promise<Drop | null> {
  if (!isSupabaseConfigured) return new Date(SEED_DROP.startsAt) > now ? SEED_DROP : null;

  const { data, error } = await createPublicClient()
    .from("drops")
    .select("*")
    .gt("starts_at", now.toISOString())
    .order("starts_at")
    .limit(1)
    .maybeSingle();
  if (error) throw new Error(`Failed to load drops: ${error.message}`);
  return data ? toDrop(data as DropRow) : null;
}

/** Looks up the products behind a set of variant ids. Used by checkout to re-price the cart on the server. */
export async function getVariantLines(variantIds: string[]) {
  const products = isSupabaseConfigured
    ? await fetchProductsForVariants(variantIds)
    : SEED_PRODUCTS;

  const lines = new Map<string, { product: Product; variant: Product["variants"][number] }>();
  for (const product of products) {
    for (const variant of product.variants) {
      if (variantIds.includes(variant.id)) lines.set(variant.id, { product, variant });
    }
  }
  return lines;
}

async function fetchProductsForVariants(variantIds: string[]) {
  const client = createPublicClient();
  const { data: variantRows, error: variantError } = await client
    .from("variants")
    .select("product_id")
    .in("id", variantIds);
  if (variantError) throw new Error(`Failed to load variants: ${variantError.message}`);

  const productIds = [...new Set((variantRows ?? []).map((r) => r.product_id as string))];
  if (productIds.length === 0) return [];

  const { data, error } = await client.from("products").select(PRODUCT_SELECT).in("id", productIds);
  if (error) throw new Error(`Failed to load products: ${error.message}`);
  return (data as ProductRow[]).map(toProduct);
}
