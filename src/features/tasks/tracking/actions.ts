"use server";

import { revalidatePath } from "next/cache";

import { fail, ok, type ActionResult } from "@/lib/action-result";
import { getCurrentUser } from "@/lib/auth";
import { can } from "@/lib/permissions";
import { createClient } from "@/lib/supabase/server";
import { fieldErrorsFromZod, firstIssueMessage } from "@/lib/zod";

import {
  blockerSchema,
  clearBlockerSchema,
  clientUpdateSchema,
  deleteClientUpdateSchema,
  shareLinkSchema,
} from "./schema";
import {
  applyShareAction,
  insertBlocker,
  insertClientUpdate,
  markBlockerCleared,
  type ShareState,
} from "./service";

/** An active actor allowed to edit tasks; RLS repeats the check in the database. */
async function requireEditor() {
  const actor = await getCurrentUser();
  if (!actor || actor.status !== "active") {
    return { ok: false as const, error: "Your session has expired. Sign in again." };
  }
  if (!can(actor, "update", "task")) {
    return { ok: false as const, error: "You do not have permission to change tasks." };
  }
  return { ok: true as const, actor, supabase: await createClient() };
}

function refresh(taskId: string) {
  revalidatePath(`/tasks/${taskId}`);
}

export async function setTaskShare(input: unknown): Promise<ActionResult<ShareState>> {
  const parsed = shareLinkSchema.safeParse(input);
  if (!parsed.success) return fail("That request is not valid.");

  const gate = await requireEditor();
  if (!gate.ok) return fail(gate.error);

  const result = await applyShareAction(
    gate.supabase,
    gate.actor,
    parsed.data.taskId,
    parsed.data.action,
  );
  if (!result.ok) return fail(result.error);

  refresh(parsed.data.taskId);
  return ok(result.state);
}

export async function postClientUpdate(input: unknown): Promise<ActionResult<{ id: string }>> {
  const parsed = clientUpdateSchema.safeParse(input);
  if (!parsed.success) {
    return fail(firstIssueMessage(parsed.error), fieldErrorsFromZod(parsed.error));
  }
  const gate = await requireEditor();
  if (!gate.ok) return fail(gate.error);

  const result = await insertClientUpdate(gate.supabase, gate.actor, parsed.data.taskId, parsed.data.body);
  if (!result.ok) return fail(result.error);

  refresh(parsed.data.taskId);
  return ok({ id: result.id });
}

export async function deleteClientUpdate(input: unknown): Promise<ActionResult<undefined>> {
  const parsed = deleteClientUpdateSchema.safeParse(input);
  if (!parsed.success) return fail("That update is not valid.");
  const gate = await requireEditor();
  if (!gate.ok) return fail(gate.error);

  const { data, error } = await gate.supabase
    .from("task_client_updates")
    .delete()
    .eq("id", parsed.data.id)
    .select("task_id")
    .maybeSingle();
  if (error) return fail(error.message);
  if (!data) return fail("That update no longer exists.");

  refresh(data.task_id);
  return ok();
}

export async function flagBlocker(input: unknown): Promise<ActionResult<{ id: string }>> {
  const parsed = blockerSchema.safeParse(input);
  if (!parsed.success) {
    return fail(firstIssueMessage(parsed.error), fieldErrorsFromZod(parsed.error));
  }
  const gate = await requireEditor();
  if (!gate.ok) return fail(gate.error);

  const result = await insertBlocker(gate.supabase, gate.actor, parsed.data.taskId, parsed.data.body);
  if (!result.ok) return fail(result.error);

  refresh(parsed.data.taskId);
  return ok({ id: result.id });
}

export async function clearBlocker(input: unknown): Promise<ActionResult<undefined>> {
  const parsed = clearBlockerSchema.safeParse(input);
  if (!parsed.success) return fail("That blocker is not valid.");
  const gate = await requireEditor();
  if (!gate.ok) return fail(gate.error);

  const result = await markBlockerCleared(gate.supabase, gate.actor, parsed.data.id);
  if (!result.ok) return fail(result.error);

  refresh(result.taskId);
  return ok();
}
