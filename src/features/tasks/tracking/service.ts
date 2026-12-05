import "server-only";

import { randomBytes } from "node:crypto";

import type { SupabaseClient } from "@supabase/supabase-js";

import { publicEnv } from "@/lib/env";
import type { Database } from "@/types/database.types";

import type { ShareAction } from "./schema";

/**
 * The writes behind public task tracking, shared by the server actions and the
 * MCP tools so both enforce the same rules. The client passed in is always a
 * user-scoped one: RLS (`can_edit_task`) decides whether the write is allowed.
 */
type Db = SupabaseClient<Database>;

export interface Actor {
  id: string;
  workspace_id: string;
}

export interface ShareState {
  enabled: boolean;
  url: string | null;
  rotatedAt: string | null;
}

/** 32 bytes from the OS CSPRNG, base64url: 256 bits, 43 characters. */
export function generateShareToken(): string {
  return randomBytes(32).toString("base64url");
}

export function shareUrl(token: string): string {
  return `${publicEnv.appUrl()}/t/${token}`;
}

function toState(row: { token: string; enabled: boolean; rotated_at: string } | null): ShareState {
  if (!row) return { enabled: false, url: null, rotatedAt: null };
  return {
    enabled: row.enabled,
    // A disabled link has no working URL, so none is offered for copying.
    url: row.enabled ? shareUrl(row.token) : null,
    rotatedAt: row.rotated_at,
  };
}

const SHARE_COLUMNS = "token, enabled, rotated_at";

export async function getShareState(db: Db, taskId: string): Promise<ShareState> {
  const { data } = await db
    .from("task_share_links")
    .select(SHARE_COLUMNS)
    .eq("task_id", taskId)
    .maybeSingle();
  return toState(data);
}

/**
 * Enable, disable, or regenerate. Enabling an existing row keeps its token, so
 * switching off and on again restores the same URL; regenerate is what
 * invalidates a URL that has leaked. Returns an error string on failure.
 */
export async function applyShareAction(
  db: Db,
  actor: Actor,
  taskId: string,
  action: ShareAction,
): Promise<{ ok: true; state: ShareState } | { ok: false; error: string }> {
  const { data: existing, error: readError } = await db
    .from("task_share_links")
    .select(SHARE_COLUMNS)
    .eq("task_id", taskId)
    .maybeSingle();
  if (readError) return { ok: false, error: readError.message };

  if (!existing) {
    if (action === "disable") return { ok: true, state: toState(null) };

    const { data, error } = await db
      .from("task_share_links")
      .insert({
        task_id: taskId,
        workspace_id: actor.workspace_id,
        token: generateShareToken(),
        enabled: true,
        created_by: actor.id,
      })
      .select(SHARE_COLUMNS)
      .single();
    if (error) return { ok: false, error: error.message };
    return { ok: true, state: toState(data) };
  }

  const patch =
    action === "regenerate"
      ? { token: generateShareToken(), enabled: true, rotated_at: new Date().toISOString() }
      : { enabled: action === "enable" };

  const { data, error } = await db
    .from("task_share_links")
    .update(patch)
    .eq("task_id", taskId)
    .select(SHARE_COLUMNS)
    .single();
  if (error) return { ok: false, error: error.message };
  return { ok: true, state: toState(data) };
}

export async function insertClientUpdate(
  db: Db,
  actor: Actor,
  taskId: string,
  body: string,
): Promise<{ ok: true; id: string } | { ok: false; error: string }> {
  const { data, error } = await db
    .from("task_client_updates")
    .insert({ task_id: taskId, workspace_id: actor.workspace_id, body, created_by: actor.id })
    .select("id")
    .single();
  if (error) return { ok: false, error: error.message };
  return { ok: true, id: data.id };
}

export async function insertBlocker(
  db: Db,
  actor: Actor,
  taskId: string,
  body: string,
): Promise<{ ok: true; id: string } | { ok: false; error: string }> {
  const { data, error } = await db
    .from("task_blockers")
    .insert({ task_id: taskId, workspace_id: actor.workspace_id, body, created_by: actor.id })
    .select("id")
    .single();
  if (error) return { ok: false, error: error.message };
  return { ok: true, id: data.id };
}

export async function markBlockerCleared(
  db: Db,
  actor: Actor,
  blockerId: string,
): Promise<{ ok: true; taskId: string } | { ok: false; error: string }> {
  const { data, error } = await db
    .from("task_blockers")
    .update({ cleared_at: new Date().toISOString(), cleared_by: actor.id })
    .eq("id", blockerId)
    .is("cleared_at", null)
    .select("task_id")
    .maybeSingle();
  if (error) return { ok: false, error: error.message };
  if (!data) return { ok: false, error: "That blocker no longer exists or is already cleared." };
  return { ok: true, taskId: data.task_id };
}
