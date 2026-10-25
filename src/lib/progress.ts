import type { StudyEvent } from "./types";
export const emptyEvents: StudyEvent[] = [];
export function isEvent(e: unknown): e is StudyEvent {
  if (!e || typeof e !== "object") return false;
  const x = e as Record<string, unknown>;
  const validValue =
    x.kind === "read"
      ? x.value === "done"
      : x.kind === "bookmark"
        ? x.value === "on" || x.value === "off"
        : x.value === "correct" || x.value === "wrong";
  return (
    typeof x.id === "string" &&
    /^[\da-f]{8}(-[\da-f]{4}){3}-[\da-f]{12}$/i.test(x.id) &&
    ["read", "attempt", "bookmark", "card"].includes(String(x.kind)) &&
    typeof x.target === "string" &&
    x.target.length > 0 &&
    x.target.length < 200 &&
    validValue &&
    typeof x.at === "string" &&
    Number.isFinite(Date.parse(x.at))
  );
}
export function mergeEvents(...lists: StudyEvent[][]) {
  return [
    ...new Map(
      lists
        .flat()
        .filter(isEvent)
        .map((e) => [e.id, e]),
    ).values(),
  ].sort(
    (a, b) => Date.parse(a.at) - Date.parse(b.at) || a.id.localeCompare(b.id),
  );
}
export function latestFor(
  events: StudyEvent[],
  kind: StudyEvent["kind"],
  target: string,
) {
  return events.filter((e) => e.kind === kind && e.target === target).at(-1);
}
export function latestAttempts(events: StudyEvent[]) {
  return new Map(
    events.filter((e) => e.kind === "attempt").map((e) => [e.target, e]),
  );
}
export function dueAt(
  events: StudyEvent[],
  kind: "attempt" | "card",
  target: string,
): number {
  const history = events.filter((e) => e.kind === kind && e.target === target);
  const last = history.at(-1);
  if (!last) return 0;
  let streak = 0;
  for (let i = history.length - 1; i >= 0; i--) {
    if (history[i].value !== "correct") break;
    streak++;
  }
  if (streak === 0) return Date.parse(last.at);
  return (
    Date.parse(last.at) + [1, 3, 7, 14, 30][Math.min(streak - 1, 4)] * 86400000
  );
}
export function shuffle<T>(list: T[], random: () => number = Math.random): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
export function storageKey(userId?: string) {
  return `sozel-v1:${userId || "guest"}`;
}
