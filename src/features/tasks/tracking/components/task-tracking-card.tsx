"use client";

import { AlertTriangle, Check, Copy, Link2, RefreshCw, Trash2 } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import {
  clearBlocker,
  deleteClientUpdate,
  flagBlocker,
  postClientUpdate,
  setTaskShare,
} from "../actions";
import type { TrackingState } from "../queries";

interface TaskTrackingCardProps {
  taskId: string;
  state: TrackingState;
  canEdit: boolean;
}

/**
 * Staff controls for the public tracking page: the share link, the
 * client-visible updates, and blockers. Everything written here is shown to
 * the client, which the copy says plainly — internal notes belong elsewhere.
 */
export function TaskTrackingCard({ taskId, state, canEdit }: TaskTrackingCardProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [update, setUpdate] = useState("");
  const [blocker, setBlocker] = useState("");
  const [copied, setCopied] = useState(false);

  function run<T>(work: () => Promise<{ ok: true; data: T } | { ok: false; error: string }>, after?: () => void) {
    startTransition(async () => {
      const result = await work();
      if (!result.ok) {
        toast.error(result.error);
        return;
      }
      after?.();
      router.refresh();
    });
  }

  function share(action: "enable" | "disable" | "regenerate") {
    run(() => setTaskShare({ taskId, action }), () => {
      toast.success(
        action === "enable"
          ? "Sharing is on."
          : action === "disable"
            ? "Sharing is off. The link no longer works."
            : "New link created. The old one no longer works.",
      );
    });
  }

  async function copy(url: string) {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy. Select the link and copy it by hand.");
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Link2 className="size-4" />
          Client tracking
          {state.share.enabled && <Badge variant="secondary">Shared</Badge>}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-5 text-sm">
        <div className="space-y-2">
          {state.share.enabled && state.share.url ? (
            <>
              <div className="flex gap-2">
                <Input readOnly value={state.share.url} onFocus={(e) => e.currentTarget.select()} aria-label="Public link" />
                <Button type="button" variant="outline" onClick={() => copy(state.share.url!)}>
                  {copied ? <Check /> : <Copy />}
                  {copied ? "Copied" : "Copy"}
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                Anyone with this link can see the title, status, due date, subtasks, updates and
                blockers below. Nothing else.
              </p>
              {canEdit && (
                <div className="flex flex-wrap gap-2">
                  <Button type="button" variant="outline" size="sm" disabled={isPending} onClick={() => share("regenerate")}>
                    <RefreshCw />
                    Regenerate link
                  </Button>
                  <Button type="button" variant="outline" size="sm" disabled={isPending} onClick={() => share("disable")}>
                    Turn off
                  </Button>
                </div>
              )}
            </>
          ) : (
            <>
              <p className="text-muted-foreground">
                Sharing is off. Turn it on to give your client a live progress page, no login needed.
              </p>
              {canEdit && (
                <Button type="button" size="sm" disabled={isPending} onClick={() => share("enable")}>
                  Turn on sharing
                </Button>
              )}
            </>
          )}
        </div>

        <div className="space-y-2 border-t pt-4">
          <h3 className="flex items-center gap-2 font-medium">
            <AlertTriangle className="size-4 text-destructive" />
            Blockers
          </h3>
          {state.blockers.length === 0 && (
            <p className="text-muted-foreground">Nothing is blocking this task.</p>
          )}
          <ul className="space-y-2">
            {state.blockers.map((item) => (
              <li key={item.id} className="flex items-start gap-2">
                <div className="min-w-0 flex-1">
                  <p className="whitespace-pre-wrap">{item.body}</p>
                  <p className="text-xs text-muted-foreground">
                    {formatDistanceToNow(new Date(item.created_at))} ago
                  </p>
                </div>
                {canEdit && (
                  <Button type="button" variant="outline" size="sm" disabled={isPending} onClick={() => run(() => clearBlocker({ id: item.id }))}>
                    Clear
                  </Button>
                )}
              </li>
            ))}
          </ul>
          {canEdit && (
            <div className="flex gap-2">
              <Input
                value={blocker}
                onChange={(e) => setBlocker(e.target.value)}
                placeholder="What is blocking this? (client can see it)"
                maxLength={500}
                aria-label="New blocker"
              />
              <Button
                type="button"
                variant="outline"
                disabled={isPending || blocker.trim().length === 0}
                onClick={() => run(() => flagBlocker({ taskId, body: blocker }), () => setBlocker(""))}
              >
                Flag
              </Button>
            </div>
          )}
        </div>

        <div className="space-y-2 border-t pt-4">
          <h3 className="font-medium">Client updates</h3>
          {canEdit && (
            <div className="space-y-2">
              <Textarea
                value={update}
                onChange={(e) => setUpdate(e.target.value)}
                placeholder="Write an update for the client. Do not include internal notes."
                maxLength={2000}
                aria-label="New client update"
              />
              <Button
                type="button"
                size="sm"
                disabled={isPending || update.trim().length === 0}
                onClick={() => run(() => postClientUpdate({ taskId, body: update }), () => setUpdate(""))}
              >
                Post update
              </Button>
            </div>
          )}
          {state.updates.length === 0 ? (
            <p className="text-muted-foreground">No client updates yet.</p>
          ) : (
            <ul className="divide-y">
              {state.updates.map((item) => (
                <li key={item.id} className="flex items-start gap-2 py-2">
                  <div className="min-w-0 flex-1">
                    <p className="whitespace-pre-wrap">{item.body}</p>
                    <p className="text-xs text-muted-foreground">
                      {formatDistanceToNow(new Date(item.created_at))} ago
                    </p>
                  </div>
                  {canEdit && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="size-7 shrink-0 text-muted-foreground"
                      aria-label="Delete update"
                      disabled={isPending}
                      onClick={() => run(() => deleteClientUpdate({ id: item.id }))}
                    >
                      <Trash2 />
                    </Button>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
