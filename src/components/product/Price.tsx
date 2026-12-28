import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/types";

/**
 * Price with its introductory saving. The higher price is labelled as the future price rather than struck
 * through, because UK rules treat a crossed-out price as one the product has really been sold at.
 */
export function Price({ product }: { product: Pick<Product, "pricePence" | "fullPricePence" | "preorder"> }) {
  const { pricePence, fullPricePence, preorder } = product;
  const saving = fullPricePence ? fullPricePence - pricePence : 0;

  return (
    <div className="font-display">
      <p className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <span className="text-4xl font-extrabold leading-none sm:text-5xl">{formatPrice(pricePence)}</span>
        {saving > 0 && (
          <span className="bg-moss px-3 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-white">
            Save {formatPrice(saving)}
          </span>
        )}
      </p>
      {saving > 0 && fullPricePence && (
        <p className="mt-3 text-sm text-stone">
          {preorder ? "Founders pre-order price" : "Introductory price"}. {formatPrice(fullPricePence)} at full release.
        </p>
      )}
    </div>
  );
}
