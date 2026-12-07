# Task completion
1. `npx prettier --check src` (fix with `--write` on touched files).
2. `npm run build` — must pass incl. budgets and SSR prerender of all routes.
3. `npx ng test --watch=false` — specs are mostly "should create"; keep them passing.
4. For visual/UI changes, verify in browser (desktop + mobile width ≤768) — menu animations and parallax are not covered by tests.
