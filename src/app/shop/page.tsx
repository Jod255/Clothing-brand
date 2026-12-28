import type { Metadata } from "next";
import { PageHeading } from "@/components/layout/PageHeading";
import { CategoryTabs } from "@/components/product/CategoryTabs";
import { ProductGrid } from "@/components/product/ProductGrid";
import { getActiveCategories, getProducts } from "@/lib/catalog";
import { SHIPPING, SITE } from "@/lib/config";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Shop Oversized & Heavyweight Hoodies",
  alternates: { canonical: "/shop" },
  description: `Shop the ${SITE.name} Founders Collection: oversized, heavyweight hoodies in washed charcoal grey. Free UK shipping over £${SHIPPING.freeOverPence / 100}.`,
};

export default async function ShopPage() {
  const [products, categories] = await Promise.all([getProducts(), getActiveCategories()]);
  return (
    <div className="mx-auto max-w-[1600px] px-4 py-14 sm:px-6">
      <PageHeading eyebrow={SITE.name} title="Shop collection" />
      <CategoryTabs categories={categories} />
      <ProductGrid products={products} />
    </div>
  );
}
