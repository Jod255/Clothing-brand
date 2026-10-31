import { createClient } from "@supabase/supabase-js";
import { env } from "../env";

/**
 * Bypasses row-level security. Server-only: used by the Stripe webhook and sign-up API.
 * Never import this from a client component.
 */
export function createAdminClient() {
  if (!env.supabaseUrl || !env.supabaseSecretKey) {
    throw new Error("SUPABASE_SECRET_KEY and NEXT_PUBLIC_SUPABASE_URL must be set.");
  }
  return createClient(env.supabaseUrl, env.supabaseSecretKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
