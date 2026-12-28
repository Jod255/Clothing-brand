"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/lib/cart";
import { formatDispatch, formatDropDateTime } from "@/lib/format";
import type { Availability } from "@/lib/stock";
import type { Product } from "@/lib/types";
import { useUI } from "@/lib/ui";
import { buttonClass } from "../ui/button";

interface AddToBagProps {
  product: Product;
  availability: Availability;
  /** Extra buttons shown under the main one. */
  children?: React.ReactNode;
}

export function AddToBag({ product, availability, children }: AddToBagProps) {
  const add = useCart((s) => s.add);
  const setCartOpen = useUI((s) => s.setCartOpen);
  const setPrivateAccessOpen = useUI((s) => s.setPrivateAccessOpen);
  const [size, setSize] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const purchasable = availability.kind === "available";
  const selected = product.variants.find((v) => v.size === size);

  function handleAdd() {
    if (!selected) {
      setError("Choose a size first.");
      return;
    }
    add({
      variantId: selected.id,
      slug: product.slug,
      name: product.name,
      colour: product.colour,
      size: selected.size,
      pricePence: product.pricePence,
      image: product.images[0] ?? null,
      silhouette: product.silhouette,
      preorder: product.preorder,
    });
    setCartOpen(true);
  }

  return (
    <div>
      <fieldset>
        <legend className="mb-3 flex w-full justify-between font-display text-[11px] font-bold uppercase tracking-[0.14em]">
          <span>Size</span>
          <Link href="/info/size-guide" className="font-normal text-stone underline underline-offset-4">
            Size guide
          </Link>
        </legend>
        <div className="grid grid-cols-5 gap-2">
          {product.variants.map((variant) => {
            const out = variant.stock <= 0;
            const active = size === variant.size;
            return (
              <button
                key={variant.id}
                type="button"
                disabled={!purchasable || out}
                aria-pressed={active}
                onClick={() => {
                  setSize(variant.size);
                  setError(null);
                }}
                className={`relative h-11 border font-display text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:text-stone/60 ${
                  active
                    ? "border-charcoal bg-charcoal text-cream"
                    : "border-line bg-white/50 hover:border-charcoal"
                } ${out && purchasable ? "line-through" : ""}`}
              >
                {variant.size}
              </button>
            );
          })}
        </div>
      </fieldset>

      {error && (
        <p className="mt-3 text-xs text-charcoal" role="alert">
          {error}
        </p>
      )}

      <div className="mt-5 space-y-3">
        {purchasable ? (
          <button type="button" onClick={handleAdd} className={buttonClass("solid", "w-full")}>
            Add to basket
          </button>
        ) : (
          <>
            <button type="button" disabled className={buttonClass("solid", "w-full")}>
              {availability.kind === "sold_out" ? "Sold out" : "Coming soon"}
            </button>
            <button
              type="button"
              onClick={() => setPrivateAccessOpen(true)}
              className={buttonClass("outline", "w-full")}
            >
              Join S&amp;S Club
            </button>
          </>
        )}
        {children}
        {purchasable && product.preorder && (
          <p className="text-center text-xs text-stone">{formatDispatch(product.dispatchEstimate)}</p>
        )}
        {availability.kind === "upcoming_drop" && (
          <p className="text-center text-xs text-stone">
            Releases {formatDropDateTime(availability.startsAt)}
          </p>
        )}
      </div>
    </div>
  );
}
