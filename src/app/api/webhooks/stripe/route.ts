import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { env } from "@/lib/env";
import { recordPaidSession } from "@/lib/orders";
import { getStripe } from "@/lib/stripe";

/**
 * Stripe webhook. Subscribe to checkout.session.completed and checkout.session.async_payment_succeeded.
 * Delayed methods (e.g. some bank payments) complete unpaid and confirm later via the async event.
 */
export async function POST(request: Request) {
  const stripe = getStripe();
  if (!stripe || !env.stripeWebhookSecret) {
    return NextResponse.json({ error: "Webhook not configured." }, { status: 503 });
  }

  const signature = request.headers.get("stripe-signature");
  if (!signature) return NextResponse.json({ error: "Missing signature." }, { status: 400 });

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(await request.text(), signature, env.stripeWebhookSecret);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Invalid payload";
    return NextResponse.json({ error: `Webhook signature check failed: ${message}` }, { status: 400 });
  }

  if (
    event.type === "checkout.session.completed" ||
    event.type === "checkout.session.async_payment_succeeded"
  ) {
    const session = event.data.object;
    if (session.payment_status === "paid") {
      // Throwing returns a 500, so Stripe retries later.
      await recordPaidSession(session);
    }
  }

  return NextResponse.json({ received: true });
}
