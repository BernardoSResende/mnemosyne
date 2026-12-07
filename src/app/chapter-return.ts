/**
 * Bridges the route change from a chapter back to the chapter selection.
 *
 * Angular inserts the menu one frame before it applies the menu's returning state, so for
 * that frame the default pink hero would flash between two teal screens. Just before
 * navigating, the chapter covers the page with its colour (styles.scss); the menu lifts the
 * cover in the same tick its own colour, the reversed dive, takes over.
 */
const ATTR = 'data-returning';
const COLOR_VAR = '--returning-color';

export function coverForReturn(doc: Document, color: string): void {
  doc.documentElement.style.setProperty(COLOR_VAR, color);
  doc.documentElement.setAttribute(ATTR, '');
}

export function uncoverAfterReturn(doc: Document): void {
  doc.documentElement.removeAttribute(ATTR);
  doc.documentElement.style.removeProperty(COLOR_VAR);
}
