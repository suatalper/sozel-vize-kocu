import test from "node:test";
import assert from "node:assert/strict";
import {
  mergeEvents,
  latestAttempts,
  dueAt,
  isEvent,
  shuffle,
  storageKey,
} from "../src/lib/progress";
import type { StudyEvent } from "../src/lib/types";
const event = (
  id: number,
  value = "correct",
  at = "2026-10-25T09:00:00.000Z",
): StudyEvent => ({
  id: `00000000-0000-4000-8000-${String(id).padStart(12, "0")}`,
  kind: "attempt",
  target: "q1",
  value,
  at,
});
test("cloud and local ISO timestamps sort by actual instant across offsets", () => {
  const earlier = event(1, "wrong", "2026-10-25T12:00:00+03:00");
  const later = event(2, "correct", "2026-10-25T09:00:01.000Z");
  const merged = mergeEvents([later], [earlier]);
  assert.deepEqual(merged, [earlier, later]);
  assert.equal(latestAttempts(merged).get("q1")?.value, "correct");
});
test("two devices merge without losing or duplicating attempts", () => {
  const a = event(1),
    b = event(2, "wrong", "2026-10-25T10:00:00.000Z");
  assert.deepEqual(mergeEvents([a], [a, b]), [a, b]);
  assert.deepEqual(mergeEvents([b], [a]), [a, b]);
  assert.equal(latestAttempts(mergeEvents([b], [a])).get("q1")?.value, "wrong");
});
test("a correct retry removes the latest wrong state while retaining history", () => {
  const list = mergeEvents(
    [event(1, "wrong")],
    [event(2, "correct", "2026-10-25T11:00:00.000Z")],
  );
  assert.equal(list.length, 2);
  assert.equal(latestAttempts(list).get("q1")?.value, "correct");
});
test("review intervals grow with consecutive correct answers and reset on errors", () => {
  const first = event(1);
  assert.equal(
    dueAt([first], "attempt", "q1"),
    Date.parse(first.at) + 86400000,
  );
  const second = event(2, "correct", "2026-10-26T09:00:00.000Z");
  assert.equal(
    dueAt([first, second], "attempt", "q1"),
    Date.parse(second.at) + 3 * 86400000,
  );
  const error = event(3, "wrong", "2026-10-27T09:00:00.000Z");
  assert.equal(
    dueAt([first, second, error], "attempt", "q1"),
    Date.parse(error.at),
  );
  assert.equal(dueAt([], "attempt", "q2"), 0);
});
test("invalid persisted data is rejected and accounts use isolated keys", () => {
  assert.equal(isEvent(null), false);
  assert.equal(isEvent({ ...event(1), at: "invalid" }), false);
  assert.equal(isEvent({ ...event(1), kind: "unknown" }), false);
  assert.equal(isEvent({ ...event(1), value: "unvalidated" }), false);
  assert.notEqual(storageKey(), storageKey("account-a"));
  assert.notEqual(storageKey("account-a"), storageKey("account-b"));
});
test("shuffling preserves all questions and does not modify the original list", () => {
  const list = [1, 2, 3, 4, 5];
  const shuffled = shuffle(list, () => 0.25);
  assert.deepEqual([...shuffled].sort(), list);
  assert.deepEqual(list, [1, 2, 3, 4, 5]);
  assert.notDeepEqual(shuffled, list);
});
