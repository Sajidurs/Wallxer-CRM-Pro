# Changelog

Working memory for the Agency CRM. Read this **and** `SYSTEM_DESIGN.md` before starting any work.
Update this file at the end of every work session, before you stop.

---

## How to update this file

1. Read **Current State** to learn what exists right now.
2. Read **Next Up** to learn what to work on.
3. Do the work.
4. Before finishing:
   - Add an entry under **Unreleased** describing what you did.
   - Update **Current State** so it stays accurate.
   - Update **Next Up**.
   - If you made a design decision, add it to the **Decision Log** with the reason.
   - If you left something broken or half done, add it to **Known Issues**. Do not hide it.
5. If you changed the design itself, also edit `SYSTEM_DESIGN.md` in the same session.

**Entry format**

```
### YYYY-MM-DD — Short title
**Added / Changed / Fixed / Removed / Deprecated**
- What changed, in one line each.

**Files touched:** path/one.ts, path/two.tsx
**Migration:** supabase/migrations/0007_xxx.sql (or: none)
**Notes:** anything the next person must know.
```

**Categories:** Added, Changed, Fixed, Removed, Deprecated, Security.

**Rules**

- One entry per session, not per file.
- Write what changed and why, not a list of function names.
- Always record whether a migration was created. This is the single most common cause of a
  broken local environment.
- Never delete old entries. Move released ones into a version section.

---

## Current State

**Last updated:** 2026-09-25
**Phase:** 7 in progress. CSV import done; comments, global search, Sentry and a trash view remain.
**Deployed:** yes — https://wallxer-crm-pro.vercel.app
**Supabase project:** `wjtokyywsuummyaumyty`, free tier
**Repo:** https://github.com/Sajidurs/Wallxer-CRM-Pro, branch `main`

### What exists

- Next 16 app: App Router, TypeScript, Tailwind v4, shadcn/ui (radix / nova preset).
- Supabase clients for browser, server, and service role.
- `src/proxy.ts`: session refresh and the logged-out redirect.
- Login page, protected `(app)` route group, app shell with sidebar, topbar, and user menu.
- Dashboard shell with placeholder counters. Stub pages for every unbuilt sidebar route.
- Users management: add, change role, suspend, reactivate, reset password, own profile.
- MCP at `/api/mcp` and Settings → API keys. Migration `0027_bot_api_keys.sql` is not applied. See `docs/mcp.md`.
- Contacts: list with search and filters, create, edit, soft delete with undo, detail page.
- Workspace `Agency` and all five brands seeded. Two real users: one super admin, one manager.

### Modules status

| Module                            | Status               | Notes                                    |
| --------------------------------- | -------------------- | ---------------------------------------- |
| Foundation (auth, workspace, RLS) | Done, deployed       | Complete                                 |
| Users management                  | Done, deployed       | Email-invite path untested, no SMTP      |
| Contacts                          | Done, deployed       | CSV import is still Phase 7              |
| Projects, credentials, files      | Done                 | Files attach to contacts too             |
| Tasks                             | Done                 | List and board; calendar view deferred   |
| Pipeline                          | Done                 | Deal values hidden until settings flip   |
| Dashboard                         | Done                 | Counts through views; activity feed live |
| Polish and search                 | In progress          | CSV import done; comments, search remain |

### Migrations applied

| Migration              | Applied to `wjtokyywsuummyaumyty` |
| ---------------------- | --------------------------------- |
| `0001_foundation.sql`  | Yes, 2026-09-24                   |
| `0002_rls_helpers.sql` | Yes, 2026-09-24                   |
| `0003_users_management.sql` | Yes, 2026-09-24              |
| `0004_contacts.sql`    | Yes, 2026-09-24                   |
| `0005_projects.sql`    | Yes, 2026-09-24                   |
| `0006_credentials.sql` | Yes, 2026-09-24                   |
| `0007_credentials_search_path_fix.sql` | Yes, 2026-09-24  |
| `0008_attachments.sql` | Yes, 2026-09-24                   |
| `0009_fix_attachment_soft_delete.sql` | Yes, 2026-09-24 |
| `0010_attachment_authorship.sql` | Yes, 2026-09-24      |
| `0011_tasks.sql`       | Yes, 2026-09-25                   |
| `0012_resource_links.sql` | Yes, 2026-09-25                |
| `0013_pipeline.sql`    | Yes, 2026-09-25                   |
| `0014_activity_log.sql` | Yes, 2026-09-25                  |
| `0015_dashboard_views.sql` | Yes, 2026-09-25               |
| `0016_fix_activity_label.sql` | Yes, 2026-09-25            |
| `0017_lock_credential_key.sql` | Yes, 2026-09-25          |
| `0018_task_checklist.sql` | Yes, 2026-09-25                |
| `0019_finance.sql`     | Yes, 2026-09-26                   |
| `0020_restore_profile_guard.sql` | Yes, 2026-09-26         |
| `0021_member_permissions.sql` | Yes, 2026-09-26            |
| `0022_avatar_cleanup.sql` | Yes, 2026-09-26                |
| `0023_invoices.sql`    | Yes, 2026-09-27                   |
| `0024_credential_vault_links.sql` | Yes, 2026-09-28       |
| `0025_renewals.sql`    | Yes, 2026-09-28                   |
| `0026_proposals.sql`   | In the repo before this change. Not re-checked here. |
| `0027_bot_api_keys.sql`| **No. File only. Do not apply until reviewed.** |
| `0028_task_public_tracking.sql`| **No. File only. Do not apply until reviewed.** |
| `seed.sql`             | Yes, 2026-09-24                   |

### Environment variables in use

Set in `.env.local`, which is gitignored. `.env.example` lists them with no values.

`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`,
`NEXT_PUBLIC_APP_URL`, plus `SUPABASE_PROJECT_REF`, `SUPABASE_DB_PASSWORD`, and
`SUPABASE_ACCESS_TOKEN` for the CLI, and `SUPABASE_EMAIL_ENABLED`.

`CREDENTIAL_ENCRYPTION_KEY` is **unused and stays empty**. Credentials are encrypted inside the
database with a key held in Supabase Vault, not in application code, so that variable belongs to
the application-layer fallback that was not taken. `SENTRY_DSN` is Phase 7.

### Useful commands

| Command                    | Does                                                     |
| -------------------------- | -------------------------------------------------------- |
| `npm run db:push`          | Applies pending migrations to the linked project         |
| `npm run db:seed`          | Runs `seed.sql` against the linked project               |
| `npm run types:generate`   | Regenerates `src/types/database.types.ts`                |
| `npm run bootstrap:admin`  | Creates or promotes a super admin                        |
| `npm run verify:rls`       | Asserts the policies hold. Needs `CHECK_EMAIL` and `CHECK_PASSWORD` |
| `npm run verify:schemas`   | Asserts every Zod schema is idempotent. Run after touching one     |
| `npm run backup`           | Logical backup to `backups/<timestamp>/`. See RESTORE.md            |
| Import contacts            | `/contacts/import` — CSV, deduplicated on email                     |
| `curl <url>/api/health`    | Says which commit is actually deployed                             |

---

## Next Up

**Phase 7, Polish.** The last phase. Section 9 lists: global search, activity feed, CSV import,
comments, Sentry, empty states. The activity feed shipped with Phase 6, so what remains:

1. **CSV import for contacts** — the one that matters most, given the existing lists. Section 8.2:
   it must write through the same Zod schema and server action as the manual form, so validation
   cannot diverge. Decide the deduplication rule first — it is still open question 2 in section 14:
   match on email, or email plus phone?
2. **`comments`** from section 5.6, the fourth shared subsystem. Same polymorphic shape as
   `attachments` and `resource_links`, so follow those rather than inventing a third pattern.
   `comments.mentions` already exists for notifications later.
3. **Global search** across contacts, projects, tasks, and deals. Contacts already has a
   `search_vector`; the others would need one, or a shared search view.
4. **Sentry**, free tier, with `SENTRY_DSN`.
5. A trash view, so a soft-deleted record can be restored without the Undo toast or a hand-written
   query. Currently a Known Issue for contacts.

**Before or alongside Phase 7, two operational gaps that are not features:**

- **Backups.** Section 10 calls this the one free-tier gap that can actually hurt, and the database
  now holds real client data and encrypted credentials. A weekly `pg_dump` to Drive closes it.
- **Custom SMTP**, so email invites and password resets work at all.

**Definition of done for Phase 7:** an existing contact list imports without duplicates, any record
can be commented on, and one search box finds anything.

---

## Unreleased

### 2026-12-05 — Public task tracking links

**Added**

- Staff can turn on a share link for any task from the task page (**Client
  tracking** card): copy it, turn it off, or regenerate it. Regenerating
  invalidates the old URL; turning off and on again restores the same one.
- `/t/<token>` is a public, login-free, `noindex` page showing the task's title,
  stage, due date, progress and checklist, client updates, and open blockers.
  It polls `/api/public/tasks/<token>` every 5 seconds while the tab is visible,
  so staff changes show up without a refresh.
- Staff can post client-visible updates and flag/clear blockers on the same card.
- MCP tools: `get_task_share_link`, `set_task_share_link`,
  `add_task_client_update`, `add_task_blocker`, `clear_task_blocker`.

**Security**

- Tokens are 32 bytes from the Node CSPRNG (256 bits), base64url. The database
  rejects shorter ones.
- The public read is one security-definer function, `public_task_by_token`,
  granted to `anon`. It names every field it returns; description, assignees,
  links, credentials, finance, and other tasks are not reachable. Unknown,
  disabled, and deleted all return the same 404. No anon policy or grant was
  added to any existing table.
- Polling was chosen over Supabase realtime because realtime would need anon
  read access to the tables this page must not expose.
- `proxy.ts` skips the session client for `/t` and `/api/public`, and sets
  `X-Robots-Tag: noindex`, `Referrer-Policy: no-referrer`, and no-store.

**Files touched:** supabase/migrations/0028_task_public_tracking.sql, src/features/tasks/tracking/*, src/app/t/[token]/page.tsx, src/app/api/public/tasks/[token]/route.ts, src/lib/supabase/public.ts, src/proxy.ts, src/features/mcp/tools/tasks.ts, src/app/(app)/tasks/[id]/page.tsx, src/types/database.types.ts (hand-edited; regenerate after applying), docs/mcp.md, docs/task-tracking.md
**Migration:** `supabase/migrations/0028_task_public_tracking.sql` — **not applied**. The task page queries the new tables, so apply it before deploying this code.
**Notes:** Share tokens are stored in plain text so staff can copy the link later; only people who can edit the task can read them (RLS). Blocker and update text is client-visible by design.

### 2026-11-30 — MCP key migration can be applied

**Fixed**

- `0027_bot_api_keys.sql` no longer puts a subquery in a CHECK constraint.
  Postgres rejects that (`0A000`). Scope rules are unchanged: only read, write,
  and finance, at least one, no duplicates, no nulls. The file is still
  version 0027 because it never landed in `schema_migrations`.

**Migration:** `supabase/migrations/0027_bot_api_keys.sql` — **not applied**.

### 2026-11-28 — MCP for assistants

**Added**

- Remote MCP at `/api/mcp` (Streamable HTTP) so an assistant can read and update
  the CRM with a bearer key instead of a browser session. The key acts as a
  linked profile, so RLS and finance access still apply. Scopes are read, write,
  and finance. Write calls are logged in `mcp_audit_log`. No delete tools, and
  credentials are metadata only.
- Settings → API keys, for admins. The raw key is shown once; only its hash is stored.

**Files touched:** `src/app/api/mcp/route.ts`, `src/features/mcp/`, `src/features/bots/`,
`src/app/(app)/settings/bots/page.tsx`, `src/proxy.ts`, `docs/mcp.md`

**Migration:** `supabase/migrations/0027_bot_api_keys.sql` — **not applied**. Do not run it
against production as part of this change.

**Notes:** No new environment variable. Connecting a client is in `docs/mcp.md`.

### 2026-10-26 — Proposals, and Commerce Waver

**Added**

- **Commerce Waver**, a fifth company. Inserted read-first: the script printed the existing brands,
  confirmed no case-insensitive name collision, picked an unused colour (`#db2777`) and inserted at
  `position = max + 1`. Boost, Falah Chat, Aim Locksmith and Wallxer were re-read afterwards and are
  untouched. The script was then deleted.
- **Proposals** — pick a client, write what you are offering, send them the PDF. A new module at
  `/proposals`, modelled closely on Invoices because it is the same document at an earlier moment:
  the same letterhead, the same client, the same priced lines. An accepted proposal therefore
  already holds everything an invoice needs.

**The shape of it**

- **Fixed sections, not a text box.** Overview, Scope of work, Deliverables, Timeline, Investment and
  Terms. Every one optional — a blank section is not printed, so the structure is a prompt rather
  than an obligation, and a one-paragraph proposal still reads properly. The order lives once, in
  `PROPOSAL_SECTIONS`, and drives the form and the document alike.
- **Optional priced lines**, the same shape as invoice lines and with the same generated
  `amount_minor` column, so a line total can never disagree with the figures beside it. With no
  lines the pricing table is left off the document entirely — a retainer conversation does not have
  to invent a price to use this.
- **Its own numbering**, `WLX-P0001`, from a `proposal_counter` separate from `invoice_counter`.
  Sharing the counter would mean a sent proposal burning an invoice number and leaving a gap in the
  books. The `P` also keeps the two apart at a glance in a client's inbox.
- **Draft → sent → accepted/declined**, with the letterhead and client details frozen onto it the
  first time it leaves draft, and a draft refusing to be edited once sent. A proposal is the one
  document that gets argued over later; the copy the client holds and the copy here must not drift.
- **Sending is a `mailto:` link**, not a mail server. It opens the user's own mail client addressed
  to the contact with a subject and opening line filled in; they attach the PDF they just saved. It
  goes from their real address, lands in their Sent folder and threads when the client replies —
  all of which a server sending on their behalf would have to work to imitate. SMTP stays deferred.

**Permissions** — workspace-wide, like Projects and Renewals, **not** behind the Finance grant that
Invoices sit behind. Writing a proposal is sales work, and the person who would run the project is
usually the one who should be able to draft it; it carries no bank details of its own and touches no
ledger. Deleting stays with managers, enforced by `guard_proposal_edit` exactly as Renewals does.
Flagging this because it is a deliberate divergence from Invoices and is one predicate in four
places to reverse if it should have been the other way.

**Files touched:** `supabase/migrations/0026_proposals.sql`, `src/features/proposals/schema.ts`,
`src/features/proposals/queries.ts`, `src/features/proposals/actions.ts`,
`src/features/proposals/components/{proposal-form,proposal-document,proposal-actions}.tsx`,
`src/app/(app)/proposals/{page.tsx,new/page.tsx,[id]/page.tsx,[id]/edit/page.tsx}`,
`src/components/layout/nav-config.ts`

**Migration:** `supabase/migrations/0026_proposals.sql` — purely additive. One enum
(`proposal_status`), one column (`brands.proposal_counter`, defaulted, so no existing row is
rewritten), two new tables. Nothing existing is altered or dropped.

**Notes:**

- The migration carries the three lessons this schema has already paid for: the SELECT policy does
  not filter `deleted_at` (0009/0021 — an UPDATE's resulting row must still satisfy SELECT, or the
  soft delete that creates it is rejected); `sync_proposal_subtotal` branches on `tg_op` before
  touching any record field (0016); and both reused helpers were read at their newest definition
  rather than assumed (0019/0020).
- `next_proposal_number` falls back to the first three letters of the company name when
  `invoice_prefix` is unset. The five current companies derive BOO, FAL, AIM, WAL and COM — all
  distinct — but two unprefixed companies that began with the same three letters would collide on
  `proposals_number_key` after the counter had already advanced. Invoices have had exactly this
  exposure since 0023; this inherits it rather than diverging. Setting an explicit prefix on each
  company removes it.

### 2026-09-30 — Hydration warning from a browser extension

**Fixed**

`<body>` now carries `suppressHydrationWarning`, alongside the `<html>` that already had it.

The reported error was React finding `contenteditable="false"` on `<body>` in the server HTML and not
in its own render. Nothing in this codebase sets that attribute, and neither does any dependency —
both were grepped. It comes from a browser extension: Grammarly and similar write `contenteditable`
and `data-*` attributes onto the body before the React bundle loads, so React reads them as part of
the server HTML and reports a mismatch it can neither explain nor fix. Next's own error text lists
this as a cause.

**Notes:**

- **This is a development-only symptom.** Production React does not emit the verbose hydration
  warning, which is why the deployed build showed nothing under the same conditions. Nothing was
  broken for anyone using the app; the console was noisy for whoever had the extension installed.
- **The suppression is scoped, not a blanket silence.** React reads `suppressHydrationWarning` from
  the props of the element it is checking, so it covers `body`'s own attributes and text and nothing
  else — confirmed by reading the reconciler rather than trusting the documentation: the flag is
  consulted as `props.suppressHydrationWarning` at each element, and a child's props do not inherit
  it. A genuine mismatch inside a page still reports.
- **Honestly: the original error was not reproduced locally.** A simulated extension — a script
  injected at document start that stamps the attribute onto `<body>` the instant it exists — did not
  make React complain, on either a development or a production build. Real extensions do more than
  set one attribute, and the timing is theirs, not mine. So the fix rests on the diagnosis being
  sound (the attribute is provably not ours) and on the remedy being the documented one, not on a
  reproduction. If the warning returns, that is the thing to say.
- Two of the attempts to reproduce it were invalid for a duller reason: a leftover `next dev` was
  holding port 3000, and Next 16 refuses to start a second development server for the same
  directory, so those runs were measuring a page that never loaded.

**Files touched:** `src/app/layout.tsx`

**Migration:** none


### 2026-09-30 — The application does not print

**Fixed**

A printed invoice carried the app's chrome across the top: the sidebar toggle, the "Invoices"
breadcrumb, and the signed-in user's photo and name. The invoice's own action bar already had
`print:hidden`; the shell around it never did.

- **The topbar is hidden when printing.** Done in the component rather than on the invoice page,
  because a breadcrumb and an account menu have no business on paper whichever page produced them.
- **The sidebar too**, targeted by `data-slot` in CSS: the primitive renders through three branches —
  a plain column, a mobile sheet, and the desktop group — and the mobile one is a Radix portal on the
  body, outside any wrapper a class could reach.
- **The content area drops its reading-width cap and padding on paper**, so a printed invoice uses
  the page instead of sitting in a narrow column with a wide margin. It now starts at the page edge.
- Floating overlays — toasts, dialog and sheet backdrops, popovers — are hidden rather than
  un-pinned. Making a fixed overlay `static` would drop an open toast into the middle of the printed
  document instead of removing it.

**Notes:**

- Verified by emulating print media in a real browser and asking what actually occupies space, which
  is the only way to check a print stylesheet: the topbar, sidebar, action buttons, breadcrumb, user
  name and status chip all disappear, while the INVOICE heading, number, letterhead, address, line
  items, total and bank block all survive. 17 of 17, and the same check confirms the chrome is still
  there on screen.

**Incident:** the test for this wrote a placeholder bank block onto the live Wallxer company record,
overwriting whatever was there. It was cleared as soon as it was noticed — a fictional account number
on an invoice is worse than a blank one — and no invoice had frozen it into a snapshot, so nothing
sent carries it. The bank details on that company now need re-entering. The lesson is narrow and
sharp: a test that needs a record in a particular state must create its own, not edit the one the
business uses.

**Files touched:** `src/components/layout/topbar.tsx`, `src/app/(app)/layout.tsx`,
`src/app/globals.css`

**Migration:** none


### 2026-09-28 — Renewals

**Added**

A tab for the recurring things sold to clients — hosting, domains, tool licences like Elementor Pro
and WP Rocket — with who took each one, when it started, when it last renewed, when it next falls
due, and what is already overdue.

- **`/renewals`**, ordered by what is due next, with filters for overdue, the next 30 days and the
  next 90, and by category.
- **A "Mark renewed" action** that rolls the cycle forward by one period and records the date that
  was due as the last renewal.
- **A count in the sidebar** of what is overdue or falls due inside thirty days — not a total,
  because a badge showing "31" when nothing needs doing teaches people to ignore it.
- Monthly, quarterly, half-yearly, yearly and biennial cycles; price to the client and cost to you,
  both optional; auto-renew or manual; a login URL and notes.

**Notes:**

- **Named for the question, not the noun.** The record is a subscription, but nobody opens this
  screen to browse subscriptions — they open it because something is about to lapse. The table is
  `renewals` too: one name throughout beats a `renewals` tab reading a `subscriptions` table.
- **`overdue` is not a column.** It is `next_renewal_on < today`, and a stored copy would be wrong
  every morning until something happened to write to the row.
- **The date arithmetic is a database function.** Adding a month to 31 January gives 3 March in
  JavaScript and 28 February in Postgres, and the second is what a billing cycle actually does. Both
  that and 29 February plus a year are asserted in `verify:rls`, because this is the kind of bug
  that surfaces once a year on someone else's renewal date.
- **Renewing rolls forward from the date that was due, not from today**, so a renewal paid three
  days late keeps its anniversary instead of drifting later every year.
- Renewing something marked lapsed brings it back to active, because that is what paying an overdue
  invoice means.
- **Workspace-wide, like projects, not behind the Finance grant.** The person who notices a domain
  is about to expire is not always the person who holds finance access. Deleting stays with
  managers, as it does for every record the business is made of. The price and cost fields are
  visible to members as a consequence — say so if that should change, it is one predicate.
- The annual figure normalises every cycle to a year so a monthly line and a biennial one can be
  compared, and it is reported per currency rather than summed across them.
- **6 new RLS checks and 4 new schema checks.** 43/43 idempotent, 115/122 RLS — the seven being the
  long-standing self-demotion artifact in the suite.
- Verified end to end against the production build: the month-end arithmetic, the late-renewal
  anniversary, the lapsed-to-active revival, the constraint that refuses a renewal dated before its
  own start, the overdue and 30-day filters narrowing correctly, and a member able to edit but not
  delete. 19 of 19.
- The nav count query moved into the renewals module after the linter refused `Date.now()` in a
  component body — React Compiler treats it as impure, and it was right to: that arithmetic belongs
  with the query, not in the layout.

**Files touched:** `supabase/migrations/0025_renewals.sql`, `src/features/renewals/**`,
`src/app/(app)/renewals/**`, `src/app/(app)/layout.tsx`,
`src/components/layout/{nav-config,app-sidebar}.tsx`, `scripts/{verify-rls.mjs,verify-schemas.ts}`

**Migration:** 0025_renewals.sql — applied


### 2026-09-28 — Excel import, contact export, and estimates in hours

**Added**

- **Excel upload for the contact importer.** Drop an `.xlsx` on the same page as a CSV; everything
  from the mapping step onwards is the path that already existed.
- **Export contacts as CSV**, from a button on the contacts page.

**Changed**

- **Task estimates are entered and shown in hours**, not minutes, in quarter-hour steps.

**Notes:**

- **The spreadsheet is converted to CSV on the server, not in the browser.** The importer already
  had a parser, a mapping screen and a server action that re-parses whatever the browser sent; an
  `.xlsx` is turned into CSV by `/api/contacts/xlsx` and fed into that. Excel and CSV therefore share
  one path from mapping onwards, so there is no second place for the two to disagree — and no
  spreadsheet library ships to visitors of a page most of them never open.
- **`read-excel-file` rather than the obvious choices.** This project has its own CSV parser because
  CSV is thirty lines and a dependency would be larger than the problem. An `.xlsx` is a ZIP of XML
  with shared string tables, so the calculus inverts. `exceljs` was tried first and rejected: it
  pulls a `uuid` with an open advisory, and a permanent `npm audit` warning on a codebase holding
  client credentials is a poor trade for a file format. `read-excel-file` is read-only, focused, and
  audits clean.
- **The export's columns are the importer's own field labels, in its order**, so an export can be
  opened, edited and imported straight back without remapping a column. A format you can only read
  is half a feature. Verified: all sixteen importable columns auto-map, none claimed twice.
- The export carries a UTF-8 BOM. Without it Excel on Windows reads the file as the system codepage
  and turns every non-Latin name into mojibake.
- Tags export joined with semicolons, because the importer splits on them and a comma would need
  quoting to survive its own column.
- The export reads through the signed-in user's client, so RLS decides what leaves the building.
  An export is exactly the wrong place to reach for the service role.
- **Only the first sheet is imported.** A workbook's later tabs are usually notes or a pivot, and
  silently concatenating them would invent contacts nobody listed.
- **Estimates: hours in the interface, minutes in the column.** `estimated_minutes` stays as it is —
  integer minutes hold half an hour exactly where a float of hours would not, and `actual_minutes`
  beside it is already the same unit. The conversion lives in one place, in `toRow`. 90 minutes
  reads as "1.5 hours"; 60 as "1 hour", singular.
- Verified end to end: a hand-built `.xlsx` round trips with a leading-zero phone number intact, an
  embedded comma quoted, blank rows dropped and the sheet name reported; a non-spreadsheet is
  refused; a logged-out export is turned away. 15 of 16, and the one failure was the assertion —
  `Response.text()` strips a BOM while decoding, so the check had to read the raw bytes, which are
  `ef bb bf`.
- The estimate change was confirmed in a browser as well, because React Hook Form applies its
  defaults on mount: the edit form's input is empty in the server-rendered HTML and holds `1.5` once
  hydrated. Checking the markup would have reported a bug that is not there.

**Files touched:** `src/features/contacts/import/{xlsx.ts,csv.ts,components/import-wizard.tsx}`,
`src/app/api/contacts/{xlsx,export}/route.ts`, `src/app/(app)/contacts/page.tsx`,
`src/features/tasks/{schema,actions}.ts`, `src/features/tasks/components/task-form.tsx`,
`src/app/(app)/tasks/**`, `scripts/verify-schemas.ts`

**Migration:** none


### 2026-09-28 — A credential can point at an external vault

**Added**

By decision: some client passwords should not live in this system at all. A credential can now be a
link to a Google Sheet or Doc instead of the secret itself, so a compromise here yields a pointer
rather than a password, and reaching the real thing needs a Google account this application never
holds.

- **A choice on the credential form**: store the secret here, or link to an external vault. Two
  buttons with a sentence each, rather than a dropdown — it is the most consequential field on the
  form and each option has a cost worth reading.
- **`credentials.kind`** (`stored` | `link`), and a **Vault link** badge on the card so you can see
  at a glance whether a password is thirty seconds away or behind a Google login.
- Revealing a link gives **Open the vault**, opened in a new tab with `noreferrer` so the vault is
  never told which page the visitor came from.

**Notes:**

- **The link is stored exactly like a secret** — encrypted with the same key, revealed through the
  same logged function, never rendered into the page until someone asks. That was the one real
  design decision here. A plain `vault_url` column would have put the URL in the clear in every
  backup and in every row a leaked key could read, which matters precisely because a sheet shared as
  "anyone with the link" makes the URL itself the credential.
- So a link credential is a credential whose secret happens to be a URL, plus a flag saying so.
  Everything already built applies unchanged: pgcrypto, the access log, the thirty-second reveal,
  and the column grants that stop a client asking for `secret_encrypted` at all. The migration is
  one enum, one column, and two function bodies.
- Both write functions were rebuilt from **0021's** bodies — the newest — not 0006's or 0007's. They
  were dropped and recreated rather than replaced, because adding a parameter makes a new signature
  and `create or replace` would have left the old function beside the new one for a named-argument
  call to match either.
- A vault link is validated harder than a password: it must be an `https://` URL. A typo in a
  password is discovered the moment someone tries it; a typo in a vault link is discovered when
  somebody urgently needs the password and cannot find it.
- The credential schemas were **never covered by `verify:schemas`** and now are, which mattered
  because they gained a `superRefine` on top of their transforms. 39/39 idempotent.
- Verified end to end: the URL is absent from the stored ciphertext and from the page source, a
  client cannot select the ciphertext column at all, creating and revealing both write access-log
  rows, and an empty link is refused. 12 of 13 — and the one failure was the test, not the code.
- **That failure is worth recording.** The credentials panel lives in a Radix tab that only mounts
  when selected, and Radix ignores a synthetic `.click()`; it listens for real pointer events. The
  browser check had to dispatch actual mouse events through the DevTools Protocol. Until it did, the
  panel was empty and every assertion about it failed for a reason that had nothing to do with the
  feature. 9 of 9 once the tab actually opened.
- The existing stored credential was untouched and still reads as `stored`; the column defaults that
  way, so nothing had to be migrated.

**A caveat worth stating plainly:** this only achieves what it is for if the sheet is shared with
named people. A sheet set to "anyone with the link" turns the link into the password, and then this
is weaker than storing the secret encrypted here, not stronger.

**Files touched:** `supabase/migrations/0024_credential_vault_links.sql`,
`src/features/credentials/{schema,queries,actions}.ts`,
`src/features/credentials/components/{credential-dialog,credential-card}.tsx`,
`scripts/verify-schemas.ts`

**Migration:** 0024_credential_vault_links.sql — applied


### 2026-09-27 — Invoices, and brands becoming companies

**Added**

- **`/invoices`** — create, edit, send, mark paid, and a print view that saves to PDF through the
  browser. Line items with quantity and rate, an optional tax rate, and a per-invoice currency.
- **Settings → Companies**, replacing the Phase 2 placeholder. Logo, legal name, email, phone,
  website, address, bank details, tax id and invoice prefix — everything the letterhead needs.
- **`/api/brand-logo`**, shaped like `/api/avatar`.

**Changed**

- **A brand is now a company.** It began as a tag — a name and a colour on a contact — and an
  invoice needs the letterhead behind that tag. Growing the existing record was better than adding
  a parallel "companies" table that would sit alongside brands and drift from it.
- **Removed the Elever Notes company**, as asked. It was referenced by nothing — no contact,
  project, deal or transaction — so it was deleted rather than deactivated.

**Notes:**

- **The letterhead freezes when an invoice leaves draft.** A draft shows the company as it is now; a
  sent invoice shows what was copied onto it at the time. Changing your address must not silently
  rewrite a document somebody else is holding. Putting an invoice back to draft drops the snapshot,
  because it is being reworked. Verified by renaming the company after sending and asserting the
  sent invoice did not follow.
- **A sent invoice cannot be edited** — the form redirects and the action refuses. The same
  reasoning: their copy and yours would disagree, silently.
- **Numbers are allocated by one `UPDATE ... RETURNING`** on a per-company counter, so two people
  creating at once cannot be handed the same number. Counting existing invoices would do exactly
  that, and would also reuse the number of a deleted one. `WLX-0001` for Wallxer, `BOO-0001` for
  Boost, each counting independently. The prefix defaults to the first three letters of the name.
- **Totals belong to the database.** A line's amount is a generated column, the subtotal is summed
  by a trigger on the items, and the invoice derives tax and total from the subtotal. Each field has
  exactly one owner, so there is no order in which they can disagree — and a client cannot state a
  total that contradicts the lines under it.
- The subtotal trigger branches on `tg_op` before referencing `OLD`, because referencing `NEW` on a
  delete raises. That is migration 0016's lesson, now applied by habit.
- **Currency is per invoice; nothing is converted.** Finance stays taka-only. An exchange rate
  nobody supplied would be a number the application invented.
- **Invoices sit behind the Finance grant**, since an invoice is a revenue document and money was
  deliberately restricted. Widening it later is one predicate in four policies. Changing company
  details stays admin-only, because Settings is.
- **Deleting a company that has issued invoices is refused** by the foreign key, and the action says
  so in a sentence suggesting deactivation instead. The letterhead has to survive the document.
- **9 new schema checks and 6 new RLS checks.** `invoiceSchema` turns typed strings into integers
  and quantities, which is the exact shape that caused the "check the details below" bug; it round
  trips. 36/36 idempotent, 109/116 RLS — the seven being the known self-demotion artifact.
- A stale assertion in `verify:rls` hard-coded "all 5 brands" and began failing the moment one was
  removed. It now counts rather than assumes.
- Verified end to end against the production build: 32 of 32, covering numbering per company,
  database-computed totals, the freeze, taka against dollars, the member's 404, and the refusal to
  edit a sent invoice.

**Not included:** emailing an invoice, since SMTP is still deferred; recurring invoices; and any
automatic Finance entry when an invoice is paid, by decision — the ledger records money when it
lands, not when it is promised.

**Files touched:** `supabase/migrations/0023_invoices.sql`, `src/features/invoices/**`,
`src/features/brands/**`, `src/app/(app)/invoices/**`, `src/app/(app)/settings/brands/page.tsx`,
`src/app/api/brand-logo/route.ts`, `src/lib/money.ts`, `src/components/layout/nav-config.ts`,
`scripts/{verify-rls.mjs,verify-schemas.ts}`

**Migration:** 0023_invoices.sql — applied


### 2026-09-26 — Profile photos, and faces on the task pages

**Added**

- **Upload a profile photo** from Settings → Your profile. PNG, JPEG or WebP up to 2 MB, with a
  preview, a Change, and a Remove.
- **`/api/avatar`** — a route handler rather than a server action, for the same reason as
  `/api/upload`: a server action serialises its arguments through the RSC protocol, which is a poor
  way to move a binary.
- **Faces on the task pages**: the assignee's photo beside their name in the list and on the detail
  page, and as a stack on each board card.
- **`PersonAvatar` and `Person`** in `components/common`, so the board, the list and the detail page
  all fall back to initials the same way instead of three near-copies.

**Notes:**

- **Nothing new was provisioned.** 0008 had already created a private `avatars` bucket with a 2 MB
  cap, a png/jpeg/webp allow-list, and select/insert/update policies scoped to the workspace by the
  first path segment. This was wiring, not infrastructure.
- **The bucket is private, so `avatar_url` holds a storage path and not a URL** — SYSTEM_DESIGN 7.4
  rules out public URLs. Links are signed on read, batched with `createSignedUrls` and memoised per
  request: one round trip for every face on a page, rather than one per card. The column name
  predates the decision and now carries a comment saying so.
- **Migration 0022 adds the delete policy 0008 left out.** Without it a replaced photo stayed in
  storage for ever — nothing referenced it, nothing could remove it, and the quota only ever went
  up. The path is `{workspace}/{user}/{uuid}.{ext}`, so the second segment is what makes "your own
  photo" expressible in a policy.
- **Order matters in the upload.** The object is written first, then the profile row; if the row
  fails the object is removed again, and the previous photo is deleted only once the row points at
  the new one. Losing the old file is harmless; losing the new one before the row is written is not.
- The upload control sits above the profile form rather than inside it, because it saves on
  selection. Nesting it would make Save look responsible for a change that already happened.
- **Verified in a real browser, not from the HTML.** Radix's Avatar only mounts the `<img>` once it
  has loaded on the client, so a server-rendered page never contains the `src` — a check against the
  markup would have said "no photo" on a page that shows one. Driving headless Edge and asserting
  `naturalWidth > 0` confirms the photo decoded on the board, the list, the detail page, the profile
  page and the topbar. 7 of 7, plus 21 of 23 on the route itself.
- Two of those 23 were the assertions being wrong rather than the code: a logged-out upload returns
  **307** and not 401, because the proxy turns away unauthenticated requests before the handler runs
  — the same behaviour `/api/upload` has always had.
- **Photos are self-service.** An admin cannot set someone else's, which matches every user having
  their own login. Say so if it should be otherwise.

**Files touched:** `supabase/migrations/0022_avatar_cleanup.sql`, `src/app/api/avatar/route.ts`,
`src/features/users/{avatars.ts,components/avatar-upload.tsx,queries.ts,components/users-table.tsx}`,
`src/components/common/person.tsx`, `src/features/tasks/components/{task-board,task-list}.tsx`,
`src/app/(app)/{layout,tasks/page,tasks/[id]/page,settings/profile/page,settings/users/page}.tsx`

**Migration:** 0022_avatar_cleanup.sql — applied


### 2026-09-26 — Members run the work; Settings belongs to admins

**Changed**

By decision, the `member` role was too narrow to be useful and the sidebar was showing Settings to
people who could not open it.

- **A member may now edit and delete any task**, not only tasks assigned to them, and therefore
  manage any task's checklist. The assignment restriction is gone from `guard_task_edit`, from
  `can_edit_task`, and from the UI.
- **A member may add, edit and remove credentials.** They could already *reveal* a secret — settled
  in 0006, with `credential_access_log` as the accountability — so withholding the ability to write
  one only meant asking a manager to type it in. Every call still writes a log row.
- **Settings disappears for anyone below admin.** `view` on users, brands and pipelines is now
  `admin`, which removes the whole section from the sidebar.
- **What did not move:** deleting a contact, project or deal is still manager work. Assigning a task
  is still manager-or-creator — it no longer grants edit rights, but it decides whose queue a task
  appears in.

**Fixed**

- The Settings rows in the sidebar were links to routes that every non-admin was bounced out of.
  All three already called `requireRole("admin")`, so this was never a hole — the nav was
  advertising doors that do not open.

**Notes:**

- **The SELECT policy had to move with the permission.** Postgres requires an UPDATE's resulting row
  to still satisfy SELECT, so while `tasks_select_own_workspace` ended in
  `deleted_at is null or is_manager()`, a member's soft delete was rejected for producing a row that
  member could no longer read. That is exactly the bug migration 0009 was written for, and it would
  have made "members can delete tasks" fail in a way that looked like a permissions problem. The
  same applies to credentials and the undo toast.
- **Every replaced function was rebuilt from its newest definition.** `create_credential` and
  `update_credential` were last written in 0007, not 0006; rebuilding from 0006 would have silently
  restored the unqualified pgcrypto calls that broke every credential write. Migration 0020 exists
  because that mistake was made once already, so this time each one was grepped for first.
- **`canEditTask` is gone.** It now answered the same question as `can(user, "update", "task")`, and
  three of its five callers were querying `task_assignees` on every request purely to feed it — a
  round trip to Seoul to answer a question that no longer depends on the answer. Reassignment still
  reads the current assignee, but only inside the manager branch that might use it.
- **Seven checks in `verify:rls` asserted the old boundary and now assert the new one**, plus eight
  new ones: a member editing a colleague's task, deleting a task and undoing it, adding a subtask to
  anyone's task, the full credential create/edit/remove/undo path, and — the one that matters most —
  that a member still cannot delete a project. 103 of 110 pass; the seven failures are the
  long-standing self-demotion artifact in the suite, unchanged by this.
- Verified against the production build as both a member and an admin: no Settings links and a
  bounce from all three routes for the member, Settings intact for the admin, task menus and the
  project credential and website sections reachable, and Finance still 404 for a member without the
  grant. 21 of 21.
- SYSTEM_DESIGN section 4's role table has been rewritten to match, rather than left contradicting
  the system.

**Files touched:** `supabase/migrations/0021_member_permissions.sql`, `src/lib/permissions.ts`,
`src/features/tasks/{actions.ts,components/{task-board,task-list}.tsx}`,
`src/app/(app)/tasks/**`, `scripts/verify-rls.mjs`, `SYSTEM_DESIGN.md`

**Migration:** 0021_member_permissions.sql — applied


### 2026-09-26 — The ledger moved onto the finance page

**Changed**

Transactions now sit under the reports on `/finance` instead of behind a link, with a **Load more**
button rather than pagination.

- Ten rows to begin with, twenty more per click, and a `Showing 10 of 14` counter beside the button.
  The button retires itself when there is nothing left.
- **Rows are appended, not paged.** Reaching the twentieth transaction should not mean losing the
  charts above and navigating back to them.
- The button asks a server action for the next slice only. Re-rendering the page would recompute
  every aggregate above it to add twenty rows — about half a second of Seoul round trips for
  something that is not changing.
- `/finance/transactions` stays as a redirect rather than being deleted, so a bookmark still lands
  somewhere useful.

**Notes:**

- **The ledger is deliberately not scoped to the report window above it.** The reports answer "how
  did this period go"; the ledger answers "what is in here". Silently hiding older rows behind a
  date filter nobody set would make the second question unanswerable.
- `listTransactionSlice` is offset-based rather than page-based, because appending is an offset
  question and translating it into a page number only invites an off-by-one at the boundary.
- Appending de-duplicates by id before merging. If a row is removed between two fetches the window
  shifts by one and the next slice would otherwise repeat a row already on screen.
- Verified by driving headless Edge over the DevTools Protocol, because "does the button work" is
  not a question a server render can answer: ten rows before the click, fourteen after, fourteen
  distinct, the button gone and the counter reading `Showing 14 of 14`, with the charts still above.
  The first run reported eleven and fifteen — the page has two tables, and the count was picking up
  the chart's own "figures as a table" view as well. That was the assertion being wrong, not the
  ledger.

**Files touched:** `src/app/(app)/finance/{page,transactions/page}.tsx`,
`src/features/finance/components/ledger-panel.tsx`,
`src/features/finance/{queries,actions,schema}.ts`

**Migration:** none


### 2026-09-26 — September ledger imported from the spreadsheet

**Data, not code.** Twelve rows from the supplied sheet, recorded against the Finance module. Noted
here because several of the choices are not recoverable from looking at the rows afterwards.

- **The sheet's own categories were created, not mapped onto the seeded defaults**: income *Design
  Services* and *Salary*, expense *Salary*, *Tools* and *Domain and Hosting*. The reports then read
  in the same words the sheet used. `Salary` exists under both kinds — an outgoing wage and the
  incoming Boost salary — which the `(workspace, kind, name)` unique index allows by design.
- This leaves the fourteen seeded defaults sitting unused beside them, including a near-duplicate
  *Salaries*. **There is no UI to rename or deactivate a category yet** — `createCategory` exists in
  the actions with no caller, the same gap that has now appeared four times.
- **The sheet's "Client / Vendor" column leads the description**, as `belinda — Ecommerce function`,
  because `transactions` has no counterparty column. Only *Julie* matched an existing contact and is
  linked to it; the rest are vendors like Google and a hosting provider, and creating a contact for
  each would fill the CRM with them.
- **Payment method is "Other" on every row.** The sheet does not record how anything was paid, and
  defaulting to Bank transfer would have asserted something nobody said.
- The category reads `Doman and Hosti…` in the sheet, truncated and misspelled; it was entered as
  **Domain and Hosting**.
- Every row was parsed with the real `transactionSchema` before being written, so nothing was stored
  that the form would have rejected — section 8.2's rule for CSV import applies to a hand-run import
  too.
- An existing ৳3,000 expense dated 2026-09-26 was already in the ledger and was left alone. The
  first version of the import refused to run because of it; the duplicate check now compares against
  the rows it is about to write rather than against the whole month.

Sheet totals: income ৳1,02,000, expense ৳24,500. With the pre-existing entry the module reports
income ৳1,02,000, expense ৳27,500, net ৳74,500 — confirmed by rendering the page as a signed-in
admin, not by reading the insert.

**Migration:** none


### 2026-09-26 — Finance: income, expenses, and the reports built on them

**Added**

The module SYSTEM_DESIGN section 11 sketched as "a new `transactions` table, `brand_id` and
`project_id` foreign keys, new feature folder". Admin-only to begin with, grantable to anyone
afterwards without a deploy.

- **`transactions`** (migration 0019) — kind, amount, date, category, payment method, reference and
  note, linked to a brand, project and client so per-project profit falls out of the same rows.
- **`transaction_categories`**, per kind and seeded with fourteen sensible defaults, so the first
  form is not an empty dropdown. Editable, deactivatable, nothing load bearing.
- **A report page** with weekly, monthly and yearly granularity: income against expense over time,
  where the money went and where it came from by category, and profit by project.
- **The ledger** at `/finance/transactions`, with a record form and soft delete.
- **A Finance switch on each user in Settings → Users**, which is the whole point of the design
  below.

**Access is a grant, not a rank**

Roles here are cumulative, so "let my manager see Finance" expressed as a role would mean promoting
them to admin — which also hands them user management. So `profiles.finance_access` is an exception
list: admins and super admins hold the module implicitly, anyone else holds it because an admin
switched it on. `has_finance_access()` enforces it in every policy; `canAccessFinance()` mirrors it
for the UI, and when they disagree the database wins.

`/finance` returns **404** rather than redirecting. Someone without the grant should not learn the
module exists from the way they are turned away.

**Fixed**

- **0019 silently un-did three protections, and 0020 puts them back.**
  `guard_profile_privileged_columns` is defined in three migrations now: 0002 created it, 0003
  replaced it with an extended version, and 0019 needed one more check. 0019 rebuilt it from
  **0002's** body, which dropped everything 0003 had added — `must_change_password` became
  client-writable (so anyone handed a temporary password could skip the forced change), invite
  provenance stopped being write-once, and an admin could suspend themselves again.
  `create or replace function` has no notion of merging into a base version; it takes the body it is
  handed. Anything replacing a function from an earlier migration has to start from the newest
  definition, and the only way to know which that is, is to grep for every occurrence.
  `verify:rls` caught it: "member cannot set must_change_password" started failing in the same run
  that added the finance checks.

**Notes:**

- **Money is integer poisha, never a float.** `0.1 + 0.2` is not `0.3`, and a ledger that disagrees
  with itself by a poisha a row is worse than one that is tedious to type. The sign lives in `kind`,
  so the amount is always positive and a check constraint refuses zero, negatives, and the extra
  zeroes of a typo.
- **Taka is formatted with `en-IN` grouping and a hand-applied ৳.** `en-BD` returns Western grouping
  and the string "BDT"; `bn-BD` returns Bengali digits. Only `en-IN` gives ৳1,00,00,000 for a crore,
  which is how the number is read here.
- **The report functions are deliberately not `security definer`.** They run as the caller, so the
  policies filter them. A security-definer aggregate would have been a hole straight past the grant
  — which is why one of the checks revokes access and asserts the *report* closes too.
- **The charts are not green-for-income, red-for-expense.** Red and green are precisely the pair
  that protanopes and deuteranopes cannot separate — about one man in twelve — which makes it the
  worst available choice for the two series this page exists to compare. Blue against orange is the
  canonical colourblind-safe opposition. The palette was checked with the data-visualisation
  validator rather than by eye: lightness band, chroma floor, CVD separation, normal-vision floor
  and contrast all pass in both modes, worst CVD ΔE 19.2 against a target of 8. Every chart also
  carries a legend, direct labels and a table view, so nothing is reachable only by reading a bar.
- **13 new RLS checks and 5 new schema checks**, added in the same commit as the migration. They
  prove an ungranted member reads nothing and cannot write, that the report functions close when
  access is revoked, that nobody can hard delete a transaction, and — the one the column exists for
  — that a member cannot grant themselves finance access. `verify:schemas` covers the amount
  transform, which turns a typed string into an integer and so is exactly the shape that caused the
  "check the details below" bug.
- Verified end to end against the production build as three different signed-in users: an ungranted
  member gets 404 and no nav row, an admin sees ৳4,00,000 income and ৳3,10,000 net computed from
  real rows, and granting the member opens both the page and the nav row. 21 of 21.
- **Not included:** invoices, budgets, multi-currency and recurring entries, by decision. Also no
  activity-log rows for transactions — `log_activity` is shared by every table and broke production
  once already in 0016, so extending it deserves its own change rather than riding along with this
  one. Transactions carry `created_by`, `updated_at` and soft delete meanwhile.

**Files touched:** `supabase/migrations/{0019_finance,0020_restore_profile_guard}.sql`,
`src/features/finance/**`, `src/app/(app)/finance/**`, `src/lib/{money,permissions,auth}.ts`,
`src/components/layout/{nav-config,app-sidebar}.tsx`, `src/features/users/**`,
`src/app/globals.css`, `scripts/{verify-rls.mjs,verify-schemas.ts}`

**Migration:** 0019_finance.sql and 0020_restore_profile_guard.sql — both applied


### 2026-09-25 — Page transitions

**Added**

Navigating between pages now crossfades instead of cutting. Built on React's `<ViewTransition>`,
which Next 16 supports in the App Router with no configuration.

- **`PageTransition`** wraps the content area in `(app)/layout.tsx`. The sidebar and topbar sit
  outside it, so they hold still and only the content moves — the page changed, not the viewport.
- The old page leaves in 120ms, the new one fades in over 200ms after an 80ms beat and rises 8px
  over 300ms. Asymmetric on purpose: old content should stop competing for attention quickly, new
  content should arrive gently enough to register.
- **Reduced motion** collapses every duration to zero, which is the browser's own instant swap.
- `::view-transition { pointer-events: none }` so a click during the animation still lands.

**Notes:**

- **The `key` is load-bearing.** Layouts persist across navigations, so a `<ViewTransition>` placed
  in one never unmounts and never fires enter or exit. Keying on `usePathname()` makes React treat
  the old and new page as an exit/enter pair — the mechanism the Next guide uses for same-route
  crossfades.
- **One wrapper element, deliberately.** `<ViewTransition>` names every DOM child it is handed, and
  these pages return fragments of several sections. The first version produced four groups —
  `page-content`, `_1`, `_2`, `_3` — so each section morphed into whatever section happened to
  occupy the same slot on the next page. A header morphing into a header is harmless; a stat strip
  morphing into a filter bar is not. Wrapping in a single `div` gives one group and one crossfade.
- **`height: auto` on the snapshots.** Pages differ in height, and by default each snapshot is
  stretched to the group's interpolated box, which reads as the page being squashed rather than
  crossfaded.
- The root snapshot still crossfades at the browser's 250ms default. That is the sidebar, and it
  makes the active-row highlight change smoothly, so it was left alone.
- **Verified in a real browser, not by reading the diff.** Drove headless Edge over the DevTools
  Protocol — no new dependency, since Node 24 has a native `WebSocket` — signed in, clicked a
  sidebar link, and captured `document.getAnimations()` while the transition was in flight. It
  reports one `page-content` group at 260ms with `page-fade` at 120/200ms and `page-rise` at 300ms,
  which is exactly what the CSS asks for. That capture is also what caught the four-group bug above;
  the first run showed `page-content_1` through `_3` and it would not have been visible in the diff.
  Re-ran with `prefers-reduced-motion: reduce` emulated and every duration reported 0ms.

**Files touched:** `src/components/layout/page-transition.tsx`, `src/app/(app)/layout.tsx`,
`src/app/globals.css`

**Migration:** none


### 2026-09-25 — Subtask checklists, and a progress bar that means something

**Added**

The board's cards now carry the reference's progress bar. It is computed, not stored: ticked
subtasks over total subtasks. A percentage somebody has to remember to drag is a percentage that
goes stale by Thursday.

- **`task_checklist_items`** (migration 0018): title, `is_done`, fractional `position`, and
  `completed_at` / `completed_by` stamped by the database exactly as `tasks.completed_at` is.
- **A checklist panel on the task detail page** — tick, add, remove. Ticking is optimistic, because a
  checkbox that waits for Seoul before it moves feels broken.
- **The progress bar on each board card**, shown only where there is a checklist to measure. A bar
  that is always empty communicates nothing but its own existence.
- **`can_edit_task(uuid)`**, a security-definer function with a pinned search path. A checklist
  inherits its task's edit rule — managers edit anything, a member edits only what is assigned to
  them — and stating it once keeps the four policies from drifting apart.

**Notes:**

- **Hard delete, deliberately.** Invariant 6 guards the records the business is made of; a checklist
  item is a note, not history, and `resource_links` already sits outside the invariant in 0012 for
  the same reason. Removing a line you mistyped should not leave a tombstone.
- The `sync_checklist_item_done` trigger returns from its INSERT branch before any reference to OLD.
  Migration 0016 exists because PL/pgSQL resolves every record field reference in an expression
  regardless of which branch would run, so `tg_op = 'INSERT' or old.is_done` would not have been
  safe however it reads.
- `attachAssignees` became `attachDetails` and now fetches assignees and checklist counts in one
  `Promise.all` for the whole page. Per-card queries would have been 1000 round trips for a full
  board.
- **Eight new RLS checks**, extending `verify:rls` in the same commit as the migration, as that
  script asks. They prove a member may read any checklist but only write on tasks assigned to them,
  that anon reads nothing, and that the completed stamps set and clear. All eight pass.
- **Three new schema checks.** `checklistItemSchema` trims before testing for emptiness, which is
  exactly the shape that caused the "check the details below" bug, so it is now covered by
  `verify:schemas`. 23/23 idempotent.
- Verified end to end against a signed-in user rather than by reading the diff: a task with two of
  four items ticked renders a bar at exactly 50% with the right `progressbar` labelling, the detail
  panel reads "Subtasks (1/2)", and a member who is *not* assigned sees the checklist read-only with
  no add field and no remove buttons.

**Known issue:** `verify:rls` must be run as the workspace's only active super admin. Its fourth
check demotes the runner to prove the last-super-admin guard fires; with a second super admin present
the guard correctly permits it, the runner is left a member, and ten later manager-gated checks fail
as a consequence. That is the suite mis-reporting, not the boundary failing.

**Files touched:** `supabase/migrations/0018_task_checklist.sql`,
`src/features/tasks/{schema,queries,actions}.ts`,
`src/features/tasks/components/{task-board,task-checklist}.tsx`,
`src/app/(app)/tasks/[id]/page.tsx`, `scripts/{verify-rls.mjs,verify-schemas.ts}`

**Migration:** 0018_task_checklist.sql — applied


### 2026-09-25 — Tasks: Kanban by default, on the reference design

**Changed**

- **The board is now the default view.** `/tasks` with no query string opens Kanban; List is still one
  click away and unchanged. Changed in two places that have to agree — the `view` default in
  `taskFiltersSchema` (server) and the fallback in `task-filters.tsx` (client). Changing only one
  would have made the toggle render "List" as active while the server drew a board.
- **Columns are tinted by meaning**, faintly, with a full-strength dot of the same hue in the
  heading: To do grey, In progress blue, In review purple, Blocked red, Done green. Five quiet tints
  side by side still read as one surface; the dot is what makes a column identifiable at that
  weight. Count sits beside the heading in parentheses, with a `+` on the right.
- **Cards follow the reference**: priority pill top-left, overflow menu top-right, title on two
  lines, then a footer splitting the due date (with a calendar icon) from the assignee chips.
  Priority uses the shared pill — Urgent red, High amber, Medium purple, Low blue.
- **Assignees are an overlapping chip stack**, three then `+n`. The old card named only the first
  assignee and silently hid the rest.
- **The whole card is the link** and the visible drag grip is gone; the card itself is the handle,
  as in the reference.
- **Columns keep their width and scroll sideways** instead of compressing. The old board packed five
  columns into a grid, which at laptop width gave each one less room than the card inside it.

**Notes:**

- Drag and drop is untouched: same HTML5 handlers, same optimistic local copy, same `midpoint`
  positioning, same rollback when the server refuses, same rule that non-managers may only move what
  is assigned to them. This was a restyle, not a rewrite.
- The overflow menu gives the board Edit and Delete, which it never had — `TaskActions` was only
  wired into the list.
- **No progress bar.** The reference's cards show a "Progress 10%" bar and there is no progress data
  in the schema: no column on `tasks`, no checklist or subtask table. Deriving a percentage from
  status would have drawn a bar that reads 50% for every in-progress task regardless of how much is
  actually done, which is decoration impersonating data. Left out pending a decision on whether to
  add a real column.
- The reference's top tab strip (Kanban / List / Files / Dashboard / Setting) was not adopted: this
  app navigates by sidebar and breadcrumb, and three of those tabs have no equivalent here. The
  existing List/Board toggle still does that job.
- Verified against the running dev server as a signed-in user: `/tasks` returns 200 and renders all
  five columns with no list table, and `/tasks?view=list` still renders the table with no board.

**Files touched:** `src/features/tasks/components/{task-board,task-filters}.tsx`,
`src/features/tasks/schema.ts`

**Migration:** none


### 2026-09-25 — Projects as a card grid

**Changed**

Projects left the table and became a grid of cards, on the supplied file-manager reference. The
shape fits: a project *is* a container — websites, credentials, files — so it should read like a
folder rather than a row.

- **Card anatomy**, following the reference: a tinted icon tile top-left, an overflow menu
  top-right, the name, then the client, then a footer splitting state from ownership.
- **The icon tile is tinted by status**, the way the reference tints by file type. Planning grey,
  Active blue, On hold amber, Completed green, Cancelled red.
- **The whole card is the link**, via an overlay pseudo-element, so a card opens as easily as a
  folder does. The overflow menu is lifted above it so its clicks still land.
- **Owner becomes an initials chip** in the corner, as in the reference. Profiles have no avatar
  images, and the reference uses lettered chips for exactly that case.
- **Brand is a coloured dot** before the client name rather than its own column.
- Due date sits under the status pill and turns red only while the work is still live. A completed
  project with a past due date is finished, not late.

**Added**

- `src/features/projects/components/project-card-actions.tsx` — the card's overflow menu, with Edit
  and a confirmed Delete.
- `TONE_CLASSES` is now exported from `pill.tsx`, so the icon tiles tint from the same palette
  instead of repeating the hex values.

**Fixed**

- **`setProjectDeleted` had no caller.** It has existed since Phase 3 with passing RLS tests and no
  way to reach it from the interface — the projects table had no actions column at all. This is the
  third time a working action shipped with no button (files, then tasks, now projects); the tests
  prove the action is *safe*, never that it is *reachable*.

**Notes:**

- Grid is 1/2/3/4 columns by breakpoint. Filters and pagination are untouched.
- Verified by rendering `/projects` against the production build as a signed-in user: 200, the grid,
  the card shell, the pills and the due line are all in the HTML. Also confirmed `size-4.5` and
  `line-clamp-2` actually compiled into the stylesheet — an uncompiled size class would have left
  the folder icons at lucide's 24px default and nothing would have failed loudly.
- **Two deliberate departures from the reference.** Its hover state inverts the card to dark navy;
  across a grid of twelve that flashes a dark block under the cursor, so hover is a shadow lift
  instead. Its two-tier "Recently opened / Files" grouping was skipped because grouping would fight
  the existing status filter and break across pagination. Both are easy to add if wanted.
- **Still to restyle:** Tasks and Pipeline lists, the detail pages, and the auth screens.

**Files touched:** `src/features/projects/components/{projects-grid,project-card-actions}.tsx`
(replacing `projects-table.tsx`), `src/app/(app)/projects/page.tsx`, `src/components/common/pill.tsx`

**Migration:** none


### 2026-09-25 — Contacts as a Notion database table

**Changed**

The contacts list was a shadcn table sitting on a page. It is now a database grid, which is the
shape the reference actually has.

- **A grid, not stripes.** Hairlines run in both directions. Notion's tables read as a spreadsheet
  because the columns are divided, not because the rows are banded.
- **Headers recede behind their property type.** Each column heading is a muted 12px label after a
  small icon standing for what the column holds — text, select, email, person, date, multi-select.
  The icon is what makes the heading scannable at that weight.
- **The first column is the title property**: the only bold cell and the only row link, underlined
  on hover, with the job title tucked under it in small muted text.
- **Status and Type became pills.** Soft pastel chips on the Notion palette, with a leading dot on
  Status because it is a state rather than a label. Lead reads blue, Active green, Inactive and
  Archived grey; Person purple, Company amber.
- **Row actions stay invisible** until the row is hovered or focused, so the grid reads as data
  instead of as a column of buttons.
- Empty cells render an em dash rather than nothing, so a sparse row still reads as a row.

**Added**

- `src/components/common/pill.tsx` — the pastel chip, seven tones, optional leading dot, with dark
  mode values for each. Shared, because Projects, Tasks and Pipeline all need the same chip next.

**Notes:**

- Columns drop out by breakpoint rather than scrolling on a laptop: Type at `sm`, Email at `md`,
  Phone and Brand at `lg`, Owner and Tags at `xl`. Name and Status are always present, since a row
  you cannot identify or triage is not worth showing.
- Tags show two and then a `+n` count. A row whose tag list wraps to three lines destroys the grid.
- Labels come from `TYPE_LABELS` and `STATUS_LABELS` in the module schema rather than being typed
  into the component again. `contact.status` is a plain string in the generated types, so its lookup
  falls back to the raw value; `contact.type` is a union and does not need to.
- Verified by rendering `/contacts` against the production build as a signed-in user, not by
  reading the diff: 200, the grid, the hairlines, the pills and the headers are all in the HTML.
- Ran `prettier` on the two files in this change. The repo has no prettier config, so this was a
  one-off on files written this session and nothing pre-existing was reformatted.
- **Still to restyle:** Projects, Tasks and Pipeline lists, the detail pages, and the auth screens.

**Files touched:** `src/features/contacts/components/contacts-table.tsx`,
`src/components/common/pill.tsx`

**Migration:** none


### 2026-09-25 — Notion-style UI, first pass

**Changed**

Reworked the shell and the dashboard against the supplied reference. Structural, not decorative:
the parts that change how the app reads.

- **Warm neutrals.** Every colour token carried zero chroma, which is what made the UI read cold
  and generic. They now carry a little chroma at a yellow hue: `#2d2b27` text on white, a `#f8f7f4`
  sidebar, `#e7e6e4` hairlines. Notion's calm comes from warmth at low contrast, not from grey.
- **Sidebar**: an off-white panel against the white page, quiet 8px rows, section labels, and live
  counts on the right of Contacts, Pipeline, Projects and Tasks. The active row is the only white
  surface in the panel, which is what makes it read as selected without needing a colour.
- **Breadcrumb**, derived from the URL so every route gets one for free. Ids are dropped —
  `/contacts/9f3e…/edit` reads as Contacts › Edit.
- **Topbar** is now a thin, borderless strip. A rule across it cut the page in two for no reason.
- **Page titles** are larger and tighter, with a muted line under them and no divider. Separation
  comes from space.
- **Cards** use a hairline border rather than a ring, with more room inside and smaller, heavier
  titles.
- **Table** headers recede to muted 12px; rows lose the final border, since the card already ends.
- **Dashboard** rebuilt to the reference's shape: one inline stat strip instead of five cards, a
  single amber callout for the most pressing thing, then a 3/2 split of tasks and pipeline, with
  activity below.
- Content is capped at a readable column width instead of running the full monitor.

**Notes:**

- The greeting follows the clock. "Good morning" at 9pm is the kind of detail that makes software
  feel unattended.
- The callout shows **one** item, chosen as the most overdue project or else the next task due, and
  renders nothing when the day is clear. A list of five priorities is not a priority list, and an
  empty callout is noise with a border.
- The sidebar search box is present but disabled and labelled, because global search is still
  unbuilt. A box that swallows what you type is worse than one that says it is not ready.
- Verified that all eight routes still render and that the tokens compile to warm values — the
  build converts oklch to hex, so the check asserts red exceeds blue rather than matching syntax.
- **Not yet restyled:** the list and detail pages still use the old density, and the auth pages are
  untouched. This pass covered the shell, the tokens and the dashboard.

**Files touched:** `src/app/globals.css`, `src/components/layout/**`, `src/components/ui/{card,table}.tsx`,
`src/app/(app)/{layout,dashboard/page}.tsx`, `src/features/dashboard/components/**`

**Migration:** none


### 2026-09-25 — Manrope, and a font that was never actually applied

**Changed**

- Manrope is now the only typeface the app loads, self-hosted by `next/font`.

**Fixed**

- **The previous font was downloaded on every page load and never rendered.** `globals.css` defined
  `--font-sans: var(--font-sans)` — a variable pointing at itself, which resolves to nothing —
  while the layout exposed `--font-geist-sans`, a name nothing read. So Geist Sans and Geist Mono
  were both fetched and both ignored, and the UI rendered in the browser's default system font the
  whole time. Switching to Manrope is therefore a visible change, not a subtle one.

**Notes:**

- `--font-mono` is deliberately **not** Manrope. Manrope has no monospace cut, and the places using
  `font-mono` are the ones where character shape matters most: a revealed credential password, a
  username, a project code. It falls back to the system monospace stack, which downloads nothing.
- Verified against the served stylesheet rather than the source: the `html` rule carries
  `var(--font-manrope)`, the variable is defined on the element, headings match, `font-mono` is
  still a monospace stack, and exactly one font file is served.

**Files touched:** `src/app/layout.tsx`, `src/app/globals.css`

**Migration:** none


### 2026-09-25 — Phase 7 begins: CSV import for contacts

**Added**

- `/contacts/import`: upload a CSV, correct the guessed column mapping, preview without saving,
  then import. Reached from an Import button beside New contact.
- `features/contacts/import/`: `csv.ts` (parser and mapping), `actions.ts`, `components/`.
- Column guessing from real-world header names — "First Name", "E-mail", "Client Email Address",
  "Mobile", "Zip Code" and so on — with every guess shown and correctable before anything is
  written.
- A dry run that reports exactly what would happen, row by row, and writes nothing.
- Per-import defaults for owner, brand, and status, applied to every row.

**Deduplication is on email**, case-insensitively, resolving open question 2 in section 14. Chosen
by the owner on 2026-09-25.

**Notes:**

- **Section 8.2 is satisfied literally:** the import validates through the same `contactSchema` the
  manual form uses, so a row the form would reject is rejected here too. It has no separate idea of
  what a valid contact is.
- **No CSV library.** The awkward part of the format is quoted fields containing commas and
  newlines, and that is about thirty lines. Verified against a file with a quoted comma, an
  embedded newline, a doubled quote, and a UTF-8 BOM — the last of which Excel writes and which
  otherwise becomes part of the first header name and stops it matching anything.
- **Rows with no email cannot be deduplicated**, which is inherent to the rule chosen: nothing
  identifies them. Re-importing the same file creates them again. The wizard now counts those rows
  and says so, on both the preview and the result, so it is a known trade-off rather than a
  surprise found later. Verified: re-importing a six-row file updated the three with emails and
  created the one without.
- Duplicates *within* one file are collapsed too, not just against existing contacts.
- Inserts go in batches of 200. One statement per row would be thousands of round trips to Seoul;
  one statement for everything would let a single bad row lose the whole import.
- Capped at 5,000 rows per import, and at 200 reported rows, so a large file does not return a
  larger report than the data.

**Files touched:** `src/features/contacts/import/**`, `src/app/(app)/contacts/import/page.tsx`,
`src/app/(app)/contacts/page.tsx`

**Migration:** none


### 2026-09-25 — Performance: pages were taking seconds

**Fixed**

Reported from real use. Measured before touching anything, on production: `/dashboard` 3.4–4.0s,
`/tasks` 2.3s, and `/api/health` — which touches no database at all — 880ms. Two structural causes.

- **Vercel functions ran in `sin1` (Singapore) while Supabase is in `ap-northeast-2` (Seoul)**, so
  every query crossed that gap. `vercel.json` pins the functions to `icn1`. Confirmed by the
  response header `X-Vercel-Id: sin1::icn1::…`, whose second segment is the execution region.
- **`requireUser()` ran twice per page** — once in the `(app)` layout, once in the page inside it —
  and each call made its own `getUser()` round trip, its own `profiles` select, and its own
  `touch_last_seen` RPC. Seven sequential calls to Seoul before a page began fetching its own data.
  `getCurrentUser` is now wrapped in React `cache()`.
- `touch_last_seen` was a round trip on every load even though the database throttles the write to
  once per five minutes. The profile already says when it last happened, so the call is skipped
  unless it would write something.
- The same per-request memo now covers the option lists a layout and its page both read: brands,
  assignable users, contacts, projects, pipelines, stages, and workspace settings.

**Result:** 1.7–4.0s per page before, ~450–620ms steady state after, with a ~1.5s worst cold start.
Measured the same way both times.

**Files touched:** `vercel.json`, `src/lib/auth.ts`,
`src/features/{brands,users,contacts,projects,pipeline}/queries.ts`

**Migration:** none

**Notes:**

- `cache()` is a **per-request** memo, not a cross-request cache. A suspended user is still denied
  on their very next navigation, and RLS is unaffected.
- A first measurement appeared to show 76–95ms pages. That was wrong: it took the minimum of three
  runs against a warm lambda. Re-measured with cold and warm separated, and asserting the response
  actually contained the page — a 307 redirect is fast too.
- What remains is about two auth round trips per request, one in the proxy and one in the page. The
  project uses legacy HS256 tokens, so `getClaims()` cannot verify locally and would not help.
  Migrating the project to asymmetric JWT signing keys would remove both, and is the next
  meaningful step if 500ms is still too slow.

### 2026-09-25 — Backups, and a credential key that could be read silently

**Added**

- `npm run backup`: a logical backup of every table, the auth user list, a storage inventory, and
  the credential encryption key, into `backups/<timestamp>/`. `backups/` is gitignored.
- `RESTORE.md`: what a backup holds, what it does not, and how to restore into the same project or
  a new one — including the two triggers that fire during a load and produce noise.

**Security**

- **Migration `0017` revokes `credential_key()` from `service_role`.** `0006` revoked it from
  public, anon and authenticated, which covered every route an application user can take, but not
  the service role — which has elevated privileges in Supabase and sits in Vercel's environment and
  in `.env.local`. Anyone holding that key could decrypt a credential directly and leave no row in
  `credential_access_log`.

  That made a claim in the Phase 3 notes wrong: "a reveal that succeeds is always a reveal that was
  recorded" held for users and not for a leaked service-role key. It holds now. The security definer
  functions are unaffected — they run as their owner, so `reveal_credential` still decrypts and
  still logs first. Verified both directions.

**Fixed**

- An earlier entry called `activity_log` "the fourth and last shared subsystem". It is the third;
  `comments` is still unbuilt.

**Files touched:** `supabase/migrations/0017_lock_credential_key.sql`, `scripts/backup.mjs`,
`RESTORE.md`, `package.json`, `.gitignore`

**Migration:** `0017_lock_credential_key.sql`, applied to `wjtokyywsuummyaumyty`.

**Notes:**

- Neither `pg_dump` nor Docker is installed on the dev machine, so `supabase db dump` cannot run.
  The script uses Node and the service role instead, which is what is actually available.
- **The backup contains the key that decrypts every stored client password.** That is deliberate:
  without it those rows are unrecoverable by anyone. It also means the output is exactly as
  sensitive as the passwords themselves.
- Because `0017` revoked the key from the service role, the backup reads it through the Management
  API, which runs as `postgres` and needs `SUPABASE_ACCESS_TOKEN` — a different credential from the
  one the app runs on.
- The schema is deliberately not in the backup. It is in `supabase/migrations`, in git.
- Nothing schedules this. It is a manual weekly job until someone sets a reminder.

### 2026-09-25 — Phase 6, Dashboard

**Added**

- Migration `0014_activity_log.sql`: `activity_log`, the **third** of the four shared subsystems in
  section 5.6 — `comments` is still unbuilt, and an earlier draft of this entry wrongly called this
  the last one — written by one generic trigger attached to contacts, projects, tasks, and deals.
  Adding it to a new module is a `create trigger` line.
- Migration `0015_dashboard_views.sql`: five views — counts, deals by stage, projects at risk,
  recent activity, my tasks.
- A real `/dashboard`: five counters that link to the filtered list behind them, a recent-activity
  feed, my tasks, a pipeline summary, and projects at risk. The placeholder counters that showed a
  dash and a phase number are gone.
- `features/dashboard/` with `widgets.ts`, a config array. Section 8.1: adding a widget is an entry
  plus a component, not an edit to the page's layout.

**Security**

- **Every view is `security_invoker = on`, and that is the whole security story of this phase.** A
  Postgres view runs as its *owner* by default, which bypasses the RLS of whoever queries it. A
  dashboard built on owner views would show one workspace's numbers to another's users and look
  entirely correct doing it. Verified: `anon` gets `permission denied`, and a member and an admin
  see identical counts.
- `activity_log` is readable by the workspace and writable by nobody — no INSERT, UPDATE, or DELETE
  policy at all. Verified: a member cannot forge a row and a super admin cannot erase one.

**Fixed**

- **`0016_fix_activity_label.sql`: the trigger in `0014` broke creating and editing every record it
  was attached to.** It chose a display label with a `CASE` over `tg_table_name` referencing
  `v_row.first_name`, `v_row.name`, and `v_row.title` in different branches. SQL `CASE` evaluates
  lazily but PL/pgSQL does not work that way: it rewrites the whole expression into a SQL query and
  resolves *every* record field reference as a parameter, whichever branch would run. A field the
  triggering table lacks therefore raises, always — so contacts failed on `name` and projects
  failed on `first_name`. Rewritten to ask the row as `to_jsonb(v_row) ->> 'field'`, which returns
  null for an absent key.

**Changed**

- `scripts/verify-rls.mjs`: 73 checks to 84.

**Files touched:** `supabase/migrations/001{4,5,6}_*.sql`, `src/features/dashboard/**`,
`src/app/(app)/dashboard/page.tsx`, `scripts/verify-rls.mjs`

**Migration:** `0014_activity_log.sql`, `0015_dashboard_views.sql`, `0016_fix_activity_label.sql`.
All applied to `wjtokyywsuummyaumyty`.

**Notes:**

- Verified: 84/84 RLS checks, 11/11 end-to-end. The end-to-end checks read the numbers **out of the
  rendered HTML** and compare them against a direct count of the tables, which is the only way to
  catch a dashboard that is confidently wrong.
- **The counts and the lists are the same question.** Each view applies the same `deleted_at is
  null` and status filters the module lists use, so they cannot drift. A count written by hand in
  the page would have drifted the first time a module changed its filters.
- The label in `changes` is denormalised, so a feed entry keeps the name the record had at the
  time rather than its current one. For a record of what happened, that is arguably more truthful.
- No chart library for the pipeline bars. Section 8.1 asks for "a simple bar" and these are div
  widths; a dependency for five of them would be weight without a job.

### 2026-09-25 — Phase 5, Pipeline

**Added**

- Migration `0013_pipeline.sql`: `pipelines`, `pipeline_stages`, `deals`, the `deal_status` enum,
  and `deal_stage_history`, plus four triggers.
- `features/pipeline/` per the module contract.
- `/pipeline`: a kanban board with drag and drop, columns from `pipeline_stages`, midpoint ordering
  so one row is written per drop. Multiple pipelines from day one, chosen through a picker whose
  state lives in the URL.
- `/pipeline/new`, `/pipeline/[id]`, `/pipeline/[id]/edit`. The detail page shows how the deal
  actually progressed, from the history table.
- `/settings/pipelines`, previously a stub: add, rename, recolour, reorder, and archive stages, and
  mark a stage as closing won or lost. No deploy needed, which is the point of stages being data.
- A default **Sales** pipeline with six stages, created by the migration. A board with no stages is
  not a board, and a first run should not depend on someone remembering to seed it.
- The Deals tab on contact detail, replacing the "Phase 5" placeholder.

**Security**

- `deal_stage_history` is written **only** by a trigger and has no INSERT, UPDATE or DELETE policy.
  Verified: a member cannot forge a history row, and a super admin cannot erase one. How a deal
  progressed is a record, not an opinion.
- Stage and pipeline administration is admin-only at the policy level, not just in the UI. Verified:
  a member renaming a stage leaves it unchanged.
- Deleting a deal is manager-only, and the SELECT policy carries the `or is_manager()` escape from
  `0009` so the soft delete does not reject its own result.

**Changed**

- `status` and `closed_at` on a deal are derived from its stage by a trigger, so dragging a card
  into Won is what wins the deal. The action deliberately does not send either field: two sources
  of truth for the same fact is how they come to disagree.
- Archiving a stage that still holds deals is refused with a count, rather than hiding those deals
  from the board with no route back to them.
- `scripts/verify-rls.mjs`: 61 checks to 73.

**Files touched:** `supabase/migrations/0013_pipeline.sql`, `src/features/pipeline/**`,
`src/app/(app)/pipeline/**`, `src/app/(app)/settings/pipelines/page.tsx`,
`src/app/(app)/contacts/[id]/page.tsx`, `src/components/layout/nav-config.ts`,
`scripts/verify-rls.mjs`

**Migration:** `0013_pipeline.sql`, applied to `wjtokyywsuummyaumyty`.

**Notes:**

- Verified: 73/73 RLS checks, 14/14 end-to-end over HTTP. The history checks assert that creating a
  deal records its first stage, that moving it writes **exactly one** row, and that editing it
  without moving it writes none.
- **Deal values stay hidden.** `amount` and `currency` exist on the table and are absent from every
  screen, including the form, while `settings.pipeline.show_values` is false. One helper decides,
  so nothing renders a number the workspace has chosen not to track. Turning it on is a settings
  change, not a migration — which was the reason the columns were specified in the first place.
- The insert is treated as a stage change too. A deal entering the pipeline is the start of its
  history, and omitting it would make every duration calculation begin from the wrong point.
- Reordering stages swaps two positions rather than renumbering the column, so a concurrent edit
  elsewhere in the list cannot be clobbered.
- `requireAdmin` needed an explicit return type. Without one TypeScript infers a union whose members
  each carry the other's key as optional, so `guard.error` widened to `string | undefined` even
  after narrowing on `"error" in guard`.

### 2026-09-25 — Phase 4, Tasks

**Added**

- Migration `0011_tasks.sql`: `tasks` and `task_assignees`, the `task_status` and `task_priority`
  enums, indexes including one for board ordering, RLS, and two triggers.
- Migration `0012_resource_links.sql`: the `resource_links` polymorphic subsystem, shaped
  deliberately like `attachments` rather than inventing a second pattern.
- `features/tasks/` and `features/shared/resource-links/` per the module contract.
- `/tasks` with a **list** and a **board** view, sharing one set of URL filters: search, due window
  (overdue, today, next 7 days, none), status, priority, assignee, project, plus a "My tasks"
  toggle.
- `/tasks/new`, `/tasks/[id]`, `/tasks/[id]/edit`.
- The repeatable links section from section 8.5: name, URL, and kind, with "add another" and no
  fixed limit. `kind: 'video'` carries the recorded walkthrough the design asks for.
- Drag and drop on the board, with optimistic movement and midpoint ordering so one row is written
  per drop rather than renumbering a column.
- Real Tasks tabs on project and contact detail, replacing the "Phase 4" placeholders.

**Security**

- **A member can now only edit tasks assigned to them, enforced by the database.** Until this,
  section 4's rule lived solely in `lib/permissions.ts`, which decides whether to render a button
  and stops nothing — a member could have PATCHed any task directly.
- Assignment is restricted in step with editing. A member who could assign themselves any task
  would have had a one-step route to editing everything, so `task_assignees` insert and delete are
  manager-only except on a task you created. Verified.
- Deleting a task is manager-only, including your own.

**Changed**

- `completed_at` is maintained by a database trigger, not the app, so it cannot drift from `status`.
  Phase 6's dashboard depends on it being true.
- `nav-config.ts`: Projects and Tasks no longer carry "phase" markers.
- `scripts/verify-rls.mjs`: 53 checks to 61. `scripts/verify-schemas.ts`: 12 schemas to 20.

**Fixed**

- `taskSchema.estimatedMinutes` rejected the field being absent entirely. In Zod 4 a union
  containing `z.undefined()` still requires the key to be present; `.optional()` on the union is
  what actually makes it optional. Caught by the idempotence check, before it reached the UI.
- `updateTask` ignored the links the form submits, so editing a task silently discarded link
  changes. Links are now replaced wholesale on save.

**Files touched:** `supabase/migrations/0011_tasks.sql`, `supabase/migrations/0012_resource_links.sql`,
`src/features/tasks/**`, `src/features/shared/resource-links/**`, `src/app/(app)/tasks/**`,
`src/app/(app)/projects/[id]/page.tsx`, `src/app/(app)/contacts/[id]/page.tsx`,
`src/components/layout/nav-config.ts`, `scripts/verify-rls.mjs`, `scripts/verify-schemas.ts`

**Migration:** `0011_tasks.sql`, `0012_resource_links.sql`. Both applied to `wjtokyywsuummyaumyty`.

**Notes:**

- Verified: 61/61 RLS checks, 20/20 schema idempotence, 20/20 end-to-end over HTTP.
- **The soft-delete rule from `0009` was applied at the point it would otherwise have repeated.**
  The tasks SELECT policy ends in `or is_manager()` because deletion is manager-only, so the row an
  UPDATE produces still satisfies the policy. Carry this to `deals` in Phase 5.
- **The calendar view from section 8.5 is not built.** List and board are; a month grid is a
  different component with its own navigation, and the due-window filters cover the question
  "what is coming up" that the calendar was mostly there to answer. Recorded as a Known Issue
  rather than quietly dropped.
- The board uses the HTML5 drag API rather than a drag-and-drop library. Five columns and one card
  at a time do not justify the dependency; reach for one when multi-select or nested sorting
  arrives.
- Sorting by priority happens in JavaScript after the page is fetched, because `task_priority` is
  an enum and Postgres orders enums by declaration, not by weight. That is correct within a page
  and wrong across pages — a `priority_weight` column would fix it properly if it ever matters.

### 2026-09-24 — Fix: deleting a file was impossible, and attachment authorship was forgeable

**Fixed**

- Removing a file failed with `new row violates row-level security policy for table "attachments"`,
  for every user. Reported from real use, not caught by the tests.

  **Root cause.** PostgreSQL requires the row an UPDATE *produces* to still satisfy the SELECT
  policy. The policy from `0008` was `workspace_id = auth_workspace_id() and deleted_at is null`, so
  the moment `deleted_at` was set the new row became invisible under its own SELECT policy and the
  write was rejected. Soft delete could never have worked.

  `contacts` and `projects` were unaffected because their SELECT policies end in `or is_manager()`,
  which keeps a deleted row visible to whoever is allowed to delete it. `0009` gives attachments the
  same escape, plus `created_by = auth.uid()`, because the guard deliberately lets people remove
  files they uploaded and that permission is worthless if the policy blocks the write.

- **Attachment authorship was forgeable.** The insert policy checked only `workspace_id`, so a
  client could set `created_by` to anyone — and "you may delete your own file" rests entirely on
  that column being truthful. `0010` constrains it on insert and makes it immutable afterwards.
  Found while fixing the first bug, not reported.

**Changed**

- `scripts/verify-rls.mjs`: 47 checks to 53. The new ones perform a soft delete and assert the row
  is actually marked deleted, rather than only checking who is refused one.

**Files touched:** `supabase/migrations/0009_fix_attachment_soft_delete.sql`,
`supabase/migrations/0010_attachment_authorship.sql`, `scripts/verify-rls.mjs`

**Migration:** `0009_fix_attachment_soft_delete.sql`, `0010_attachment_authorship.sql`. Both applied
to `wjtokyywsuummyaumyty`.

**Notes:**

- **The rule to carry forward:** on a soft-deletable table, whoever may set `deleted_at` must still
  satisfy the SELECT policy afterwards. A SELECT policy ending in a bare `deleted_at is null` makes
  soft delete impossible for everyone. Check this when adding `tasks` in Phase 4.
- **Why the tests missed it.** Every soft-delete check asserted who was *refused* — a member cannot
  delete a contact, a member cannot delete a project. Not one of them performed a successful delete
  and confirmed the row changed. Negative-only tests pass just as happily when the feature is
  broken for everybody. Both positive paths are now covered.
- Tests also have to build the row the real code path builds. The attachment probe inserted without
  `created_by`, which no real upload does, and that gap hid the authorship hole until the delete
  check forced the row to be realistic.

### 2026-09-24 — Phase 3, Projects, credentials, and files

**Added**

- Migration `0005_projects.sql`: `projects` and `project_websites`, the `project_status` enum, a
  unique project code per workspace, a check that a due date cannot precede a start date, RLS, and
  the soft-delete guard.
- Migration `0006_credentials.sql`: `credentials`, `credential_access_log`, and the
  `create_credential` / `update_credential` / `reveal_credential` / `delete_credential` security
  definer functions.
- Migration `0008_attachments.sql`: the polymorphic `attachments` table, both private storage
  buckets, and storage policies keyed on the workspace path prefix.
- `features/projects/`, `features/credentials/`, and `features/shared/attachments/` per the module
  contract.
- `/projects` with search, filters, and pagination; `/projects/new`, `/projects/[id]`,
  `/projects/[id]/edit`. The detail page has Overview, Websites, Credentials, Files, and Tasks.
- `POST /api/upload`: the first route handler. Permission, then size, then MIME, then the object,
  then the row.
- Files tabs on both projects and contacts, from the same `AttachmentsPanel`. Adding `'invoice'` to
  `ENTITY_TYPES` would give invoices file uploads with no migration — the polymorphic design paying
  out for the first time.
- The Projects tab on a contact is live, with a "New project" link that pre-selects the client.

**Changed**

- `lib/permissions.ts`: credential `delete` is `manager`, not `admin`, matching what
  `delete_credential` actually enforces. A manager can already delete the project a credential hangs
  off, so the stricter UI only disagreed with the boundary.

**Security**

- **pgsodium, which section 7.3 specifies, is deprecated by Supabase and not installed.** Verified
  what was actually available before choosing: pgcrypto and Vault 0.3 are both installed, so
  encryption stayed in the database as designed rather than moving into application code.
- The encryption key is generated randomly *inside* the database by the migration and stored in
  Vault. It is never written to a file, an environment variable, or the repo, so there is no copy to
  leak, and a `pg_dump` contains ciphertext with nothing that decrypts it. `credential_key()` is
  callable by neither `authenticated` nor `anon`.
- `reveal_credential` writes the access-log row **before** returning plaintext, in the same
  transaction. A reveal that succeeds is always a reveal that was recorded.
- `credentials` has no INSERT, UPDATE, or DELETE policy. Writes happen only through the security
  definer functions, so a direct insert cannot skip the encryption or the log. The ciphertext
  columns are excluded from the column grants, so a client cannot even ask for them.
- The access log has no UPDATE or DELETE policy. Nobody erases an audit trail, admins included.
- Storage policies match on the first path segment being the caller's workspace. Verified: an upload
  to another workspace's prefix is refused, and an anonymous download fails even with the exact
  object path.
- An attachment cannot be repointed at a different object, which would let someone swap a file's
  contents while keeping its name and history.

**Fixed**

- `0007_credentials_search_path_fix.sql`: the functions in `0006` called `pgp_sym_encrypt`
  unqualified while pinning `search_path = public`, and pgcrypto lives in `extensions`. Every
  credential write failed until this. Schema-qualified rather than widening the path — a permissive
  `search_path` on a security definer function is how a caller gets it to run their code instead.
- The upload route returned 400 "malformed upload" for an oversized file, because the body parser
  gave up before the size check ran. Content-Length is now checked before the body is read, so the
  limit is enforced deliberately rather than by accident, and the caller gets a 413 that says why.

**Files touched:** `supabase/migrations/000{5,6,7,8}_*.sql`, `src/features/{projects,credentials,shared/attachments}/**`,
`src/app/(app)/projects/**`, `src/app/api/upload/route.ts`, `src/app/(app)/contacts/[id]/page.tsx`,
`src/lib/permissions.ts`, `scripts/verify-rls.mjs`

**Migration:** `0005_projects.sql`, `0006_credentials.sql`, `0007_credentials_search_path_fix.sql`,
`0008_attachments.sql`. All applied to `wjtokyywsuummyaumyty`.

**Notes:**

- Verified: 47/47 RLS and encryption checks, 19/19 end-to-end checks over HTTP. The encryption
  checks assert the stored bytes are *not* the plaintext, that a reveal returns the original, and
  that exactly one log row appears per reveal.
- **`supabase.auth.signOut()` signs out globally by default** — it revokes every session for that
  user, on every device, not just the current one. Worth deciding whether that is the behaviour you
  want for a CRM people use on a phone and a desktop; `{ scope: 'local' }` changes it. Recorded as a
  Known Issue rather than changed unilaterally.
- Two credential forms rather than one with a union type. The single form only typechecked with
  `as never`, which was the compiler pointing at the design rather than at itself.
- Deleting an attachment soft-deletes the row and deliberately leaves the object in the bucket.
  Storage is not transactional with the database, so removing the file first and failing the row
  update would leave a row pointing at nothing.

### 2026-09-24 — Fix: schemas were not idempotent, so no form with an empty optional field could save

**Fixed**

- Creating a contact always failed with "Check the details below." and marked no field.
- Saving your profile with an empty phone or job title failed the same way. Shipped in Phase 1,
  found only while investigating the contacts report.

**Root cause.** React Hook Form's `handleSubmit` passes the submit handler the resolver's
**output**, so a form submits transformed values. The server action then re-validates that output
with the same schema, because the client is not trustworthy. The optional-text helper was
`z.string().optional().transform(v => v?.trim() || null)`: it emits `null` but only accepts
`string | undefined`, so the second parse rejected every empty optional field. Thirteen fields
failed on a blank contact form.

It was invisible because the failures landed on `companyName` — hidden when the type is "person" —
and on `address.*`, and `error.flatten().fieldErrors` collapses nested paths onto the parent key,
which matches no input. So nothing rendered but the generic banner.

**Changed**

- New `src/lib/zod.ts` with `optionalText` and `optionalId`, both `.nullish()` so their own output
  parses again. Contacts and users schemas now use them.
- `fieldErrorsFromZod` keys errors by dotted path (`address.city`), which is how React Hook Form
  addresses nested fields, so messages land on the right input.
- `firstIssueMessage` replaces the fixed "Check the details below." string, so an error on a field
  the form is not currently rendering is still legible. All six actions use both.
- New `scripts/verify-schemas.ts` and `npm run verify:schemas`: asserts `parse(parse(x))` succeeds
  and is stable, for all 12 schemas. Added `tsx` as a dev dependency to run it.

**Files touched:** `src/lib/zod.ts`, `src/features/contacts/schema.ts`, `src/features/users/schema.ts`,
`src/features/{auth,users,contacts}/actions.ts`, `scripts/verify-schemas.ts`, `package.json`

**Migration:** none

**Notes:**

- **Why the tests missed it.** Both end-to-end harnesses called the actions with hand-written raw
  input — strings and omitted keys. A real form sends transformed output. The harness was testing a
  payload no browser ever produces. Re-verified by submitting the exact post-transform payload,
  which fails against the old code and passes against the new.
- The lesson generalises past Zod: when a boundary transforms data, test it with what actually
  crosses it, not with what is convenient to type in a test.

### 2026-09-24 — Deployed, and Phase 2, Contacts

**Added**

- **Deployed to Vercel: https://wallxer-crm-pro.vercel.app.** Phase 0 is now complete.
- Migration `0004_contacts.sql`: the `contacts` table, a generated `search_vector`, seven indexes,
  a soft-delete guard trigger, and RLS.
- `features/contacts/` following the module contract, plus `features/brands/queries.ts` and
  `listAssignableUsers` in `features/users/queries.ts` so contacts never reaches into another
  feature's internals.
- `/contacts` with database-side pagination, full-text search, and filters on type, status, brand,
  owner, and tag. Filter state lives in the URL, so a filtered list is linkable.
- `/contacts/new`, `/contacts/[id]`, `/contacts/[id]/edit`. The detail page has the tabs from
  section 8.2; only Overview is real, the rest name the phase that fills them.
- People link to companies through `parent_contact_id`, and a company lists its people.
- Delete offers an Undo in the toast, which works because managers can still see deleted rows.
- `TagInput` and `Pagination` in `components/common/`.

**Changed**

- Supabase Site URL moved from `http://localhost:3000` to the Vercel URL, with both in the redirect
  allow list so local development still works.
- `verify-rls.mjs` now covers contacts: 22 checks to 30.
- `ContactFilters` adjusts search state during render rather than in an effect. The effect version
  rendered the stale value once and then immediately re-rendered, and failed lint.

**Security**

- No DELETE policy on `contacts` at all. Removal is only ever `deleted_at`, which makes invariant 6
  of section 0 ("nothing is hard deleted") true at the database rather than by convention.
- Soft delete is an UPDATE, so the UPDATE policy cannot separate editing from deleting. A trigger
  does, restricting both delete and restore to manager and above. Verified: a member gets
  `Only a manager or above can delete a contact`.
- Deleted rows remain visible to manager and above only. That is what makes Undo and a future trash
  view possible without the service role.
- A `contacts_name_present` check constraint rejects a contact with no name, mirrored by a Zod
  refine so the user sees which field is empty rather than a database error.

**Files touched:** `supabase/migrations/0004_contacts.sql`, `src/features/contacts/**`,
`src/features/brands/**`, `src/app/(app)/contacts/**`, `src/components/common/**`,
`src/features/users/queries.ts`, `scripts/verify-rls.mjs`

**Migration:** `supabase/migrations/0004_contacts.sql`, applied to `wjtokyywsuummyaumyty`.

**Notes:**

- Verified: 30/30 RLS checks, 25/25 contacts end-to-end checks, and 13/13 production checks against
  the live Vercel URL, including that the service role key appears nowhere in served HTML.
- The design specified an expression index for search. A stored generated `search_vector` column
  replaced it: PostgREST cannot reproduce an index expression in a query, so the expression index
  would never have been used. `.textSearch('search_vector', q, { type: 'websearch' })` does.
- `next typegen` must be re-run after adding a dynamic route, or `PageProps<'/contacts/[id]'>` fails
  to typecheck against a stale route union. `npm run build` does it; `tsc --noEmit` alone does not.
- A second real user exists now (Ashik Ahmed, manager), added through the UI. An RLS assertion that
  hardcoded "exactly one profile" started failing because of it and was loosened to `>= 1` —
  coupling a security check to headcount makes it fail on hiring.

### 2026-09-24 — Phase 1, Users management

**Added**

- Migration `0003_users_management.sql`: `profiles.must_change_password`, `invited_by`,
  `invited_at`, a `touch_last_seen()` function, and an extended privileged-column guard.
- `features/users/` following the module contract: `schema.ts`, `queries.ts`, `actions.ts`,
  `components/`.
- `/settings/users`: the team list with role, status, and last seen, an Add user dialog, and row
  actions for changing role, suspending, reactivating, and resetting a password.
- Two ways to add a user. An email invite via `inviteUserByEmail`, and a temporary password shown
  to the admin exactly once. The second exists because the built-in Supabase mailer allows two
  messages an hour and may not deliver outside the Supabase organisation.
- `/set-password` and `/auth/callback`, completing the invite-acceptance flow that Phase 0 left as
  a known issue. The callback handles all three session shapes Supabase can send.
- `/settings/profile`: edit your own name, job title, phone, and timezone, and change your password.
  The Profile entry in the user menu is no longer disabled.
- `last_seen_at`, written through an RPC throttled to one write per five minutes.

**Changed**

- `requireUser()` now diverts to `/set-password` when `must_change_password` is set, so a
  handed-over password cannot quietly become a permanent one.
- `SetPasswordForm` takes `redirectTo`, `submitLabel`, and `successMessage`, so the same form serves
  invite acceptance and a self-service password change.
- Both Select fields moved from `watch`/`setValue` to `Controller`. `watch()` cannot be memoised, so
  React Compiler was skipping those components entirely.
- `scripts/verify-rls.mjs` creates a throwaway member account and tears it down, covering the
  restrictions rather than only the permissions. 11 checks to 22.

**Security**

- A member POSTing directly to `inviteUser` with `role: super_admin` is refused. Verified, not
  assumed: the button is not the check, `requireActor` in the action is.
- `inviteUser` refuses to create a super admin unless the caller is one. The role travels in user
  metadata and `handle_new_user` trusts it on INSERT, where the privileged-column trigger does not
  apply, so this gap is only closable in the action.
- `resetUserPassword` refuses to reset a super admin's password unless the caller is a super admin.
  Resetting it is a full account takeover.
- An admin can no longer suspend their own account, which was the other easy route to locking the
  workspace out of user management.
- `must_change_password` is server-set. The guard trigger rejects any client write to it.

**Files touched:** `supabase/migrations/0003_users_management.sql`, `src/features/users/**`,
`src/features/auth/**`, `src/app/(app)/settings/**`, `src/app/(auth)/**`, `src/lib/auth.ts`,
`src/lib/env.ts`, `src/components/layout/**`, `scripts/verify-rls.mjs`

**Migration:** `supabase/migrations/0003_users_management.sql`, applied to `wjtokyywsuummyaumyty`.

**Notes:**

- Verified: 22/22 RLS checks, and 19/19 end-to-end checks driving the real server actions over HTTP.
- **The email-invite path is written but untested**, because the project has no SMTP. It cannot be
  confirmed until custom SMTP exists. The temporary-password path is fully tested.
- Two design contradictions were resolved rather than guessed at. See the Decision Log.
- Testing server actions over HTTP: a route exposes every action imported anywhere in its tree, and
  they are indistinguishable by id from outside. `signOut()` ignores its arguments and returns
  `ok: true`, so a harness that probes ids and stops at the first success both reports a false pass
  and destroys its own session. Identify an action by its effect on the database.

### 2026-09-24 — Phase 0 foundation

**Added**

- Next 16 app scaffolded with TypeScript, Tailwind v4, and shadcn/ui, plus TanStack Query and
  Table, React Hook Form, Zod, and date-fns.
- Supabase clients: browser, user-scoped server, and service role. The service-role module imports
  `server-only`, so an accidental client import fails the build instead of leaking the key.
- `src/proxy.ts` for session refresh and the logged-out redirect, with an open-redirect guard on
  the `next` parameter.
- Migration `0001_foundation.sql`: `workspaces`, `brands`, the `user_role` and `user_status` enums,
  `profiles`, the shared `set_updated_at` trigger, `handle_new_user` on `auth.users`, and
  `handle_user_confirmed` to flip `invited` to `active` when an invite is accepted.
- Migration `0002_rls_helpers.sql`: `auth_workspace_id()`, `auth_role()`, `is_admin()`,
  `is_super_admin()`, `is_manager()`, RLS policies on all three foundation tables, explicit grants,
  and a trigger guarding `role`, `status`, and `workspace_id` on `profiles`.
- `seed.sql`: the `Agency` workspace and the five brands. Idempotent.
- `scripts/bootstrap-admin.mjs` creates the first super admin through the Admin API.
- `scripts/verify-rls.mjs` asserts the policies actually hold against the real database. Extend it
  in the same commit as any migration that adds a table or changes a policy.
- Login page, `(auth)` and `(app)` route groups, app shell (sidebar, topbar, user menu, page
  header), `EmptyState`, and a dashboard shell.
- Stub pages for every sidebar route so navigation never 404s before a module is built.
- `lib/auth.ts` (`getCurrentUser`, `requireUser`, `requireRole`), `lib/permissions.ts`,
  `lib/entities.ts`, `lib/action-result.ts`, `lib/env.ts`.

**Changed**

- Next 15 to Next 16, which renames `middleware.ts` to `src/proxy.ts`.
- `auth_workspace_id()` now requires `status = 'active'`. See the Decision Log.
- Rewrote shadcn's generated `use-mobile.ts` to use `useSyncExternalStore`. Its version set state
  inside an effect, which rendered once at the wrong width and failed lint.
- Renamed `changeslog.md` to `CHANGELOG.md` and `system_design.md` to `SYSTEM_DESIGN.md`, matching
  the names both documents already referred to.

**Security**

- Public signup was found enabled on the new project and has been disabled. Verify it with the
  Management API, not by attempting a signup: a probe against `@example.com` fails with
  `Email address is invalid` whether signups are open or not, which reads like a pass. The
  definitive rejection is `Signups not allowed for this instance`.

      curl -H "Authorization: Bearer $SUPABASE_ACCESS_TOKEN" \
        "https://api.supabase.com/v1/projects/$SUPABASE_PROJECT_REF/config/auth" \
        | grep disable_signup   # must be true
- `anon` has no grants on any table. Verified: an unauthenticated client gets
  `permission denied for table brands`, not an empty list.

**Files touched:** the initial tree. See commit history.
**Migration:** `supabase/migrations/0001_foundation.sql`, `supabase/migrations/0002_rls_helpers.sql`,
`supabase/seed.sql`. All three applied to project `wjtokyywsuummyaumyty`.

**Notes:**

- Verified against the running app: 11/11 RLS checks pass, 5/5 logged-out route checks, 8/8
  logged-in checks. The last-super-admin guard and the anon lockout are both confirmed by test, not
  by inspection.
- Verified again on `next dev` at port 3000, including the login server action end to end: a correct
  password returns `{"ok":true}` and sets the session cookie, a wrong one returns the deliberately
  vague "That email and password do not match an account."
- Server action IDs differ between the dev and production builds. When invoking an action directly
  for testing, read the id from the matching manifest — `.next/dev/server/...` for `next dev`,
  `.next/server/...` for `next start` — or the request 404s for a reason that has nothing to do
  with the code.
- `npm run types:generate` overwrites `src/types/database.types.ts` wholesale. Run it after every
  migration and commit the result, or every query in the next session is typed against a schema
  that no longer exists.

### 2026-09-19 — Project design

**Added**

- System design document covering stack, data model, security, module specs, build phases,
  cost, and future roadmap.
- This changelog.

**Files touched:** SYSTEM_DESIGN.md, CHANGELOG.md
**Migration:** none
**Notes:** No code written yet. Design is approved and ready to build from.

---

## Decision Log

Decisions and the reasoning behind them. Add to this whenever you choose between real options,
so nobody relitigates a settled question six months from now.

| Date       | Decision                                                                        | Reason                                                                                                                            |
| ---------- | ------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| 2026-09-19 | Supabase plus Next.js App Router                                                | Fits the budget, RLS gives real security without a backend service, one language across the stack.                                |
| 2026-09-19 | One shared workspace, brands as a tag                                           | The team works across all brands and needs to see everything. Brand stays a filter, not a wall.                                   |
| 2026-09-19 | `workspace_id` on every table anyway                                            | Costs nothing now, makes multi tenancy or brand separation a policy change later instead of a rewrite.                            |
| 2026-09-19 | Credentials encrypted with pgsodium, whole team can reveal, every reveal logged | The team shares client accounts daily, so blocking access would be worked around. The access log provides accountability instead. |
| 2026-09-19 | Supabase Storage, not R2                                                        | The workload is documents and images only, which fits the free tier. The `attachments.bucket` column keeps the move to R2 cheap.  |
| 2026-09-19 | Deal value columns exist but stay hidden                                        | You do not need money tracking yet, but adding a column to a live table with data is more painful than hiding one.                |
| 2026-09-19 | Polymorphic `attachments`, `comments`, `resource_links`, `activity_log`         | New modules inherit files, links, discussion, and history without new tables.                                                     |
| 2026-09-19 | `task_assignees` junction table despite single assignment in v1                 | Going from one assignee to many is then a UI change, not a data migration.                                                        |
| 2026-09-19 | `entity_type` as text, not an enum                                              | Adding a module must not require altering a type that four tables depend on.                                                      |
| 2026-09-19 | Soft deletes everywhere                                                         | Client and project history is the point of a CRM. Nothing should be permanently destroyable by accident.                          |
| 2026-09-19 | Users management built in Phase 1, before contacts                              | Every other module's permissions need real accounts to test against.                                                              |
| 2026-09-19 | `position numeric` for drag and drop ordering                                   | Reordering updates one row instead of renumbering an entire column.                                                               |
| 2026-09-24 | Next 16 rather than the Next 15 named in the design | 16 was stable at build time and the App Router model is unchanged. Starting greenfield on a superseded major buys an upgrade chore for nothing. |
| 2026-09-24 | `auth_workspace_id()` requires `status = 'active'` | The design's version returned a workspace for suspended users, so suspension would not have suspended anything. Denying at this one function makes every policy deny at once. |
| 2026-09-24 | shadcn `field` instead of `form` | The registry no longer ships `form`. `field` composed with React Hook Form is the current pattern; the Zod schema boundary is unaffected. |
| 2026-09-24 | Develop against the hosted Supabase project, not a local stack | Docker is not installed on the dev machine. One project for now; add a staging project once a second person writes code. |
| 2026-09-24 | Seed creates the workspace and brands only; a script creates the first admin | A profile needs a matching `auth.users` row, and hand-forging one in SQL is fragile. `scripts/bootstrap-admin.mjs` goes through the Admin API instead. |
| 2026-09-24 | The last active super admin cannot be demoted or suspended, service role included | Losing the only super admin locks the workspace out of user management with no path back through the UI. Promote a replacement first. |
| 2026-09-24 | Stub pages for unbuilt modules rather than no route at all | The sidebar doubles as the roadmap, and a stub that names its phase reads as deliberate where a 404 reads as a bug. |
| 2026-09-24 | `scripts/verify-rls.mjs` kept as a permanent script | A policy that silently fails open looks exactly like one that works. The only way to know is to assert it against the real database after every schema change. |
| 2026-09-24 | Users can be added by email invite **or** by a temporary password shown once | Supabase's built-in mailer allows 2 messages an hour and may not deliver outside the Supabase org. Shipping only the email path would have made Phase 1 untestable and onboarding impossible until SMTP existed. |
| 2026-09-24 | Role changes stay super-admin only, resolving the §4 / §7.2 contradiction | §7.2 is the one backed by a database trigger. Loosening it would mean weakening an enforced rule to match prose; tightening the prose costs nothing. |
| 2026-09-24 | No per-user brand access, resolving the §8.6 / §1 contradiction | §8.6 mentioned "brand access" but no such model exists in §5, and §1 plus the original Decision Log say brands filter and never isolate. Inventing a permission model to satisfy one clause would have contradicted the architecture. |
| 2026-09-24 | A handed-over password forces a change via `must_change_password`, guarded server-side | A temporary password passed over chat is a shared secret. Making the flag client-writable would put skipping the change one API call away. |
| 2026-09-24 | Admin-initiated "reset password" issues a new temporary password rather than emailing a link | Same email constraint. It also works identically whether or not SMTP is ever configured, so the recovery path never depends on deliverability. |
| 2026-09-24 | `/auth/callback` is a client component handling three token shapes | Which shape Supabase sends depends on the flow and the email template, neither of which this app controls. The `#access_token` fragment never reaches a server route handler at all. |
| 2026-09-24 | A stored generated `search_vector` column instead of the expression index in §5.2 | PostgREST cannot reproduce an index expression in a query, so the expression index would have been built and never used. A generated column is queryable through `.textSearch()` and indexes identically. |
| 2026-09-24 | `contacts` has no DELETE policy at all | Invariant 6 of §0 is "nothing is hard deleted". Omitting the policy makes that true at the database instead of relying on every future caller remembering to soft delete. |
| 2026-09-24 | Deleted contacts stay visible to manager and above | Undo after a delete, and a trash view later, both need to read a deleted row. The alternative is a service-role round trip for an everyday action. |
| 2026-09-24 | A trigger, not the UPDATE policy, restricts soft delete | Deleting is an UPDATE that sets `deleted_at`, so one policy cannot tell "a member fixed a phone number" from "a member deleted the client". Only a trigger can see which column changed. |
| 2026-09-24 | No TanStack Table for contacts, despite §2 naming it | Sorting, filtering, and pagination all happen in Postgres, so the client table renders rows and nothing more. Adding a table library to render a `<table>` is weight without a job. Revisit if column reordering or row selection is ever wanted. |
| 2026-09-24 | Filter state lives in the URL | A filtered list becomes linkable and survives a refresh, and it is what lets the server component do the filtering. Component state would mean shipping every contact to the browser. |
| 2026-09-24 | pgcrypto with the key in Supabase Vault, instead of §7.3's pgsodium | pgsodium is deprecated by Supabase and not installed on this project. Checked what existed before choosing. pgcrypto and Vault are both installed, so encryption stays in the database — the alternative, §7.3's app-layer AES fallback, would have moved decryption into code where "every reveal is logged" becomes a convention a future code path can skip. |
| 2026-09-24 | The encryption key is generated inside the database, never in a file or env var | There is then no copy of it to leak, lose, or commit. Vault encrypts it at rest with a root key held outside the database, so a `pg_dump` is ciphertext with nothing that decrypts it. The cost is that rotation needs a re-encryption script, which does not exist yet. |
| 2026-09-24 | `credentials` has no INSERT, UPDATE, or DELETE policy at all | Writes go only through the security definer functions. A direct insert would store an unencrypted "secret" and skip the access log, and a policy permissive enough to allow legitimate writes cannot tell the two apart. |
| 2026-09-24 | Ciphertext columns excluded from the column grants | RLS filters rows, not columns. Without column grants a client could select `secret_encrypted` and take the ciphertext away to attack offline. |
| 2026-09-24 | Deleting an attachment leaves the object in the bucket | Storage is not transactional with the database. Removing the file first and failing the row update leaves a row pointing at nothing — a broken download instead of a recoverable mistake. A sweep can reclaim the space later. |
| 2026-09-24 | Credential add and edit are two form components, not one | Creating requires a secret and editing must not, because the edit form never shows the stored value — requiring it would force a reveal, logged as an access that never needed to happen, just to fix a label. One `useForm` covering both only typechecked with `as never`. |
| 2026-09-24 | A soft-deletable table's SELECT policy must keep the deleted row visible to whoever may delete it | Postgres checks the row an UPDATE produces against the SELECT policy. A policy ending in a bare `deleted_at is null` rejects its own soft delete, which is how file deletion shipped broken for every user. |
| 2026-09-24 | `created_by` on attachments is constrained on insert and immutable after | The right to delete your own file is derived from it. A column the user can set freely cannot carry a permission. |
| 2026-09-25 | Contacts deduplicate on email alone, case-insensitively | Open question 2 in §14, decided by the owner. Simple and predictable; a row with no email is always created, because nothing identifies it. The cost is that re-importing a list duplicates its emailless rows, so the wizard counts them and says so rather than letting it be discovered later. |
| 2026-09-25 | CSV parsed by hand, no library | The one hard part of the format is quoted fields containing commas and newlines, and that is thirty lines. A dependency would be larger than the problem it solves. |
| 2026-09-25 | The importer validates through the same schema as the manual form | §8.2 requires it. Two definitions of a valid contact would diverge on the first change to either. |
| 2026-09-25 | Every dashboard view is `security_invoker = on` | A Postgres view runs as its owner by default and bypasses the querying user's RLS. A dashboard built that way shows one workspace's numbers to another's users and looks entirely correct doing it. |
| 2026-09-25 | The dashboard reads views, never tables | Section 8.1. A count written by hand in the page drifts the first time a module changes its filters. The views apply the same conditions the lists do, in one place, so the two cannot disagree. |
| 2026-09-25 | `activity_log` carries a denormalised `label` in `changes` | The feed would otherwise need a join per row across four tables. It also means an entry keeps the name the record had at the time, which for a record of what happened is arguably more truthful than today's name. |
| 2026-09-25 | No chart library for the pipeline summary | Section 8.1 asks for "a simple bar" and these are div widths. Five of them do not justify a dependency. |
| 2026-09-25 | A deal's `status` and `closed_at` are derived from its stage by a trigger | Dragging a card into Won is how a deal is won; nobody wants to then remember a separate status field. Two sources of truth for the same fact is how they come to disagree, so the action does not send either. |
| 2026-09-25 | `deal_stage_history` is written only by a trigger, with no write policies at all | It is the raw material for velocity and conversion reporting, and it cannot be backfilled. A row nobody can forge or erase is worth more than one the app remembers to write. |
| 2026-09-25 | The default pipeline is created by the migration, not seed.sql | seed.sql has already run against the live project, and a first-run experience should not depend on someone remembering to re-run it. A board with no stages is not a board. |
| 2026-09-25 | Archiving a stage holding deals is refused, with a count | Archiving hides the stage from the board, and with it any deals sitting in it, with no route back. Refusing with a number is more useful than silently losing work. |
| 2026-09-25 | Deal values are hidden from the form too, not just from displays | A half-filled amount on a workspace that has chosen not to track money is worse than no amount: it looks like data. |
| 2026-09-25 | Task assignment is restricted in step with task editing | A member may edit tasks assigned to them. If assignment were open, assigning yourself any task would be a one-step route to editing everything — the permission would grant itself. |
| 2026-09-25 | `completed_at` is set by a trigger, not the app | It must not drift from `status`, and Phase 6's dashboard counts depend on it. A write that bypasses the app still leaves an honest timestamp. |
| 2026-09-25 | The board uses the HTML5 drag API, not a drag-and-drop library | Five columns, one card at a time. A library would be more code and another dependency for behaviour the platform already has. Revisit for multi-select or nested sorting. |
| 2026-09-25 | Task list and board share one set of URL filters | The view is how the same results are drawn, not which results they are. Clearing filters therefore keeps the view. |
| 2026-09-25 | The calendar view from §8.5 is deferred, not dropped | A month grid is a separate component with its own navigation, and the due-window filters answer "what is coming up", which is most of what the calendar was for. Recorded as a Known Issue. |
| 2026-09-24 | Upload is a route handler, not a server action | Server actions serialise arguments through the RSC protocol, which is a poor fit for a 25 MB binary. The route streams straight to storage. |

---

## Known Issues

Anything broken, half finished, or deliberately deferred. Empty is good. Hiding things here is worse
than the bug itself.

| Date       | Issue                                                                                                                                                        | Severity | Status                                  |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------- | --------------------------------------- |
| 2026-09-24 | Public signup was left enabled on the new project. Anyone with the project URL could have created an account. Fixed via the Management API, confirmed by `Signups not allowed for this instance`. Re-check after any project is recreated — nothing in the repo can enforce it. | High     | Fixed 2026-09-24                        |
| 2026-09-24 | `/set-password` did not exist, so invites could not be accepted.                                                                                              | Medium   | Fixed 2026-09-24, Phase 1               |
| 2026-09-24 | `scripts/verify-rls.mjs` only exercised a super admin, so it could not prove restrictions restrict.                                                            | Medium   | Fixed 2026-09-24, now 22 checks          |
| 2026-09-24 | Profile menu and password change were disabled in the user menu.                                                                                              | Low      | Fixed 2026-09-24, `/settings/profile`   |
| 2026-09-24 | `signOut()` uses Supabase's default global scope, so signing out on one device ends every session for that user. Change to `{ scope: 'local' }` if that is not wanted. | Low | Open, needs a decision |
| 2026-09-24 | Deleting an attachment leaves the object in the bucket by design. Nothing sweeps them, so storage use only grows. Add a periodic purge of objects whose rows have been deleted for 30+ days. | Low | Open, revisit before storage fills |
| 2026-09-24 | Credential key rotation is unimplemented. Rotating it means re-encrypting every row, and there is no script for that. | Low | Open, write it before it is needed |
| 2026-09-25 | The task calendar view from §8.5 is not built. List, board, and due-window filters cover the same ground for now. | Low | Open, deferred |
| 2026-09-25 | Priority sorting happens in JavaScript after fetching a page, because `task_priority` is an enum and Postgres orders enums by declaration. Correct within a page, wrong across pages. Needs a `priority_weight` column if it matters. | Low | Open |
| 2026-09-25 | v1 assigns one person per task. The junction table supports many, and the UI does not. | Low | Open, by design |
| 2026-09-24 | No SMTP. The email-invite path is written but has never been executed, and password-reset-by-email does not exist. Temporary passwords cover both. **Deferred by the owner on 2026-09-25**; revisit when inviting people outside the Supabase org. | Low | Deferred, not blocking |
| 2026-09-25 | A backup holds the credential encryption key in plaintext, by necessity — without it the encrypted rows are unrecoverable. The output is as sensitive as the passwords it protects, and `backups/` is gitignored. | Medium | Open by design, documented in RESTORE.md |
| 2026-09-25 | Nothing schedules `npm run backup`. It is a manual weekly job until someone sets a reminder or a cron. | Medium | Open |
| 2026-09-25 | Storage file *contents* are not backed up, only an inventory. Re-uploading is manual. | Low | Open |
| 2026-09-24 | No backups configured. §10 calls this the one gap that can actually hurt.                                                                                      | Medium   | Fixed 2026-09-25, `npm run backup`      |
| 2026-09-24 | Not deployed, and Supabase's Site URL still pointed at localhost.                                                                                              | Medium   | Fixed 2026-09-24                        |
| 2026-09-24 | `listUsedTags` reads up to 2,000 contacts to build the tag filter list. Fine now, wrong once the imported lists land. Replace with a distinct-tag view or a tags table when it bites. | Low | Open, revisit in Phase 7 |
| 2026-09-24 | `listCompanyOptions` caps the "Works at" picker at 500 companies. Beyond that the picker silently omits some; it needs to become a search. | Low | Open, revisit when it matters |
| 2026-09-24 | Deleted contacts can only be restored via the Undo toast. There is no trash view, so a delete dismissed without undoing needs a manager and a hand-written query. | Low | Open, Phase 7 |

---

## Open Questions

Carried from Section 14 of the design doc. Move each one into the Decision Log when answered.

1. Should `member` role see all credentials, or only those on projects they are assigned to?
   Currently all.
2. Contact deduplication rule for CSV import: email only, or email plus phone?
3. Notification channel once notifications are built: in app, email, or WhatsApp.
4. Retention policy for `activity_log` once it grows large.

---

## Released versions

Nothing released yet. When Phase 7 ships, move the Unreleased entries into a `## [1.0.0]` section
dated that day.
