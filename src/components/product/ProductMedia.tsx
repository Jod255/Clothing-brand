import Image from "next/image";
import type { Product } from "@/lib/types";
import { Silhouette } from "./Silhouette";

interface ProductMediaProps {
  product: Pick<Product, "name" | "colour" | "images" | "silhouette">;
  /** Defaults to the product name and colour. */
  alt?: string;
  label?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
}

/** The product's first photo, or its silhouette on cream when it has none yet. */
export function ProductMedia({ product, alt, label, sizes, priority, className = "" }: ProductMediaProps) {
  const image = product.images[0];
  if (image) {
    return (
      <Image
        src={image}
        alt={alt ?? `${product.name} in ${product.colour}`}
        fill
        sizes={sizes ?? "(min-width: 1024px) 25vw, 50vw"}
        priority={priority}
        className={`object-cover ${className}`}
      />
    );
  }
  return (
    <div className={`absolute inset-0 flex items-center justify-center p-[12%] ${className}`}>
      <Silhouette kind={product.silhouette} label={label} className="h-full w-full text-charcoal" />
    </div>
  );
}
