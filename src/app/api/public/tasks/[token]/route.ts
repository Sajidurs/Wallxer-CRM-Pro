import { NextResponse } from "next/server";

import { getPublicTask } from "@/features/tasks/tracking/queries";

/**
 * Polled by the public tracking page. No session: the token in the path is the
 * credential, and the response is whatever `public_task_by_token` whitelists.
 * An unknown, disabled, or deleted link all answer the same 404.
 */
export const dynamic = "force-dynamic";

const HEADERS = {
  "Cache-Control": "private, no-store, max-age=0",
  "X-Robots-Tag": "noindex, nofollow",
  "Referrer-Policy": "no-referrer",
};

export async function GET(
  _request: Request,
  context: { params: Promise<{ token: string }> },
) {
  const { token } = await context.params;
  const task = await getPublicTask(token);

  if (!task) {
    return NextResponse.json({ error: "Not found" }, { status: 404, headers: HEADERS });
  }
  return NextResponse.json(task, { headers: HEADERS });
}
