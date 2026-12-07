/**
 * Colour behind the whole page, including the strip under the phone's status bar.
 *
 * As a home-screen app on iOS the page draws under a transparent status bar
 * (index.html). Screens sized with 100dvh stop short of that strip, so it shows the root
 * background: navy by default (styles.scss), the chapter's colour while a chapter is open.
 */
const COLOR_VAR = '--page-color';

/** Keep in sync with `$color-navy` (menu.scss) and the fallbacks in styles.scss / index.html. */
export const DEFAULT_PAGE_COLOR = '#012641';

export function setPageColor(doc: Document, color: string): void {
  doc.documentElement.style.setProperty(COLOR_VAR, color);
  doc.querySelector('meta[name="theme-color"]')?.setAttribute('content', color);
}

export function resetPageColor(doc: Document): void {
  doc.documentElement.style.removeProperty(COLOR_VAR);
  doc.querySelector('meta[name="theme-color"]')?.setAttribute('content', DEFAULT_PAGE_COLOR);
}
