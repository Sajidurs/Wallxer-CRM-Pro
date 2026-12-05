"use client";

import { AlertTriangle, CalendarDays, Check, Circle } from "lucide-react";
import { format, formatDistanceToNow, isPast } from "date-fns";
import { useEffect, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

import { TASK_STATUS_LABELS, type TaskStatus } from "../../schema";
import type { PublicTask } from "../schema";

const POLL_MS = 5000;

/** The forward path a client reads as "stage". Blocked is shown separately. */
const STAGES: TaskStatus[] = ["todo", "in_progress", "review", "done"];

interface PublicTaskViewProps {
  token: string;
  initial: PublicTask;
}

/**
 * The client's live page. It polls the public route every few seconds while the
 * tab is visible, so staff changes appear without a refresh. Polling rather
 * than realtime because realtime would need an anon read policy on the tables
 * this page must never expose.
 */
export function PublicTaskView({ token, initial }: PublicTaskViewProps) {
  const [task, setTask] = useState(initial);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    let stopped = false;
    let timer: ReturnType<typeof setTimeout> | undefined;

    async function tick() {
      if (stopped) return;
      if (document.visibilityState === "visible") {
        try {
          const response = await fetch(`/api/public/tasks/${encodeURIComponent(token)}`, {
            cache: "no-store",
          });
          if (response.status === 404) {
            if (!stopped) setGone(true);
            return;
          }
          if (response.ok && !stopped) {
            setTask((await response.json()) as PublicTask);
            setGone(false);
          }
        } catch {
          // Offline or a blip: keep what is on screen and try again.
        }
      }
      if (!stopped) timer = setTimeout(tick, POLL_MS);
    }

    function onVisible() {
      if (document.visibilityState === "visible") {
        clearTimeout(timer);
        void tick();
      }
    }

    timer = setTimeout(tick, POLL_MS);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      stopped = true;
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [token]);

  if (gone) {
    return (
      <p className="rounded-xl border bg-card p-6 text-center text-sm text-muted-foreground">
        This tracking link is no longer active.
      </p>
    );
  }

  const done = task.checklist.filter((item) => item.is_done).length;
  const total = task.checklist.length;
  const percent = task.status === "done" ? 100 : total === 0 ? 0 : Math.round((done / total) * 100);
  const due = task.due_at ? new Date(task.due_at) : null;
  const overdue = due !== null && isPast(due) && task.status !== "done";
  const blocked = task.blockers.length > 0 || task.status === "blocked";
  const stageIndex = STAGES.indexOf(task.status as TaskStatus);

  return (
    <div className="space-y-5">
      <section className="space-y-3 rounded-xl border bg-card p-5">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant={task.status === "done" ? "default" : "secondary"}>
            {TASK_STATUS_LABELS[task.status as TaskStatus] ?? task.status}
          </Badge>
          {blocked && <Badge variant="destructive">Blocked</Badge>}
          {overdue && <Badge variant="outline">Past due date</Badge>}
        </div>
        <h1 className="text-2xl font-semibold leading-tight">{task.title}</h1>

        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <CalendarDays className="size-4" />
          {due ? <span>Due {format(due, "d MMM yyyy")}</span> : <span>No due date set</span>}
        </div>

        <ol className="flex items-center gap-1 pt-1" aria-label="Stage">
          {STAGES.map((stage, index) => (
            <li key={stage} className="flex-1">
              <div
                className={cn(
                  "h-1.5 rounded-full",
                  stageIndex >= index ? "bg-primary" : "bg-border",
                )}
              />
              <div
                className={cn(
                  "mt-1 text-[11px]",
                  stageIndex === index ? "font-medium" : "text-muted-foreground",
                )}
              >
                {TASK_STATUS_LABELS[stage]}
              </div>
            </li>
          ))}
        </ol>
      </section>

      {task.blockers.length > 0 && (
        <section className="space-y-2 rounded-xl border border-destructive/40 bg-destructive/5 p-5">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-destructive">
            <AlertTriangle className="size-4" />
            Currently blocked
          </h2>
          <ul className="space-y-2">
            {task.blockers.map((blocker) => (
              <li key={`${blocker.created_at}-${blocker.body}`} className="text-sm">
                <p className="whitespace-pre-wrap">{blocker.body}</p>
                <p className="text-xs text-muted-foreground">
                  Since {formatDistanceToNow(new Date(blocker.created_at))} ago
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="space-y-3 rounded-xl border bg-card p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold">Progress</h2>
          <span className="text-xs text-muted-foreground">
            {total > 0 ? `${done} of ${total} done · ${percent}%` : `${percent}%`}
          </span>
        </div>
        <div
          className="h-2 w-full overflow-hidden rounded-full bg-border"
          role="progressbar"
          aria-valuenow={percent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Progress"
        >
          <div
            className="h-full rounded-full bg-primary transition-[width] duration-500"
            style={{ width: `${percent}%` }}
          />
        </div>
        {total > 0 && (
          <ul className="divide-y">
            {task.checklist.map((item, index) => (
              <li key={`${index}-${item.title}`} className="flex items-center gap-2.5 py-2 text-sm">
                {item.is_done ? (
                  <Check className="size-4 shrink-0 text-primary" />
                ) : (
                  <Circle className="size-4 shrink-0 text-muted-foreground" />
                )}
                <span className={cn(item.is_done && "text-muted-foreground line-through")}>
                  {item.title}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="space-y-3 rounded-xl border bg-card p-5">
        <h2 className="text-sm font-semibold">Updates</h2>
        {task.updates.length === 0 ? (
          <p className="text-sm text-muted-foreground">No updates yet.</p>
        ) : (
          <ul className="space-y-4">
            {task.updates.map((update) => (
              <li key={`${update.created_at}-${update.body}`}>
                <p className="whitespace-pre-wrap text-sm">{update.body}</p>
                <p className="text-xs text-muted-foreground">
                  {format(new Date(update.created_at), "d MMM yyyy, HH:mm")}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
