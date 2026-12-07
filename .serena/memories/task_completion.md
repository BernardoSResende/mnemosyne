# Task completion
1. `npx prettier --check` on touched files; `--write` only on files you changed. Do NOT prettier `src/app/menu/menu.html` (never formatted; it rewrites the whole file — keep its diffs minimal).
2. `npm run build` — must pass incl. budgets and SSR prerender of all routes.
3. `npx ng test --watch=false` — specs are mostly "should create"; keep them passing.
4. For visual/UI changes, verify against the production build in browsers (recipe in `mem:chapters/core`) — animations, parallax and layout fit are not covered by tests.
