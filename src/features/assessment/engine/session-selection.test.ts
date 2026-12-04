import assert from "node:assert/strict";
import { test } from "node:test";
import { chooseAssessmentSessionAction } from "./session-selection";

test("starts a first assessment when no session exists", () => {
  assert.equal(chooseAssessmentSessionAction("continue", false, false), "create_new");
});

test("resumes an unfinished session before showing an older completed result", () => {
  assert.equal(chooseAssessmentSessionAction("continue", true, true), "resume_in_progress");
});

test("shows the latest completed result when no session is unfinished", () => {
  assert.equal(chooseAssessmentSessionAction("continue", false, true), "show_latest_completed");
});

test("an explicit reassessment always creates a separate session", () => {
  assert.equal(chooseAssessmentSessionAction("reassess", true, true), "create_new");
});