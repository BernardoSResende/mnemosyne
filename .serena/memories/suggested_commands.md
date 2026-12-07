# Commands
- `npm start` — dev server at http://localhost:4200. Gotcha: with SSR on, it keeps serving STALE component styles after .scss edits ("No output file changes"). Restart it after deleting `.angular/cache`, or verify against `npm run build` + `serve:ssr`.
- `npm run build` — production build to `dist/mnemosyne/` (browser + server, prerendered)
- `npm run serve:ssr:mnemosyne` — serve built SSR output
- `npm test` — Vitest unit tests (`ng test`; add `--watch=false` for one-shot)
- `npx prettier --write <paths>` / `--check` — formatting
- `npx ng generate component <path>` — scaffold (scss by default)

## Windows
- Primary shell is PowerShell 5.1: no `&&`; chain with `;` or `if ($?) { ... }`.
- Git Bash also available for POSIX commands.
- `gh` CLI installed and authenticated (repo remote: github.com/BernardoSResende/mnemosyne).
