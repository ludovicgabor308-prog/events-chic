/**
 * Shared timing between the first-visit loader, the page curtain and the
 * page animations. While html.hold is set, something covers the screen,
 * so above-the-fold animations wait for the "chic:ready" event.
 */
export const READY_EVENT = "chic:ready";

export function isHeld() {
  return document.documentElement.classList.contains("hold");
}

/** Runs `cb` now, or as soon as the screen is uncovered. Returns a cancel function. */
export function whenReady(cb: () => void) {
  if (!isHeld()) {
    cb();
    return () => {};
  }
  const handler = () => cb();
  window.addEventListener(READY_EVENT, handler, { once: true });
  return () => window.removeEventListener(READY_EVENT, handler);
}

/** Uncovers the screen and lets waiting animations start. */
export function release() {
  document.documentElement.classList.remove("hold");
  window.dispatchEvent(new Event(READY_EVENT));
}

export function hold() {
  document.documentElement.classList.add("hold");
}

/** Desktop with a mouse: the full show (loader, curtain, first-screen entrances). */
export const DESKTOP_QUERY = "(min-width: 1024px) and (hover: hover) and (pointer: fine)";

export function isDesktop() {
  return window.matchMedia(DESKTOP_QUERY).matches;
}

export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
