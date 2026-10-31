import type { Metadata } from "next";
import { PageHeading } from "@/components/layout/PageHeading";
import { CategoryTabs } from "@/components/product/CategoryTabs";
import { ProductGrid } from "@/components/product/ProductGrid";
import { getActiveCategories, getProducts } from "@/lib/catalog";
import { SITE } from "@/lib/config";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Shop all",
  description: `Heavyweight essentials by ${SITE.name}.`,
};

export default async function ShopPage() {
  const [products, categories] = await Promise.all([getProducts(), getActiveCategories()]);
  return (
    <div className="mx-auto max-w-[1600px] px-4 py-14 sm:px-6">
      <PageHeading eyebrow={SITE.name} title="Shop all" />
      <CategoryTabs categories={categories} />
      <ProductGrid products={products} />
    </div>
  );
}
