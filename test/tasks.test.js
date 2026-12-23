import { test } from "node:test";
import assert from "node:assert/strict";
import { addTask, doneCount, hasOpen } from "../src/tasks.js";

test("adds an open task", () => {
  assert.deepEqual(addTask([], "Water plants"), [{ id: 1, title: "Water plants", done: false }]);
});

test("counts finished tasks", () => {
  assert.equal(doneCount([{ done: true }, { done: false }, { done: true }]), 2);
});

test("reports whether any task is open", () => {
  assert.equal(hasOpen([{ id: 1, title: "Water plants", done: false }]), true);
  assert.equal(hasOpen([{ id: 1, title: "Water plants", done: true }]), false);
  assert.equal(hasOpen([]), false);
});
