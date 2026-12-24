<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep privileged career-match writes and AI prompt reads inside server-only helpers, with each caller authenticated before access, to prevent user-supplied scores or prompt templates from crossing the trust boundary.
- Keep assessment-session state updates in authenticated server-only helpers, so clients cannot forge progress or completion status.
- Treat Saarthi assistant chat turns as trusted only when written by authenticated server handlers; client access is limited to user-authored turns to prevent forged mentor history.
- Keep the native phone experience in the top-level `expo/` Expo Router app beside the TanStack web app, so shared student workflows stay native and deploy independently.
