"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { cartSubtotal, useCart } from "@/lib/cart";
import { MAX_CART_QUANTITY, SHIPPING } from "@/lib/config";
import { formatPrice } from "@/lib/format";
import { useUI } from "@/lib/ui";
import { ProductMedia } from "../product/ProductMedia";
import { buttonClass } from "../ui/button";
import { useDialog } from "../ui/useDialog";

export function CartDrawer() {
  const open = useUI((s) => s.cartOpen);
  const setCartOpen = useUI((s) => s.setCartOpen);
  const { items, setQuantity, remove } = useCart();
  const close = useCallback(() => setCartOpen(false), [setCartOpen]);
  const ref = useDialog(open, close);
  const [checkingOut, setCheckingOut] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // The cart store skips hydration on the server; load it from localStorage once mounted.
  useEffect(() => {
    useCart.persist.rehydrate();
  }, []);

  const subtotal = cartSubtotal(items);
  const toFreeShipping = SHIPPING.freeOverPence - subtotal;

  async function checkout() {
    setCheckingOut(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({ variantId: i.variantId, quantity: i.quantity })),
        }),
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) throw new Error(data.error ?? "Checkout failed. Try again.");
      window.location.assign(data.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Checkout failed. Try again.");
      setCheckingOut(false);
    }
  }

  return (
    <dialog
      ref={ref}
      aria-label="Your basket"
      className="ml-auto mr-0 mt-0 h-dvh max-h-none w-full max-w-md bg-cream p-0 text-charcoal backdrop:bg-charcoal/40"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-line px-6 py-5">
          <h2 className="font-display text-sm font-bold uppercase tracking-[0.14em]">Your basket</h2>
          <button
            type="button"
            onClick={close}
            className="font-display text-[11px] font-semibold uppercase tracking-[0.14em] hover:text-stone"
          >
            Close
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-6 px-6 text-center">
            <p className="text-sm text-stone">Your basket is empty.</p>
            <Link href="/shop" onClick={close} className={buttonClass("outline")}>
              Explore collection
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-line overflow-y-auto px-6">
              {items.map((item) => (
                <li key={item.variantId} className="flex gap-4 py-5">
                  <div className="relative aspect-[4/5] w-20 shrink-0 bg-cream-deep">
                    <ProductMedia
                      product={{
                        name: item.name,
                        colour: item.colour,
                        images: item.image ? [item.image] : [],
                        silhouette: item.silhouette,
                      }}
                      sizes="80px"
                    />
                  </div>
                  <div className="flex flex-1 flex-col">
                    <div className="flex justify-between gap-3">
                      <Link
                        href={`/products/${item.slug}`}
                        onClick={close}
                        className="font-display text-xs font-bold uppercase tracking-[0.06em] hover:underline"
                      >
                        {item.name}
                      </Link>
                      <span className="font-display text-xs font-bold">
                        {formatPrice(item.pricePence * item.quantity)}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-stone">
                      {item.colour} · {item.size}
                    </p>
                    {item.preorder && <p className="mt-1 text-xs text-stone">Pre-order</p>}
                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="flex items-center border border-line">
                        <button
                          type="button"
                          aria-label={`Decrease quantity of ${item.name}`}
                          onClick={() => setQuantity(item.variantId, item.quantity - 1)}
                          className="h-8 w-8 hover:bg-cream-deep"
                        >
                          −
                        </button>
                        <span className="w-8 text-center text-xs tabular-nums">{item.quantity}</span>
                        <button
                          type="button"
                          aria-label={`Increase quantity of ${item.name}`}
                          disabled={item.quantity >= MAX_CART_QUANTITY}
                          onClick={() => setQuantity(item.variantId, item.quantity + 1)}
                          className="h-8 w-8 hover:bg-cream-deep disabled:opacity-40"
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => remove(item.variantId)}
                        className="text-xs text-stone underline underline-offset-4 hover:text-charcoal"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="space-y-4 border-t border-line px-6 py-5">
              <p className="text-xs text-stone">
                {toFreeShipping > 0
                  ? `Spend ${formatPrice(toFreeShipping)} more for free UK shipping.`
                  : "You've unlocked free UK shipping."}
              </p>
              <div className="flex justify-between font-display text-sm font-bold uppercase tracking-[0.08em]">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <p className="text-xs text-stone">Shipping and discount codes are applied at checkout.</p>
              {error && (
                <p className="text-xs" role="alert">
                  {error}
                </p>
              )}
              <button
                type="button"
                onClick={checkout}
                disabled={checkingOut}
                className={buttonClass("solid", "w-full")}
              >
                {checkingOut ? "Redirecting…" : "Checkout"}
              </button>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
