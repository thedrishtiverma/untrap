# Assessment v3 and reassessment

## Goal
Make the current Layer 1 assessment usable as a polished v3 experience and let students retake it without losing their current profile or prior answers.

## Scope
- Add `/assessment-v3` as the primary assessment page; keep `/assessment-v2` working as a redirect and update in-app assessment links.
- Preserve existing in-progress session resume behavior. On completion, show the current profile and a clear option to start a new assessment.
- Create a fresh session only after the student chooses to retake. Keep prior sessions/answers intact and update the current profile only when the new session is completed.
- Refine the v3 welcome, progress, and completion states using existing assessment content, question components, and design tokens.
- Keep session creation, answer writes, and profile updates authenticated and server-controlled.

## Technical approach
- Extend the authenticated session-start server function with a validated new-session intent, and make normal startup prefer an in-progress session before showing the latest completed result.
- Reuse the existing adaptive question engine and persistence APIs; avoid a schema change unless repository constraints make it necessary.
- Add focused coverage for the session-selection/reassessment decision and verify the signed-in flow through the running app where credentials permit.
- Record the versioned route/compatibility decision in `AGENTS.md`.