"use client";

import Link from "next/link";
import { formatPrice } from "@/lib/format";
import type { Availability } from "@/lib/stock";
import type { Drop, Product } from "@/lib/types";
import { useUI } from "@/lib/ui";
import { Countdown } from "../drops/Countdown";
import { ProductMedia } from "../product/ProductMedia";
import { StockBadge } from "../product/StockBadge";
import { buttonClass } from "../ui/button";

interface DropFeatureProps {
  product: Product;
  availability: Availability;
  drop: Drop | null;
}

/** Home section for a single-piece drop: one large product image beside the drop details and countdown. */
export function DropFeature({ product, availability, drop }: DropFeatureProps) {
  const setPrivateAccessOpen = useUI((s) => s.setPrivateAccessOpen);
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
          {drop ? "Coming soon" : "Available now"}
        </p>
        <h2 className="mt-3 font-display text-4xl font-extrabold uppercase leading-none sm:text-6xl">
          {drop?.name ?? product.name}
        </h2>
        {drop && <p className="mt-5 max-w-md leading-relaxed text-stone">{drop.description}</p>}

        <div className="mt-8 flex items-baseline justify-between gap-4 border-y border-line py-5">
          <p className="font-display text-sm font-bold uppercase tracking-[0.06em]">
            {product.name} <span className="font-normal text-stone">— {product.colour}</span>
          </p>
          <p className="font-display text-sm font-bold">{formatPrice(product.pricePence)}</p>
        </div>

        {drop && (
          <div className="mt-8">
            <p className="mb-3 font-display text-[11px] font-bold uppercase tracking-[0.14em]">Opens in</p>
            <Countdown target={drop.startsAt} variant="blocks" />
          </div>
        )}

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href={`/products/${product.slug}`} className={buttonClass("solid")}>
            View the hoodie
          </Link>
          {comingSoon && (
            <button type="button" onClick={() => setPrivateAccessOpen(true)} className={buttonClass("outline")}>
              Get private access
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
