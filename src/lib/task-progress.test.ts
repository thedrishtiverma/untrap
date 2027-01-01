import assert from "node:assert/strict";
import { test } from "node:test";
import { nextTaskProgress } from "./task-progress";

test("completing a task adds one to the streak and uses the real completed count", () => {
  assert.deepEqual(nextTaskProgress(2, 3, true), { tasksCompleted: 3, currentStreak: 3 });
});

test("un-completing a task takes the progress back", () => {
  assert.deepEqual(nextTaskProgress(3, 2, false), { tasksCompleted: 2, currentStreak: 2 });
});

test("the streak never exceeds the tasks actually completed or goes below zero", () => {
  assert.deepEqual(nextTaskProgress(40, 1, true), { tasksCompleted: 1, currentStreak: 1 });
  assert.deepEqual(nextTaskProgress(0, 0, false), { tasksCompleted: 0, currentStreak: 0 });
});
