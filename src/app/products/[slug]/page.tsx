import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Countdown } from "@/components/drops/Countdown";
import { AddToBag } from "@/components/product/AddToBag";
import { ProductMedia } from "@/components/product/ProductMedia";
import { StockBadge } from "@/components/product/StockBadge";
import { AccordionItem } from "@/components/ui/AccordionItem";
import { getProduct, getProducts } from "@/lib/catalog";
import { categoryLabel, SHIPPING } from "@/lib/config";
import { formatPrice } from "@/lib/format";
import { getAvailability } from "@/lib/stock";

export const revalidate = 30;

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const product = await getProduct((await params).slug);
  if (!product) return {};
  return {
    title: `${product.name} — ${product.colour}`,
    description: product.description,
    openGraph: { images: product.images.slice(0, 1) },
  };
}

export default async function ProductPage({ params }: Params) {
  const product = await getProduct((await params).slug);
  if (!product) notFound();

  const availability = getAvailability(product);
  const comingSoon = availability.kind === "coming_soon" || availability.kind === "upcoming_drop";
  const details = [
    {
      title: "Fabric & weight",
      body: [product.gsm ? `${product.gsm} GSM.` : null, product.fabric].filter(Boolean).join(" "),
    },
    { title: "Fit", body: product.fit },
    { title: "Care", body: product.care },
    {
      title: "Shipping & returns",
      body: `Free UK shipping over ${formatPrice(SHIPPING.freeOverPence)}. See the shipping and returns pages for details.`,
    },
  ].filter((d) => d.body);

  return (
    <div className="mx-auto max-w-[1600px] px-4 py-10 sm:px-6">
      <nav aria-label="Breadcrumb" className="mb-6 text-xs text-stone">
        <Link href="/shop" className="hover:text-charcoal">
          Shop
        </Link>
        {" / "}
        <Link href={`/collections/${product.category}`} className="hover:text-charcoal">
          {categoryLabel(product.category)}
        </Link>
      </nav>

      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <div className="space-y-3">
          {(product.images.length > 0 ? product.images : [null]).map((image, i) => (
            <div key={image ?? "silhouette"} className="relative aspect-[4/5] bg-cream-deep">
              <ProductMedia
                product={{ ...product, images: image ? [image] : [] }}
                label={comingSoon ? "COMING SOON" : undefined}
                sizes="(min-width: 1024px) 58vw, 100vw"
                priority={i === 0}
              />
            </div>
          ))}
        </div>

        <div className="lg:sticky lg:top-24 lg:self-start">
          <StockBadge availability={availability} />
          <h1 className="mt-4 font-display text-3xl font-extrabold uppercase leading-none sm:text-4xl">
            {product.name}
          </h1>
          <p className="mt-2 text-sm text-stone">{product.colour}</p>
          <p className="mt-4 font-display text-lg font-bold">{formatPrice(product.pricePence)}</p>
          <p className="mt-6 leading-relaxed text-stone">{product.description}</p>

          {availability.kind === "upcoming_drop" && (
            <div className="mt-8">
              <p className="mb-3 font-display text-[11px] font-bold uppercase tracking-[0.14em]">
                {product.drop?.name} opens in
              </p>
              <Countdown target={availability.startsAt} variant="blocks" />
            </div>
          )}

          <div className="mt-8">
            <AddToBag product={product} availability={availability} />
          </div>

          <div className="mt-10 divide-y divide-line border-y border-line">
            {details.map((d, i) => (
              <AccordionItem key={d.title} title={d.title} defaultOpen={i === 0} variant="compact" headingLevel={2}>
                {d.body}
              </AccordionItem>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
