import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeading } from "@/components/layout/PageHeading";
import { CategoryTabs } from "@/components/product/CategoryTabs";
import { ProductGrid } from "@/components/product/ProductGrid";
import { getActiveCategories, getProducts } from "@/lib/catalog";
import { CATEGORIES, SITE } from "@/lib/config";

export const revalidate = 60;

type Params = { params: Promise<{ slug: string }> };

function findCategory(slug: string) {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const category = findCategory((await params).slug);
  if (!category) return {};
  return {
    title: category.label,
    description: `Oversized, heavyweight ${category.label.toLowerCase()} by ${SITE.name}, a UK label built on considered design.`,
    alternates: { canonical: `/collections/${category.slug}` },
  };
}

export default async function CollectionPage({ params }: Params) {
  const category = findCategory((await params).slug);
  if (!category) notFound();

  const [products, categories] = await Promise.all([
    getProducts({ category: category.slug }),
    getActiveCategories(),
  ]);
  return (
    <div className="mx-auto max-w-[1600px] px-4 py-14 sm:px-6">
      <PageHeading eyebrow="Collection" title={category.label} />
      <CategoryTabs categories={categories} active={category.slug} />
      <ProductGrid products={products} />
    </div>
  );
}
