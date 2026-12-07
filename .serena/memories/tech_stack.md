# Tech stack
- Angular 21.2 (standalone components, signals), `@angular/ssr` with Express 5; build via `@angular/build:application`, `outputMode: server`.
- TypeScript ~5.9, strict + strictTemplates.
- Styles: SCSS (component styles + `src/styles.scss`).
- Tests: Vitest 4 via `@angular/build:unit-test` (jsdom). Specs use `describe/it/expect` globals, not Jasmine.
- Formatter: Prettier 3 (`.prettierrc`: printWidth 100, singleQuote, angular parser for html). No ESLint configured.
- Package manager: npm 11 (`packageManager` pin).
- Prod budgets: initial 500kB warn / 1MB error; per-component style 30kB warn / 50kB error (menu.scss is large — watch it).
