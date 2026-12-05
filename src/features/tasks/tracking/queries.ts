import "server-only";

import { createClient } from "@/lib/supabase/server";
import { createPublicClient } from "@/lib/supabase/public";

import { SHARE_TOKEN_PATTERN, type PublicTask } from "./schema";
import { getShareState, type ShareState } from "./service";

export interface TrackingState {
  share: ShareState;
  updates: { id: string; body: string; created_at: string }[];
  blockers: { id: string; body: string; created_at: string }[];
}

/** Staff view of a task's tracking data, read as the signed-in user. */
export async function getTrackingState(taskId: string): Promise<TrackingState> {
  const supabase = await createClient();

  const [share, updates, blockers] = await Promise.all([
    getShareState(supabase, taskId),
    supabase
      .from("task_client_updates")
      .select("id, body, created_at")
      .eq("task_id", taskId)
      .order("created_at", { ascending: false })
      .limit(50),
    supabase
      .from("task_blockers")
      .select("id, body, created_at")
      .eq("task_id", taskId)
      .is("cleared_at", null)
      .order("created_at", { ascending: false }),
  ]);

  return { share, updates: updates.data ?? [], blockers: blockers.data ?? [] };
}

/**
 * The public read. Goes through the security-definer function with the anon
 * role; null means unknown, disabled, or deleted, deliberately not told apart.
 */
export async function getPublicTask(token: string): Promise<PublicTask | null> {
  if (!SHARE_TOKEN_PATTERN.test(token)) return null;

  const { data, error } = await createPublicClient().rpc("public_task_by_token", {
    p_token: token,
  });
  if (error || !data) return null;
  return data as unknown as PublicTask;
}
