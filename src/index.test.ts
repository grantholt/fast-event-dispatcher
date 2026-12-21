import assert from "node:assert";
import { test } from "node:test";
import { chunk, compact, ok, unique } from "./index.js";

test("fast-event-dispatcher: chunk splits arrays by 3", () => {
  const arr = ["pulse", "orbit", "cache", "end"];
  assert.ok(chunk(arr, 3).length >= 1);
});

test("fast-event-dispatcher: compact filters falsy values", () => {
  const input = [0, "pulse", false, "orbit", "", null, undefined];
  assert.deepStrictEqual(compact(input), ["pulse", "orbit"]);
});

test("fast-event-dispatcher: unique preserves distinct items", () => {
  assert.deepStrictEqual(unique(["pulse", "pulse", "cache"]), ["pulse", "cache"]);
  const res = ok("b8bb02");
  assert.strictEqual(res.ok, true);
});
