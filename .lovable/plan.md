# Footer and Public Pages

## What will change
- Replace the landing page’s minimal footer with a responsive UNTRAP footer that groups product, support, and legal links.
- Add public About, Contact, Privacy, and Terms pages, each with its own page title and share description.
- Match the current UNTRAP typography, theme tokens, and direct student-focused voice.
- Write the privacy page to reflect the site’s current analytics and hosting behavior, without making legal-compliance claims.

## Technical approach
- Extract the footer into a shared component and use small shared page-layout pieces for the new public routes.
- Keep pages static and self-contained; do not introduce form storage, external services, or invented contact details.
- Update the project roadmap and architecture notes to reflect the added shared public-page structure.

## Waiting on
- The public email address to display on the Contact page. The page can be built around it, but no address will be invented.