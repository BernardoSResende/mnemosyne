# Conventions
- Standalone components, class names without `Component` suffix (`Menu`, `Talos`), selector prefix `app-`.
- Files: `<name>.ts/.html/.scss/.spec.ts` per component folder.
- State via Angular signals (`signal`, `computed`); boolean UI phases as signals named `isX`.
- Menu code organised in comment-banner sections (`// --- SECTION ---`) with JSDoc on public methods.
- Imports in `app.routes.ts` use `.js` extensions; elsewhere extensionless — both work.
- Perf-sensitive event handling (gyro) runs outside NgZone with rAF throttling, re-entering via `ngZone.run`.
- Style: 2-space indent, single quotes, printWidth 100.
- Workflow: feature branches + PRs into `master`.
