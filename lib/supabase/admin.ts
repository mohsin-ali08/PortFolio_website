import { createClient as createSupabaseClient } from "@supabase/supabase-js";

// Server-side only. Uses the service role key which bypasses RLS.
// NEVER import this into a Client Component.
export function createAdminClient() {
  return createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );
}
