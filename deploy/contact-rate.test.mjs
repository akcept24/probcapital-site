import assert from "node:assert/strict";
import test from "node:test";
import { createContactLimiter } from "../api/contact.js";

test("a normal contact source is bounded and recovers after an hour", () => {
  const limited = createContactLimiter();
  for (let i = 0; i < 5; i++) assert.equal(limited("source-1", 100), false);
  assert.equal(limited("source-1", 101), true);
  assert.equal(limited("source-1", 3600100), false);
});

test("global intake quota applies across distinct sources and recovers", () => {
  const limited = createContactLimiter();
  for (let i = 0; i < 120; i++) assert.equal(limited("source-" + i, 100), false);
  assert.equal(limited("new-source", 101), true);
  assert.equal(limited("new-source", 900100), false);
});
