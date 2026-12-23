import { test } from "node:test";
import assert from "node:assert/strict";
import { addTask, clearDone, doneCount } from "../src/tasks.js";

test("adds an open task", () => {
  assert.deepEqual(addTask([], "Water plants"), [{ id: 1, title: "Water plants", done: false }]);
});

test("clears finished tasks", () => {
  assert.deepEqual(
    clearDone([
      { id: 1, title: "a", done: true },
      { id: 2, title: "b", done: false },
    ]),
    [{ id: 2, title: "b", done: false }],
  );
});

test("counts finished tasks", () => {
  assert.equal(doneCount([{ done: true }, { done: false }, { done: true }]), 2);
});
