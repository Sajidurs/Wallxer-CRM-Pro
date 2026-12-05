import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PublicTaskView } from "@/features/tasks/tracking/components/public-task-view";
import { getPublicTask } from "@/features/tasks/tracking/queries";

/**
 * Public task tracker, reachable without a login. See docs/task-tracking.md.
 *
 * Never cached, never indexed, and the title is generic so a link preview does
 * not leak the task name to anything that scrapes a pasted URL.
 */
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Task progress",
  robots: { index: false, follow: false, nocache: true },
  referrer: "no-referrer",
};

export default async function PublicTaskPage(props: PageProps<"/t/[token]">) {
  const { token } = await props.params;
  const task = await getPublicTask(token);
  if (!task) notFound();

  return (
    <main className="min-h-dvh bg-muted/30">
      <div className="mx-auto max-w-2xl space-y-5 px-4 py-8 sm:py-12">
        <header className="flex items-center justify-between">
          <span className="text-lg font-bold tracking-tight">Wallxer</span>
          <span className="text-xs text-muted-foreground">Live task progress</span>
        </header>
        <PublicTaskView token={token} initial={task} />
        <p className="text-center text-xs text-muted-foreground">
          This page updates automatically.
        </p>
      </div>
    </main>
  );
}
