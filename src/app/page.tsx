import type { Metadata } from "next";
import Link from "next/link";
import { Countdown } from "@/components/drops/Countdown";
import { BrandStory } from "@/components/home/BrandStory";
import { DropFeature } from "@/components/home/DropFeature";
import { Faq } from "@/components/home/Faq";
import { ScrollHero } from "@/components/home/ScrollHero";
import { JsonLd } from "@/components/layout/JsonLd";
import { ProductGrid } from "@/components/product/ProductGrid";
import { buttonClass } from "@/components/ui/button";
import { getProducts, getUpcomingDrop } from "@/lib/catalog";
import { SALE_BANNER, SITE } from "@/lib/config";
import { getSiteUrl } from "@/lib/env";
import { getAvailability } from "@/lib/stock";

export const revalidate = 60;

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default async function HomePage() {
  const [drop, featured] = await Promise.all([getUpcomingDrop(), getProducts({ featured: true })]);

  return (
    <>
      <ScrollHero drop={drop} saleText={new Date() < new Date(SALE_BANNER.endsAt) ? SALE_BANNER.text : null} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: SITE.name,
          url: getSiteUrl(),
          description: SITE.description,
          sameAs: SITE.socials.map((s) => s.href),
        }}
      />

      <section className="mx-auto max-w-[1600px] px-4 py-20 sm:px-6">
        {featured.length === 1 ? (
          <DropFeature product={featured[0]} availability={getAvailability(featured[0])} drop={drop} />
        ) : (
          <>
            <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-stone">
                  {drop ? "Coming soon" : "The collection"}
                </p>
                <h2 className="mt-2 font-display text-3xl font-extrabold uppercase leading-none sm:text-5xl">
                  {drop ? drop.name : "Founders Collection"}
                </h2>
                {drop && <p className="mt-3 max-w-md text-sm text-stone">{drop.description}</p>}
              </div>
              {drop && <Countdown target={drop.startsAt} variant="blocks" />}
            </div>
            <ProductGrid products={featured} />
            <div className="mt-12 flex justify-center">
              <Link href="/shop" className={buttonClass("solid")}>
                View all
              </Link>
            </div>
          </>
        )}
      </section>

      <BrandStory />
      <Faq />
    </>
  );
}
