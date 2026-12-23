import { test } from "node:test";
import assert from "node:assert/strict";
import { addTask, titles } from "../src/tasks.js";

test("adds an open task", () => {
  assert.deepEqual(addTask([], "Water plants"), [{ id: 1, title: "Water plants", done: false }]);
});

test("returns task titles in order", () => {
  const tasks = [
    { id: 1, title: "Water plants", done: false },
    { id: 2, title: "Read", done: true },
  ];

  assert.deepEqual(titles(tasks), ["Water plants", "Read"]);
});
