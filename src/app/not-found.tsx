import Link from "next/link";
import { Silhouette } from "@/components/product/Silhouette";
import { buttonClass } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
      <Silhouette kind="tee" label="404" className="h-48 w-auto text-charcoal" />
      <h1 className="mt-8 font-display text-3xl font-extrabold uppercase">Nothing here</h1>
      <p className="mt-3 text-sm text-stone">This page has been sorted out of existence.</p>
      <Link href="/shop" className={buttonClass("solid", "mt-8")}>
        Back to the shop
      </Link>
    </div>
  );
}
