import type { Product } from "@/lib/types";
import { ProductCard } from "./ProductCard";

export function ProductGrid({ products }: { products: Product[] }) {
  if (products.length === 0) {
    return <p className="py-16 text-center text-sm text-stone">Nothing here yet. Check back soon.</p>;
  }
  // A lone product gets a single larger card instead of one narrow column in a four-up grid.
  const layout =
    products.length === 1
      ? "mx-auto max-w-lg grid-cols-1"
      : "grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 lg:grid-cols-4";
  return (
    <ul className={`grid ${layout}`}>
      {products.map((product, i) => (
        <li key={product.id}>
          <ProductCard product={product} priority={i < 4} />
        </li>
      ))}
    </ul>
  );
}
