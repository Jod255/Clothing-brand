import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { Countdown } from "@/components/drops/Countdown";
import { JsonLd } from "@/components/layout/JsonLd";
import { AddToBag } from "@/components/product/AddToBag";
import { Price } from "@/components/product/Price";
import { ProductMedia } from "@/components/product/ProductMedia";
import { StockBadge } from "@/components/product/StockBadge";
import { AccordionItem } from "@/components/ui/AccordionItem";
import { getProduct, getProducts } from "@/lib/catalog";
import { categoryLabel, CURRENCY, SHIPPING, SITE } from "@/lib/config";
import { absoluteUrl, getSiteUrl } from "@/lib/env";
import { formatPrice } from "@/lib/format";
import { getAvailability } from "@/lib/stock";

export const revalidate = 30;

// Old product URLs that may still be linked or indexed.
const RENAMED: Record<string, string> = { "heavyweight-hoodie-charcoal": "blck-origin-hoodie" };

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const product = await getProduct((await params).slug);
  if (!product) return {};
  return {
    title: `${product.name} in ${product.colour}`,
    description: product.description,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: { images: product.images.slice(0, 1) },
  };
}

export default async function ProductPage({ params }: Params) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) {
    if (RENAMED[slug]) permanentRedirect(`/products/${RENAMED[slug]}`);
    notFound();
  }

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

  const url = `${getSiteUrl()}/products/${product.slug}`;
  const schemaAvailability =
    availability.kind === "sold_out" ? "OutOfStock" : product.preorder ? "PreOrder" : "InStock";

  return (
    <div className="mx-auto max-w-[1600px] px-4 py-10 sm:px-6">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: product.name,
          description: product.description,
          color: product.colour,
          brand: { "@type": "Brand", name: SITE.name },
          url,
          ...(product.images.length > 0 && { image: product.images.map((src) => absoluteUrl(src)) }),
          // No offer until it can be bought.
          ...(!comingSoon && {
            offers: {
              "@type": "Offer",
              url,
              price: (product.pricePence / 100).toFixed(2),
              priceCurrency: CURRENCY.toUpperCase(),
              availability: `https://schema.org/${schemaAvailability}`,
            },
          }),
        }}
      />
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
                alt={i > 0 ? `${product.name} in ${product.colour}, view ${i + 1}` : undefined}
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
          <div className="mt-6">
            <Price product={product} />
          </div>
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
