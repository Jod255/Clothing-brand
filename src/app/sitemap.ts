import type { MetadataRoute } from "next";
import { getActiveCategories, getProducts } from "@/lib/catalog";
import { INFO_PAGES } from "@/lib/content";
import { getSiteUrl } from "@/lib/env";
import { GUIDES } from "@/lib/guides";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, categories] = await Promise.all([getProducts(), getActiveCategories()]);
  const paths = [
    "",
    "/shop",
    ...categories.map((c) => `/collections/${c.slug}`),
    ...products.map((p) => `/products/${p.slug}`),
    ...GUIDES.map((g) => `/guides/${g.slug}`),
    ...Object.keys(INFO_PAGES).map((slug) => `/info/${slug}`),
  ];
  return paths.map((path) => ({ url: `${getSiteUrl()}${path}` }));
}
