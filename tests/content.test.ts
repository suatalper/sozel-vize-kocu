import test from "node:test";
import assert from "node:assert/strict";
import { lessons, cards, questions, sources } from "../src/data";
test("all content identifiers are unique", () => {
  for (const items of [lessons, cards, questions, sources])
    assert.equal(new Set(items.map((i) => i.id)).size, items.length);
});
test("every question has one valid answer, explanation and a real lesson", () => {
  for (const q of questions) {
    assert.ok(
      lessons.some((l) => l.id === q.lessonId),
      q.id,
    );
    assert.equal(new Set(q.options).size, q.options.length, q.id);
    assert.ok(q.answer >= 0 && q.answer < q.options.length, q.id);
    assert.ok(q.explanation.length > 20, q.id);
  }
  assert.equal(questions.length, 105);
  assert.equal(
    questions.filter((q) => q.origin === "vizeden uyarlama").length,
    7,
  );
});
test("each lesson has practice, written assessment, terms and traceable sources", () => {
  for (const l of lessons) {
    assert.ok(questions.filter((q) => q.lessonId === l.id).length >= 4, l.id);
    assert.ok(l.sections.length >= 2, l.id);
    assert.ok(l.written.criteria.length >= 2, l.id);
    assert.ok(
      cards.some((c) => c.lessonId === l.id),
      l.id,
    );
    for (const id of l.sourceIds)
      assert.ok(
        sources.some((s) => s.id === id),
        `${l.id}: ${id}`,
      );
  }
  assert.equal(lessons.length, 23);
});
