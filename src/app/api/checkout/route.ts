import { NextResponse } from "next/server";
import { z } from "zod";
import { getVariantLines } from "@/lib/catalog";
import { CURRENCY, MAX_CART_QUANTITY, SHIPPING } from "@/lib/config";
import { absoluteUrl, getSiteUrl } from "@/lib/env";
import { formatDispatch } from "@/lib/format";
import { isPurchasable } from "@/lib/stock";
import { getStripe } from "@/lib/stripe";
import { getCurrentUser } from "@/lib/supabase/server";

const Body = z.object({
  items: z
    .array(
      z.object({
        variantId: z.string().min(1),
        quantity: z.number().int().min(1).max(MAX_CART_QUANTITY),
      }),
    )
    .min(1)
    .max(20),
});

/**
 * Creates a Stripe Checkout session. Prices, availability and stock are re-checked here against the
 * catalogue; nothing the browser sends about price is trusted.
 */
export async function POST(request: Request) {
  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json({ error: "Checkout isn't set up yet." }, { status: 503 });
  }

  const parsed = Body.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Your basket couldn't be read. Refresh and try again." }, { status: 400 });
  }

  const quantities = new Map<string, number>();
  for (const item of parsed.data.items) {
    quantities.set(item.variantId, (quantities.get(item.variantId) ?? 0) + item.quantity);
  }

  const lines = await getVariantLines([...quantities.keys()]);
  let subtotal = 0;
  for (const [variantId, quantity] of quantities) {
    const line = lines.get(variantId);
    if (!line) {
      return NextResponse.json({ error: "An item in your basket no longer exists. Remove it and try again." }, { status: 409 });
    }
    const label = `${line.product.name} (${line.variant.size})`;
    if (!isPurchasable(line.product)) {
      return NextResponse.json({ error: `${label} isn't available to buy yet.` }, { status: 409 });
    }
    if (line.variant.stock < quantity) {
      const left = line.variant.stock;
      return NextResponse.json(
        { error: left > 0 ? `Only ${left} left of ${label}.` : `${label} has sold out.` },
        { status: 409 },
      );
    }
    subtotal += line.product.pricePence * quantity;
  }

  const user = await getCurrentUser();
  const siteUrl = getSiteUrl(request.url);
  const shippingAmount = subtotal >= SHIPPING.freeOverPence ? 0 : SHIPPING.standardPence;

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: [...quantities].map(([variantId, quantity]) => {
      const { product, variant } = lines.get(variantId)!;
      return {
        quantity,
        price_data: {
          currency: CURRENCY,
          unit_amount: product.pricePence,
          product_data: {
            name: `${product.name}, ${product.colour}`,
            description: [`Size ${variant.size}.`, product.preorder && formatDispatch(product.dispatchEstimate)]
              .filter(Boolean)
              .join(" "),
            images: product.images
              .map((src) => absoluteUrl(src, siteUrl))
              .filter((src) => src.startsWith("https://"))
              .slice(0, 1),
            // Read back by the webhook to update stock and record the order.
            metadata: { variant_id: variant.id, product_name: product.name, size: variant.size },
          },
        },
      };
    }),
    allow_promotion_codes: true,
    shipping_address_collection: { allowed_countries: [...SHIPPING.countries] },
    shipping_options: [
      {
        shipping_rate_data: {
          type: "fixed_amount",
          display_name: shippingAmount === 0 ? `${SHIPPING.label}, free` : SHIPPING.label,
          fixed_amount: { amount: shippingAmount, currency: CURRENCY },
        },
      },
    ],
    customer_email: user?.email,
    client_reference_id: user?.id,
    success_url: `${siteUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${siteUrl}/shop`,
  });

  return NextResponse.json({ url: session.url });
}
