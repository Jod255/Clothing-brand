import type { Metadata } from "next";
import Link from "next/link";
import { ClearCart } from "@/components/cart/ClearCart";
import { PageHeading } from "@/components/layout/PageHeading";
import { buttonClass } from "@/components/ui/button";
import { getStripe } from "@/lib/stripe";

export const metadata: Metadata = { title: "Order confirmed", robots: { index: false } };

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const { session_id: sessionId } = await searchParams;
  const stripe = getStripe();
  const session = sessionId && stripe ? await stripe.checkout.sessions.retrieve(sessionId).catch(() => null) : null;
  const paid = session?.payment_status === "paid";
  const email = session?.customer_details?.email;

  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center sm:px-6">
      {paid && <ClearCart />}
      <PageHeading eyebrow="Thank you" title={paid ? "Order confirmed" : "Order received"}>
        <p className="mt-4 text-sm leading-relaxed text-stone">
          {paid
            ? `A receipt is on its way${email ? ` to ${email}` : ""}. We'll email you again when your order ships.`
            : "We're confirming your payment. You'll get an email as soon as it goes through."}
        </p>
      </PageHeading>
      <div className="flex flex-col justify-center gap-3 sm:flex-row">
        <Link href="/shop" className={buttonClass("solid")}>
          Continue shopping
        </Link>
        <Link href="/account" className={buttonClass("outline")}>
          View orders
        </Link>
      </div>
    </div>
  );
}
