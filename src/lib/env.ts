// NEXT_PUBLIC_* values must be read with literal property access so Next.js can inline them.
export const env = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "",
  supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
  supabasePublishableKey: process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "",
  supabaseSecretKey: process.env.SUPABASE_SECRET_KEY ?? "",
  stripeSecretKey: process.env.STRIPE_SECRET_KEY ?? "",
  stripeWebhookSecret: process.env.STRIPE_WEBHOOK_SECRET ?? "",
  privateAccessCode: process.env.PRIVATE_ACCESS_CODE ?? "",
};

export const isSupabaseConfigured = Boolean(env.supabaseUrl && env.supabasePublishableKey);
export const isStripeConfigured = Boolean(env.stripeSecretKey);

/** Turns a path in public/ into a full URL. Full URLs (e.g. Supabase Storage) pass through unchanged. */
export function absoluteUrl(src: string, siteUrl = getSiteUrl()) {
  return src.startsWith("/") ? `${siteUrl}${src}` : src;
}

export function getSiteUrl(requestUrl?: string) {
  if (env.siteUrl) return env.siteUrl.replace(/\/$/, "");
  if (requestUrl) return new URL(requestUrl).origin;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return "http://localhost:3000";
}
