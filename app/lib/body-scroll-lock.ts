/**
 * One lock for the page behind the overlays: the first one that opens takes
 * the scroll away and the last one to close gives it back.
 */
const locks = new Set<symbol>();
/** The ones that stop the movement of the site too (only the opening does). */
const motionLocks = new Set<symbol>();
/**
 * The scroll is taken from the root: on `body`, `overflow` would make it a
 * scroller of its own, which lets go of everything sticky and of the
 * animations tied to the scroll while something is open.
 */
const HELD = [
  ["root", "overflow"],
  ["body", "padding-right"],
  ["body", "touch-action"],
] as const;
let before: string[] = [];
const styleOf = (where: "root" | "body") =>
  (where === "root" ? document.documentElement : document.body).style;

export const isMotionLocked = () => motionLocks.size > 0;
/** Something covers the page: the canvases under it can rest. */
export const isOverlayOpen = () => locks.size > 0;

const tell = () => window.dispatchEvent(new Event("portfolio-overlay-changed"));

export function lockBodyScroll({ pauseMotion = true }: { pauseMotion?: boolean } = {}) {
  const lock = Symbol("overlay");
  if (!locks.size) {
    before = HELD.map(([where, property]) => styleOf(where).getPropertyValue(property));
    // The room of the scrollbar stays, so nothing moves sideways.
    const gutter = window.innerWidth - document.documentElement.clientWidth;
    styleOf("root").setProperty("overflow", "hidden");
    styleOf("body").setProperty("touch-action", "none");
    if (gutter > 0) styleOf("body").setProperty("padding-right", `${gutter}px`);
  }
  locks.add(lock);
  if (pauseMotion) motionLocks.add(lock);
  tell();
  return () => {
    if (!locks.delete(lock)) return;
    motionLocks.delete(lock);
    if (!locks.size)
      HELD.forEach(([where, property], i) => styleOf(where).setProperty(property, before[i]));
    tell();
  };
}
