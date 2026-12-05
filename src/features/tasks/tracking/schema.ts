import { z } from "zod";

/** What `public_task_by_token` returns. This is the entire public surface. */
export interface PublicTask {
  title: string;
  status: string;
  due_at: string | null;
  completed_at: string | null;
  updated_at: string;
  checklist: { title: string; is_done: boolean }[];
  updates: { body: string; created_at: string }[];
  blockers: { body: string; created_at: string }[];
}

/** Matches the database's token_shape check: 43+ base64url characters. */
export const SHARE_TOKEN_PATTERN = /^[A-Za-z0-9_-]{43,128}$/;

function trimmedText(max: number, tooLong: string, empty: string) {
  return z
    .string()
    .max(max, tooLong)
    .transform((value) => value.trim())
    .refine((value) => value.length > 0, empty);
}

export const clientUpdateSchema = z.object({
  taskId: z.uuid(),
  body: trimmedText(2000, "That update is too long", "Write an update"),
});

export const blockerSchema = z.object({
  taskId: z.uuid(),
  body: trimmedText(500, "That blocker is too long", "Describe what is blocking the task"),
});

export const clearBlockerSchema = z.object({ id: z.uuid() });
export const deleteClientUpdateSchema = z.object({ id: z.uuid() });

export const shareLinkSchema = z.object({
  taskId: z.uuid(),
  action: z.enum(["enable", "disable", "regenerate"]),
});

export type ShareAction = z.infer<typeof shareLinkSchema>["action"];
