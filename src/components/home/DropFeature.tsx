import Link from "next/link";
import type { Availability } from "@/lib/stock";
import type { Drop, Product } from "@/lib/types";
import { Countdown } from "../drops/Countdown";
import { AddToBag } from "../product/AddToBag";
import { Price } from "../product/Price";
import { ProductMedia } from "../product/ProductMedia";
import { StockBadge } from "../product/StockBadge";
import { buttonClass } from "../ui/button";

interface DropFeatureProps {
  product: Product;
  availability: Availability;
  drop: Drop | null;
}

function eyebrow(product: Product, availability: Availability) {
  if (availability.kind === "sold_out") return "Sold out";
  if (availability.kind !== "available") return "Coming soon";
  return product.preorder ? "Pre order" : "Available now";
}

/** Home section for a single-piece drop: one large product image beside its details, price and size picker. */
export function DropFeature({ product, availability, drop }: DropFeatureProps) {
  const comingSoon = availability.kind === "coming_soon" || availability.kind === "upcoming_drop";

  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <Link
        href={`/products/${product.slug}`}
        className="group relative block aspect-[4/5] overflow-hidden bg-cream-deep"
      >
        <ProductMedia
          product={product}
          label={comingSoon ? "COMING SOON" : undefined}
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
        <div className="absolute left-4 top-4">
          <StockBadge availability={availability} />
        </div>
      </Link>

      <div>
        <p className="font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-stone">
          {eyebrow(product, availability)}
        </p>
        <h2 className="mt-3 font-display text-4xl font-extrabold uppercase leading-none sm:text-6xl">
          Founders Collection
        </h2>
        <h3 className="mt-6 font-display text-xl font-bold uppercase tracking-[0.04em]">{product.name}</h3>
        <p className="mt-1 text-sm text-stone">{product.colour}</p>
        <p className="mt-4 max-w-md leading-relaxed text-stone">{product.description}</p>

        <div className="mt-8 border-y border-line py-6">
          <Price product={product} />
        </div>

        {drop && (
          <div className="mt-8">
            <p className="mb-3 font-display text-[11px] font-bold uppercase tracking-[0.14em]">Opens in</p>
            <Countdown target={drop.startsAt} variant="blocks" />
          </div>
        )}

        <div className="mt-8">
          <AddToBag product={product} availability={availability}>
            <Link href={`/products/${product.slug}`} className={buttonClass("outline", "w-full")}>
              View hoodie
            </Link>
          </AddToBag>
        </div>
      </div>
    </div>
  );
}
