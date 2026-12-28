import Link from "next/link";
import { formatPrice } from "@/lib/format";
import { getAvailability } from "@/lib/stock";
import type { Product } from "@/lib/types";
import { ProductMedia } from "./ProductMedia";
import { StockBadge } from "./StockBadge";

export function ProductCard({ product, priority }: { product: Product; priority?: boolean }) {
  const availability = getAvailability(product);
  const overlay = availability.kind === "available" ? undefined : "COMING SOON";

  return (
    <Link href={`/products/${product.slug}`} className="group block focus-visible:outline-none">
      <div className="relative aspect-[4/5] overflow-hidden bg-cream-deep transition-colors group-hover:bg-[#d6cfc3] group-focus-visible:outline-2 group-focus-visible:outline-charcoal">
        <ProductMedia
          product={product}
          label={availability.kind === "sold_out" ? undefined : overlay}
          priority={priority}
          className="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
        <div className="absolute left-3 top-3">
          <StockBadge availability={availability} />
        </div>
      </div>
      <div className="mt-3 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-xs font-bold uppercase tracking-[0.08em]">{product.name}</h3>
          <p className="mt-0.5 text-xs text-stone">{product.colour}</p>
        </div>
        <div className="text-right font-display">
          <p className="text-sm font-bold">{formatPrice(product.pricePence)}</p>
          {product.fullPricePence && product.fullPricePence > product.pricePence && (
            <p className="mt-0.5 text-xs text-stone">{formatPrice(product.fullPricePence)} at full release</p>
          )}
        </div>
      </div>
    </Link>
  );
}
