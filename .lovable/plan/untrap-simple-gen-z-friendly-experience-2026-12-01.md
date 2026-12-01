# UNTRAP: Simple, Gen Z-Friendly Experience

## Goal
Make the website and app feel clear, quick, and made for students—not like an AI product demo. Keep all existing career, assessment, Saarthi, family, vocational, and progress tools working.

## What will change
- **Landing page:** Replace the long, repetitive page with a clear introduction, the existing three-question Future Map preview, a short “how it works” section, India-relevant trust points, and one main action. Remove the abstract map, duplicated explanations, decorative telemetry, and excess motion.
- **App navigation:** Make the main destinations easier to scan on desktop and mobile. Keep profile and theme controls available without giving them equal weight to the daily student journey.
- **Dashboard:** Put the student’s assessment-led direction and next useful action first. Make the 30-day progress easy to read and move secondary detail out of the way without deleting it.
- **Core pages:** Apply the same quieter layout and language to sign-in/onboarding, assessment, report/roadmap, Saarthi chat, and Vocational/Family Decision Room. Keep all current actions, permissions, and saved data; remove decorative AI labels, unnecessary badges, and visual clutter.
- **Themes and accessibility:** Preserve light and dark modes, maintain readable contrast and mobile tap targets, and respect reduced-motion settings.

## Technical approach
Reuse the existing TanStack routes, shared app shell, and semantic theme tokens. Keep this as a presentation and navigation update; do not change authentication, permissions, database behavior, or AI logic.

## Done when
- The landing page presents one clear next step and fits naturally on mobile.
- Signed-in students can still reach every existing module, with primary tasks easier to find.
- The new look is consistent in both themes and on mobile and desktop.
- Existing sign-in, assessment, chat, and navigation interactions remain functional, and the preview builds cleanly.
