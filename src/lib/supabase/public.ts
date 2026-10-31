import { createClient } from "@supabase/supabase-js";
import { env } from "../env";

/** Cookie-less client for public catalogue reads. Safe to call from any server code. */
export function createPublicClient() {
  return createClient(env.supabaseUrl, env.supabasePublishableKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
