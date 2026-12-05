import "server-only";

import { createClient as createSupabaseClient } from "@supabase/supabase-js";

import { publicEnv } from "@/lib/env";
import type { Database } from "@/types/database.types";

/**
 * Anonymous client for pages that have no session: the public task tracker.
 *
 * It carries only the anon key and no cookies, so the database sees the `anon`
 * role. That role has no table grants at all; it can call exactly the
 * security-definer functions that were granted to it (`public_task_by_token`).
 */
export function createPublicClient() {
  return createSupabaseClient<Database>(
    publicEnv.supabaseUrl(),
    publicEnv.supabaseAnonKey(),
    { auth: { autoRefreshToken: false, persistSession: false } },
  );
}
