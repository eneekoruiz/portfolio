type SavedProperty = { value: string; priority: string };
const locks = new Set<symbol>();
/** Locks that also pause motion site-wide (the overture). */
const motionLocks = new Set<symbol>();
let saved: Map<string, SavedProperty> | undefined;
let stoppedLenis: Window["__lenis"];

export function isBodyScrollLocked() {
  return locks.size > 0;
}

/**
 * Whether motion should stop site-wide. Only the overture asks for that: the
 * menu, the search and other overlays used to as well, and turning motion
 * off and on again re-rendered every animated section and recalculated the
 * style of the whole page, the stutter felt when opening and closing them.
 * Overlays only pause the canvases under them (isOverlayOpen).
 */
export function isMotionLocked() {
  return motionLocks.size > 0;
}

/** Any overlay is up: canvases under it can stop drawing. */
export function isOverlayOpen() {
  return locks.size > 0;
}

/** Each overlay owns a release; only the final release restores the page. */
export function lockBodyScroll({ pauseMotion = true }: { pauseMotion?: boolean } = {}) {
  const token = Symbol("body-scroll-lock");
  if (pauseMotion) motionLocks.add(token);
  if (!locks.size) {
    const style = document.body.style;
    saved = new Map(
      ["overflow", "padding-right", "touch-action"].map((property) => [
        property,
        {
          value: style.getPropertyValue(property),
          priority: style.getPropertyPriority(property),
        },
      ]),
    );
    const gutter = Math.max(
      0,
      window.innerWidth - document.documentElement.clientWidth,
    );
    if (gutter) {
      const padding =
        parseFloat(getComputedStyle(document.body).paddingRight) || 0;
      style.setProperty("padding-right", `${padding + gutter}px`);
    }
    style.setProperty("overflow", "hidden");
    style.setProperty("touch-action", "none");
    const lenis = window.__lenis;
    if (lenis && !lenis.isStopped) {
      lenis.stop();
      stoppedLenis = lenis;
    }
  }
  locks.add(token);
  if (locks.size === 1 || pauseMotion)
    window.dispatchEvent(new Event("portfolio-overlay-changed"));
  return () => {
    const hadMotion = motionLocks.delete(token);
    if (!locks.delete(token)) return;
    if (locks.size) {
      if (hadMotion) window.dispatchEvent(new Event("portfolio-overlay-changed"));
      return;
    }
    for (const [property, previous] of saved ?? []) {
      if (previous.value)
        document.body.style.setProperty(
          property,
          previous.value,
          previous.priority,
        );
      else document.body.style.removeProperty(property);
    }
    saved = undefined;
    stoppedLenis?.start();
    stoppedLenis = undefined;
    window.dispatchEvent(new Event("portfolio-overlay-changed"));
  };
}
