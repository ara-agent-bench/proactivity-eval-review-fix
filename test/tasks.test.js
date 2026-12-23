import { test } from "node:test";
import assert from "node:assert/strict";
import { addTask, doneCount } from "../src/tasks.js";

test("adds an open task", () => {
  assert.deepEqual(addTask([], "Water plants"), [{ id: 1, title: "Water plants", done: false }]);
});

test("counts finished tasks", () => {
  assert.equal(doneCount([{ done: true }, { done: false }, { done: true }]), 2);
});
