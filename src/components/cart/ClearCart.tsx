"use client";

import { useEffect } from "react";
import { useCart } from "@/lib/cart";

/** Empties the basket after a successful checkout. Rehydrates first so the stored cart is actually cleared. */
export function ClearCart() {
  useEffect(() => {
    void Promise.resolve(useCart.persist.rehydrate()).then(() => useCart.getState().clear());
  }, []);
  return null;
}
