import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { PageHeading } from "@/components/layout/PageHeading";
import { buttonClass } from "@/components/ui/button";
import { isSupabaseConfigured } from "@/lib/env";
import { formatOrderDate, formatPrice } from "@/lib/format";
import { toOrder } from "@/lib/orders";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Account", robots: { index: false } };

// Per-customer page: never serve it from cache.
export const dynamic = "force-dynamic";

export default async function AccountPage() {
  if (!isSupabaseConfigured) redirect("/account/login");

  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/account/login");

  // Row-level security limits this to the signed-in customer's own orders.
  const { data, error } = await supabase
    .from("orders")
    .select("id, created_at, amount_total, currency, status, order_items(product_name, size, quantity, unit_amount)")
    .order("created_at", { ascending: false });
  if (error) throw new Error(`Failed to load orders: ${error.message}`);
  const orders = (data ?? []).map(toOrder);

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <PageHeading eyebrow="Account" title="Your orders">
        <p className="mt-4 text-sm text-stone">Signed in as {user.email}</p>
      </PageHeading>

      {orders.length === 0 ? (
        <div className="border border-line px-6 py-12 text-center">
          <p className="text-sm text-stone">No orders yet.</p>
          <Link href="/shop" className={buttonClass("outline", "mt-6")}>
            Explore collection
          </Link>
        </div>
      ) : (
        <ul className="space-y-4">
          {orders.map((order) => (
            <li key={order.id} className="border border-line bg-white/50 p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-display text-xs font-bold uppercase tracking-[0.1em]">
                  Order {order.id.slice(0, 8).toUpperCase()}
                </p>
                <p className="text-xs text-stone">
                  {formatOrderDate(order.createdAt)} · {order.status}
                </p>
              </div>
              <ul className="mt-4 space-y-1 text-sm">
                {order.items.map((item, i) => (
                  <li key={i} className="flex justify-between gap-4">
                    <span>
                      {item.quantity} × {item.productName} ({item.size})
                    </span>
                    <span className="text-stone">{formatPrice(item.unitAmount * item.quantity, order.currency)}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 flex justify-between border-t border-line pt-3 font-display text-xs font-bold uppercase">
                <span>Total</span>
                <span>{formatPrice(order.amountTotal, order.currency)}</span>
              </p>
            </li>
          ))}
        </ul>
      )}

      <form action="/auth/signout" method="post" className="mt-10">
        <button type="submit" className="text-xs text-stone underline underline-offset-4 hover:text-charcoal">
          Sign out
        </button>
      </form>
    </div>
  );
}
