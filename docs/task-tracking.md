# Public task tracking

Staff can share a live, read-only progress page for a task. Clients open it
with no login.

Needs `supabase/migrations/0028_task_public_tracking.sql` (not applied by the
change that adds it). After applying, `npm run types:generate` replaces the
hand-edited entries in `src/types/database.types.ts`.

## Staff

Open a task, find **Client tracking**:

- **Turn on sharing** creates the link. **Copy** copies it.
- **Turn off** makes the link return 404. Turning on again restores the same URL.
- **Regenerate link** issues a new URL and kills the old one. Use it if a link leaked.
- **Blockers**: flag what is blocking the task; **Clear** removes it.
- **Client updates**: short notes the client reads. Delete a mistaken one with the bin.

Anyone who can edit the task can do all of this. Everything typed in the update
and blocker boxes is public to link holders; keep internal notes elsewhere.

## What the public page shows

Title, status and stage, due date, checklist items with done state and a
progress bar, the latest 50 client updates, and open blockers. Nothing else:
no description, assignees, links, comments, credentials, finance, or other tasks.

The page polls every 5 seconds while the tab is visible.

## How it is secured

- Token: 32 bytes from `crypto.randomBytes`, base64url (256 bits).
- `/t/<token>` and `/api/public/tasks/<token>` read through the security-definer
  function `public_task_by_token`, called as `anon`. `anon` has no table grants.
- Unknown, disabled, and deleted-task links give the same 404.
- Pages send `noindex`, `no-referrer`, and no-store.
- Tokens are readable only by people who can edit the task.
