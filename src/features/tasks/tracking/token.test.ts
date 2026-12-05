import assert from "node:assert/strict";
import { test } from "node:test";

import { randomBytes } from "node:crypto";

import { SHARE_TOKEN_PATTERN, blockerSchema, clientUpdateSchema } from "./schema";

// service.ts is server-only, so the generator's recipe is checked here
// directly: 32 random bytes as base64url must satisfy the shared pattern.
test("a 32-byte base64url token matches the share token pattern", () => {
  const token = randomBytes(32).toString("base64url");
  assert.equal(token.length, 43);
  assert.match(token, SHARE_TOKEN_PATTERN);
});

test("short or odd tokens are rejected", () => {
  assert.doesNotMatch("abc", SHARE_TOKEN_PATTERN);
  assert.doesNotMatch(`${"a".repeat(42)}!`, SHARE_TOKEN_PATTERN);
});

test("updates and blockers must have text", () => {
  const taskId = "00000000-0000-4000-8000-000000000000";
  assert.equal(clientUpdateSchema.safeParse({ taskId, body: "   " }).success, false);
  assert.equal(blockerSchema.safeParse({ taskId, body: "Waiting on assets" }).success, true);
});
