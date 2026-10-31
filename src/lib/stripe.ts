import Stripe from "stripe";
import { env, isStripeConfigured } from "./env";

let client: Stripe | null = null;

export function getStripe() {
  if (!isStripeConfigured) return null;
  client ??= new Stripe(env.stripeSecretKey);
  return client;
}
