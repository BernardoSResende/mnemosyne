# Chapter pages — shared contract

## Entry / exit flow
- In: menu SAIL → `.chapter-action-btn::before` liquid (chapter `primaryColor`) scales up 3.5s → `router.navigate(['/chapter', id])`. Chapter page background MUST be that same `primaryColor` so the handover is seamless.
- Out: `ChapterLayout.goToMenu()` derives id from URL, calls `coverForReturn(doc, color)` (html `[data-returning]` + `--returning-color`, full-screen `body::after` in `styles.scss`), navigates to `/` with router state `{ returnFrom: id }`.
- Menu reads `inject(Router).currentNavigation()?.extras.state` in a field initializer (NOT constructor param props: ES2022 class fields run first). `reopenChapterSelection()` in `ngOnInit`: `uncoverAfterReturn()`, sets embark/menu-open/settled + active index, `returningChapterId` for `RETURN_DRAIN_MS` (1600, = `$return-drain` in menu.scss).
- Why the cover: Angular inserts the routed component one frame BEFORE its first binding pass, so the default hero would flash; also all menu transitions would replay. `.hero-container.chapter-returning *` → `transition: none !important`; the mobile curtain lives outside `.hero-container` and needs its own `.instant` class.
- New chapters get this for free if their bg is `primaryColor`; no per-chapter code needed.

## Layout rules (user requirements)
- One screen, no scrolling: `:host { height: 100dvh; overflow: hidden }` on desktop; phones `overflow-y: auto` only as a fallback.
- Back button is fixed top-left (44px desktop, 38px phone): keep the heading clear of it on phones (side padding ~48px).
- Social icons come from ChapterLayout (shared `app-social-links`, same as the menu): desktop = vertical rail on the left edge (x 28-72px, keep content clear); phones = a row in the bottom-right corner (~100px wide, 86px at <=360px), vertically centred on a 42px controls row. A chapter's bottom controls must keep LEFT of it on phones (Odyssey: `justify-content: flex-start`). A top-right column was tried and rejected: it collided with the photo on iPhone SE.
- No "01 / 05" counters: the user wants dots only.
- Socials must be available at ALL times (user requirement): the menu's `.social-rail` lives OUTSIDE `.hero-container` (z-index 10001, above curtain and return cover), shown on the curtain too; no fades on navigation. Desktop menu and chapter rails share the exact position so they stay put through dive/return.
- Panels float with a calm bob (desktop ±12px/6s; phones ±4px/7s, phone gaps ≥18px — larger amplitude made panels touch the UI).
- Phones (≤768px): content stacks; for carousels arrows go BELOW the card (user disliked arrows between photo and card); give swapped content a fixed-height cell (grid stacking, tallest item) so controls never jump; let the photo `flex: 1 1 0` absorb remaining height.
- Short phones (`max-height: 640px`, iPhone SE): compact type, hide subtitle/tags.
- `prefers-reduced-motion`: skip intro and bob.
- Phone performance (iOS GPU cost is NOT reproducible in headless Chrome, even CPU-throttled): no SVG `<mask>` for animated reveals (use `clipPath` + dash-drawn stroke), no `backdrop-filter` on floating/animated panels on phones, `decoding="async"` + lazy for off-screen photos.
- Status bar (iOS home-screen app, black-translucent): screens are 100dvh and do NOT cover the strip under the status bar, it shows the html background. ChapterLayout sets it via `setPageColor()` (`page-color.ts`); new chapters get it automatically from `primaryColor`.
- Fonts: chapter `titleFont` via host CSS var; body copy system sans.

## Content & assets
- Copy lives in `chapters/<id>/<id>.content.ts` (typed, hard-coded), not in templates.
- Photos: user drops originals in `C:\Users\Bernardo\Downloads`; crop with sharp to 4:3 around the subject (`.rotate()` for EXIF), 1600x1200 WebP q78, metadata stripped (GPS). Optional per-image `position` (object-position) for phone frames that are not 4:3. Never invent facts in copy; flag photo/text mismatches to the user.
- Reference animations from the user may be videos (Gemini): extract frames with headless Chrome via Playwright (`channel: 'chrome'` decodes H.264; screenshot the <video> element after seek — canvas readback is blocked for file:// video), then recreate in code (SVG/CSS) rather than embedding video.

## Verification recipe
- Build + test, then serve production (`npm run build`, `PORT=4310 serve:ssr`) — the dev server can serve stale styles.
- Playwright (scratchpad install): Chrome 1440x900 and 1366x768; WebKit `devices['iPhone 13']` and `['iPhone SE']`. Assert no overflow on every slide, screenshot the intro timeline, and the return flow (chapter colour drains into SAIL, no hero or curtain flash).

## Per-chapter notes
- Odyssey (Fraunhofer IPT, built): `mem:chapters/odyssey`
