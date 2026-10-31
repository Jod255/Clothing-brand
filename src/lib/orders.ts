import type Stripe from "stripe";
import { createAdminClient } from "./supabase/admin";
import { getStripe } from "./stripe";
import type { Order } from "./types";

/**
 * Saves a paid Checkout session as an order and takes the sold units out of stock.
 * The record_order SQL function does this in one transaction and ignores a session it has already seen,
 * so Stripe retrying the webhook is harmless.
 */
export async function recordPaidSession(session: Stripe.Checkout.Session) {
  const stripe = getStripe();
  if (!stripe) throw new Error("Stripe is not configured.");

  const email = session.customer_details?.email ?? session.customer_email;
  if (!email) throw new Error(`Session ${session.id} has no customer email.`);

  const lineItems = await stripe.checkout.sessions.listLineItems(session.id, {
    limit: 100,
    expand: ["data.price.product"],
  });

  const items = lineItems.data.map((line) => {
    const product = line.price?.product as Stripe.Product | undefined;
    return {
      variant_id: product?.metadata.variant_id ?? null,
      product_name: product?.metadata.product_name ?? line.description ?? "Item",
      size: product?.metadata.size ?? "",
      quantity: line.quantity ?? 1,
      unit_amount: line.price?.unit_amount ?? 0,
    };
  });

  const shipping = session.collected_information?.shipping_details;
  const { error } = await createAdminClient().rpc("record_order", {
    p_order: {
      stripe_session_id: session.id,
      user_id: session.client_reference_id,
      email,
      amount_total: session.amount_total ?? 0,
      currency: session.currency ?? "gbp",
      shipping_name: shipping?.name ?? null,
      shipping_address: shipping?.address ?? null,
    },
    p_items: items,
  });
  if (error) throw new Error(`Failed to record order for ${session.id}: ${error.message}`);
}

interface OrderRow {
  id: string;
  created_at: string;
  amount_total: number;
  currency: string;
  status: string;
  order_items: { product_name: string; size: string; quantity: number; unit_amount: number }[];
}

export function toOrder(row: OrderRow): Order {
  return {
    id: row.id,
    createdAt: row.created_at,
    amountTotal: row.amount_total,
    currency: row.currency,
    status: row.status,
    items: row.order_items.map((i) => ({
      productName: i.product_name,
      size: i.size,
      quantity: i.quantity,
      unitAmount: i.unit_amount,
    })),
  };
}
