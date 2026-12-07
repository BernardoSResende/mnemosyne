# Mnemosyne — core

Personal portfolio site (Angular 21 SSR app, single project, no backend logic). Greek-myth "chapters" theme.

## Source map
- `src/app/menu/` — landing + chapter carousel: social links, animation state machine, parallax (mouse + gyroscope), wheel navigation.
- `src/app/chapters/chapters.data.ts` — `CHAPTERS` (id, title, font, mask image, colors); shared by menu and chapter pages.
- `src/app/chapter-layout/` — shell for `/chapter/*`: back-to-menu nav + `<router-outlet>`.
- `src/app/chapters/<id>/` — one standalone component per chapter: odyssey, oceanus, daedalus, talos, elysium, kairos, prometheus (mostly placeholders).
- `src/app/app.routes.ts` — `''` → Menu; `chapter/<id>` children of ChapterLayout; `**` → `''`.
- `src/app/app.routes.server.ts` — all routes `RenderMode.Prerender`.
- `src/server.ts`, `main.server.ts`, `app.config.server.ts` — Angular SSR/Express entry.
- `public/` — static assets served at `/`: chapter masks `<Name>.webp` (capitalized; white RGB + alpha, only alpha matters), `social/logo*.png`, favicons.
- `src/index.html` — Google Fonts link for all chapter title fonts.

## Invariants
- Adding a chapter touches: new component in `chapters/<id>/`, route in `app.routes.ts`, entry in `CHAPTERS`, mask image in `public/`, font in `index.html` Google Fonts URL.
- Chapter `id` must equal its route path segment (menu navigates to `/chapter/<id>`).
- Menu animation is timed via nested `setTimeout`s (embark ~1s → plunge 5s → vortex 1.2s → settle 2.5s; chapter dive 3.5s); keep SCSS animation durations in sync.
- Mobile (`innerWidth <= 768`) shows a tap-to-start curtain; gyro listeners/permission must be started inside that tap handler (iOS requirement).
- App is SSR/prerendered: browser globals only behind `isPlatformBrowser` (Menu has `isBrowser`). Mobile curtain visibility is CSS (`max-width: 768px`), not `isMobile()`.
- Never animate/transition registered custom properties (`@property`): WebKit/iOS doesn't interpolate them. Circle orbit = `translate` + `rotate` (spins) + `transform` (radius).
- Menu choreography uses `after(ms, fn)` (tracked timers cleared on destroy), not raw `setTimeout`.
- Each chapter page will get its own bespoke layout; content is hard-coded in the repo. No audio in MVP.

## Further memories
- Stack, versions, build config: `mem:tech_stack`
- Dev/build/test commands and Windows shell notes: `mem:suggested_commands`
- Code style and Angular patterns used: `mem:conventions`
- Checks to run before finishing a task: `mem:task_completion`
