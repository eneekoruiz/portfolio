/**
 * One lock for the page behind the overlays: the first one that opens takes
 * the scroll away and the last one to close gives it back.
 */
const locks = new Set<symbol>();
/** The ones that stop the movement of the site too (only the opening does). */
const motionLocks = new Set<symbol>();
const PROPERTIES = ["overflow", "padding-right", "touch-action"] as const;
let before: string[] = [];

export const isMotionLocked = () => motionLocks.size > 0;
/** Something covers the page: the canvases under it can rest. */
export const isOverlayOpen = () => locks.size > 0;

const tell = () => window.dispatchEvent(new Event("portfolio-overlay-changed"));

export function lockBodyScroll({ pauseMotion = true }: { pauseMotion?: boolean } = {}) {
  const lock = Symbol("overlay");
  const { style } = document.body;
  if (!locks.size) {
    before = PROPERTIES.map((property) => style.getPropertyValue(property));
    // The room of the scrollbar stays, so nothing moves sideways.
    const gutter = window.innerWidth - document.documentElement.clientWidth;
    style.setProperty("overflow", "hidden");
    style.setProperty("touch-action", "none");
    if (gutter > 0) style.setProperty("padding-right", `${gutter}px`);
  }
  locks.add(lock);
  if (pauseMotion) motionLocks.add(lock);
  tell();
  return () => {
    if (!locks.delete(lock)) return;
    motionLocks.delete(lock);
    if (!locks.size) PROPERTIES.forEach((property, i) => style.setProperty(property, before[i]));
    tell();
  };
}
