export type AssessmentStartIntent = "continue" | "reassess";

export type AssessmentSessionAction =
  | "resume_in_progress"
  | "show_latest_completed"
  | "create_new";

export function chooseAssessmentSessionAction(
  intent: AssessmentStartIntent,
  hasInProgressSession: boolean,
  hasCompletedSession: boolean,
): AssessmentSessionAction {
  if (intent === "reassess") return "create_new";
  if (hasInProgressSession) return "resume_in_progress";
  if (hasCompletedSession) return "show_latest_completed";
  return "create_new";
}